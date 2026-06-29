(function () {
  "use strict";

  const STORAGE_KEY = "ta-de-e-ming-cinematic-prototype-v2";
  const dataBundle = window.HER_BAD_NAME_DATA;

  const dom = {
    stage: document.getElementById("stage"),
    ledgerPanel: document.getElementById("ledger-panel"),
    ledgerToggleButton: document.getElementById("ledger-toggle-button"),
    episodeList: document.getElementById("episode-list"),
    currentNodeLabel: document.getElementById("current-node-label"),
    routeCountLabel: document.getElementById("route-count-label"),
    episodeKicker: document.getElementById("episode-kicker"),
    storyTitle: document.getElementById("story-title"),
    storySubtitle: document.getElementById("story-subtitle"),
    storyBadges: document.getElementById("story-badges"),
    sceneMeta: document.getElementById("scene-meta"),
    voiceoverLine: document.getElementById("voiceover-line"),
    textStack: document.getElementById("text-stack"),
    choiceResult: document.getElementById("choice-result"),
    choices: document.getElementById("choices"),
    continueRow: document.getElementById("continue-row"),
    variableList: document.getElementById("variable-list"),
    evidenceTitle: document.getElementById("evidence-title"),
    evidenceList: document.getElementById("evidence-list"),
    routeList: document.getElementById("route-list"),
    flagList: document.getElementById("flag-list"),
    toggleHiddenButton: document.getElementById("toggle-hidden-button"),
    exportButton: document.getElementById("export-button"),
    resetButton: document.getElementById("reset-button"),
  };

  let manifest = null;
  let episodes = [];
  let episodesById = new Map();
  let nodesByEpisode = new Map();
  let evidenceById = new Map();
  let variableDefs = {};
  let state = null;

  init();

  async function init() {
    try {
      await loadData();
      state = restoreState() || createFreshState();
      normalizeState();
      claimCurrentNodeEvidence();
      bindEvents();
      render();
    } catch (error) {
      renderFatalError(error);
    }
  }

  async function loadData() {
    if (dataBundle && dataBundle.manifest && Array.isArray(dataBundle.episodes)) {
      manifest = dataBundle.manifest;
      episodes = dataBundle.episodes;
    } else {
      manifest = await fetchJson("./data/manifest.json");
      episodes = await Promise.all(
        manifest.episodes.map(async (episodeMeta) => {
          const url = new URL(episodeMeta.dataUrl, new URL("./data/", window.location.href));
          return fetchJson(url.href);
        }),
      );
    }

    episodesById = new Map(episodes.map((episode) => [episode.episodeId, episode]));
    nodesByEpisode = new Map(
      episodes.map((episode) => [
        episode.episodeId,
        new Map(episode.nodes.map((node) => [node.id, node])),
      ]),
    );

    evidenceById = new Map();
    variableDefs = {};

    episodes.forEach((episode) => {
      Object.entries(episode.variables || {}).forEach(([id, definition]) => {
        if (!variableDefs[id]) {
          variableDefs[id] = definition;
        }
      });

      (episode.evidenceCards || []).forEach((card) => {
        evidenceById.set(card.id, {
          ...card,
          episodeId: episode.episodeId,
          episodeNumber: episode.episodeNumber,
        });
      });
    });
  }

  async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`无法加载 ${url}`);
    }
    return response.json();
  }

  function bindEvents() {
    dom.stage.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, select, textarea, .ledger-panel")) {
        return;
      }
      advanceStory();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        rewindStory();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        advanceOrReplayStory();
        return;
      }
      if (event.key !== " " && event.key !== "Enter") {
        return;
      }
      if (event.target && event.target.closest && event.target.closest("button")) {
        return;
      }
      event.preventDefault();
      advanceStory();
    });

    dom.ledgerToggleButton.addEventListener("click", () => {
      state.showLedger = !state.showLedger;
      saveState();
      render();
    });

    dom.toggleHiddenButton.addEventListener("click", () => {
      state.showHiddenVariables = !state.showHiddenVariables;
      saveState();
      render();
    });

    dom.exportButton.addEventListener("click", exportProgress);

    dom.resetButton.addEventListener("click", () => {
      if (!window.confirm("确认重置当前体验记录？")) {
        return;
      }
      state = createFreshState();
      claimCurrentNodeEvidence();
      saveState();
      render();
    });
  }

  function createFreshState() {
    const firstEpisodeId = manifest.defaultStartEpisodeId || episodes[0].episodeId;
    const firstEpisode = episodesById.get(firstEpisodeId) || episodes[0];

    return {
      projectId: manifest.projectId,
      currentEpisodeId: firstEpisode.episodeId,
      currentNodeId: firstEpisode.startNodeId,
      blockIndex: 0,
      variables: buildInitialVariables(),
      evidence: {},
      flags: {},
      history: [],
      timelinePast: [],
      timelineFuture: [],
      claimedNodeEvidence: {},
      pendingResult: null,
      showHiddenVariables: false,
      showLedger: false,
    };
  }

  function buildInitialVariables() {
    const output = {};
    Object.entries(variableDefs).forEach(([id, definition]) => {
      output[id] = definition.initial;
    });
    return output;
  }

  function restoreState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw);
      if (parsed.projectId !== manifest.projectId) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  function normalizeState() {
    const fallback = createFreshState();
    state.variables = state.variables || {};
    state.evidence = state.evidence || {};
    state.flags = state.flags || {};
    state.history = Array.isArray(state.history) ? state.history : [];
    state.timelinePast = Array.isArray(state.timelinePast) ? state.timelinePast : [];
    state.timelineFuture = Array.isArray(state.timelineFuture) ? state.timelineFuture : [];
    state.claimedNodeEvidence = state.claimedNodeEvidence || {};
    state.blockIndex = Number.isInteger(state.blockIndex) ? state.blockIndex : 0;
    state.showLedger = Boolean(state.showLedger);

    Object.entries(variableDefs).forEach(([id, definition]) => {
      if (!(id in state.variables)) {
        state.variables[id] = definition.initial;
      }
    });

    if (!episodesById.has(state.currentEpisodeId)) {
      state.currentEpisodeId = fallback.currentEpisodeId;
    }
    if (!getCurrentNode()) {
      state.currentNodeId = episodesById.get(state.currentEpisodeId).startNodeId;
      state.blockIndex = 0;
      state.pendingResult = null;
    }
    clampBlockIndex();
  }

  function saveState() {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function render() {
    const episode = getCurrentEpisode();
    const node = getCurrentNode();

    applyStageTone(node);
    renderEpisodes();
    renderStoryHeader(episode, node);
    renderSceneMeta(node);
    renderCurrentBlock(node);
    renderInteraction(episode, node);
    renderVariables();
    renderEvidence();
    renderRoute();
    saveState();
  }

  function renderEpisodes() {
    clear(dom.episodeList);

    episodes.forEach((episode) => {
      const button = create("button", {
        className: `episode-button${episode.episodeId === state.currentEpisodeId ? " is-active" : ""}`,
        type: "button",
      });
      appendText(create("strong"), `第${episode.episodeNumber}集`, button);
      appendText(create("span"), episode.title, button);
      button.addEventListener("click", () => startEpisode(episode.episodeId));
      dom.episodeList.appendChild(button);
    });
  }

  function renderStoryHeader(episode, node) {
    dom.episodeKicker.textContent = `Episode ${String(episode.episodeNumber).padStart(2, "0")}`;
    dom.storyTitle.textContent = node.title || episode.title;
    dom.storySubtitle.textContent = episode.subtitle || "";
    dom.currentNodeLabel.textContent = node.title || node.id;
    dom.routeCountLabel.textContent = String(state.history.length);
    dom.ledgerToggleButton.textContent = state.showLedger ? "收起" : "档案";
    dom.ledgerPanel.classList.toggle("is-open", state.showLedger);

    clear(dom.storyBadges);
    [
      `证据 ${Object.keys(state.evidence).length}/${evidenceById.size}`,
      renderVariableBadge("soulStability"),
      renderVariableBadge("infamy"),
      renderVariableBadge("mercy"),
    ]
      .filter(Boolean)
      .forEach((label) => {
        dom.storyBadges.appendChild(createBadge(label));
      });
  }

  function renderVariableBadge(id) {
    const definition = variableDefs[id];
    if (!definition) {
      return "";
    }
    return `${definition.label || id} ${state.variables[id]}`;
  }

  function renderSceneMeta(node) {
    clear(dom.sceneMeta);
    const items = [
      ["地点", node.location || "未标注"],
      ["时间", node.time || "未标注"],
      ["节点", node.title || node.id],
    ];

    items.forEach(([label, value]) => {
      const item = create("div", { className: "meta-item" });
      appendText(create("span"), label, item);
      appendText(create("strong"), value, item);
      dom.sceneMeta.appendChild(item);
    });
  }

  function renderCurrentBlock(node) {
    clear(dom.textStack);
    clear(dom.voiceoverLine);
    dom.voiceoverLine.classList.remove("is-visible");

    const blocks = getBlocks(node);
    const block = blocks[state.blockIndex];

    if (!block) {
      return;
    }

    if (isVoiceoverBlock(block)) {
      dom.voiceoverLine.textContent = formatVoiceoverText(block);
      dom.voiceoverLine.classList.add("is-visible");
      return;
    }

    const article = create("article", {
      className: `text-block text-block--${block.type || "narration"} ${getBlockPositionClass(block)}`,
    });
    if (block.speaker) {
      appendText(create("div", { className: "block-speaker" }), block.speaker, article);
    }
    appendText(create("p"), block.text || "", article);
    dom.textStack.appendChild(article);
  }

  function renderInteraction(episode, node) {
    clear(dom.choices);
    clear(dom.continueRow);
    clear(dom.choiceResult);
    dom.choiceResult.hidden = true;

    if (state.pendingResult && state.pendingResult.nodeId === node.id) {
      renderPendingResult(state.pendingResult);
      return;
    }

    if (shouldShowChoices(node)) {
      node.choices.forEach((choice) => {
        dom.choices.appendChild(createChoiceButton(episode, choice));
      });
      return;
    }

    if (node.type === "ending" && isAtLastBlock(node)) {
      renderEndingActions(episode);
      return;
    }

    renderClickHint(node);
  }

  function createChoiceButton(episode, choice) {
    const button = create("button", {
      className: "choice-card",
      type: "button",
    });
    appendText(create("strong"), choice.label, button);
    appendText(create("p"), choice.text || "", button);

    const meta = create("div", { className: "choice-meta" });
    renderEffectChips(choice.effects || {}, meta);

    (choice.gainEvidence || []).forEach((id) => {
      const card = evidenceById.get(id);
      meta.appendChild(createBadge(`证据：${card ? card.title : id}`));
    });

    const nextNode = getNode(episode.episodeId, choice.nextNodeId);
    if (nextNode) {
      meta.appendChild(createBadge(`回收：${nextNode.title}`));
    }

    button.appendChild(meta);
    button.addEventListener("click", () => choose(choice));
    return button;
  }

  function renderPendingResult(result) {
    dom.choiceResult.hidden = false;
    appendText(create("h3"), result.label, dom.choiceResult);
    appendText(create("p"), result.resultText || "这条选择已经写入分支记录。", dom.choiceResult);

    const meta = create("div", { className: "choice-meta" });
    renderEffectChips(result.effects || {}, meta);
    result.gainEvidenceTitles.forEach((title) => {
      meta.appendChild(createBadge(`获得证据：${title}`));
    });
    if (result.nextTitle) {
      meta.appendChild(createBadge(`分支回收：${result.nextTitle}`));
    }
    dom.choiceResult.appendChild(meta);

    const hint = create("div", { className: "click-hint" });
    hint.textContent = result.nextTitle ? `点击画面继续：${result.nextTitle}` : "点击画面继续";
    dom.continueRow.appendChild(hint);
  }

  function renderEndingActions(episode) {
    const restartButton = create("button", {
      className: "ghost-button",
      type: "button",
    });
    restartButton.textContent = "重玩本集";
    restartButton.addEventListener("click", () => startEpisode(episode.episodeId));
    dom.continueRow.appendChild(restartButton);

    if (episode.nextEpisodeId && episodesById.has(episode.nextEpisodeId)) {
      const nextEpisode = episodesById.get(episode.nextEpisodeId);
      const nextButton = create("button", {
        className: "primary-button",
        type: "button",
      });
      nextButton.textContent = `进入第${nextEpisode.episodeNumber}集`;
      nextButton.addEventListener("click", () => startEpisode(nextEpisode.episodeId));
      dom.continueRow.appendChild(nextButton);
    }
  }

  function renderClickHint(node) {
    const hint = create("div", { className: "click-hint" });
    if (!isAtLastBlock(node)) {
      hint.textContent = "点击画面继续";
    } else if (node.nextNodeId) {
      const episode = getCurrentEpisode();
      const nextNode = getNode(episode.episodeId, node.nextNodeId);
      hint.textContent = nextNode ? `点击画面继续：${nextNode.title}` : "点击画面继续";
    } else {
      hint.textContent = "本段结束";
    }
    dom.continueRow.appendChild(hint);
  }

  function renderVariables() {
    clear(dom.variableList);
    dom.toggleHiddenButton.textContent = state.showHiddenVariables ? "隐藏暗线" : "显示暗线";

    Object.entries(variableDefs).forEach(([id, definition]) => {
      if (!state.showHiddenVariables && definition.visible === false) {
        return;
      }
      const card = create("div", { className: "variable-card" });
      const row = create("div", { className: "variable-row" });
      appendText(create("strong"), definition.label || id, row);
      appendText(create("span"), String(state.variables[id]), row);
      card.appendChild(row);

      const numericValue = Number(state.variables[id]);
      if (Number.isFinite(numericValue)) {
        const bar = create("div", { className: "bar" });
        const fill = create("span", { className: "bar-fill" });
        fill.style.width = `${Math.max(0, Math.min(100, numericValue))}%`;
        bar.appendChild(fill);
        card.appendChild(bar);
      }

      appendText(create("p", { className: "variable-desc" }), definition.description || "", card);
      dom.variableList.appendChild(card);
    });
  }

  function renderEvidence() {
    clear(dom.evidenceList);
    const collectedIds = new Set(Object.keys(state.evidence));
    dom.evidenceTitle.textContent = `证据 ${collectedIds.size}/${evidenceById.size}`;

    Array.from(evidenceById.values()).forEach((card) => {
      const isCollected = collectedIds.has(card.id);
      const wrapper = create("article", {
        className: `evidence-card${isCollected ? "" : " is-locked"}`,
      });

      appendText(
        create("strong"),
        isCollected ? `第${card.episodeNumber}集 · ${card.title}` : `第${card.episodeNumber}集 · 未取得证据`,
        wrapper,
      );

      if (isCollected) {
        appendText(create("p"), card.visibleInfo || "", wrapper);
        if (card.hiddenInfo) {
          appendText(create("p"), `暗层：${card.hiddenInfo}`, wrapper);
        }
        if (card.futureUse) {
          appendText(create("p"), `用途：${card.futureUse}`, wrapper);
        }
      } else {
        appendText(create("p"), "继续推进剧情或选择不同分支后解锁。", wrapper);
      }
      dom.evidenceList.appendChild(wrapper);
    });
  }

  function renderRoute() {
    clear(dom.routeList);
    clear(dom.flagList);

    const recent = state.history.slice(-6).reverse();
    if (recent.length === 0) {
      appendText(create("p", { className: "empty-text" }), "尚未做出选择。", dom.routeList);
    } else {
      recent.forEach((item) => {
        const card = create("article", { className: "route-card" });
        appendText(create("strong"), `第${item.episodeNumber}集 · ${item.choiceLabel}`, card);
        appendText(create("p"), item.resultText || item.nodeTitle, card);
        const meta = create("div", { className: "choice-meta" });
        renderEffectChips(item.effects || {}, meta);
        if (item.nextTitle) {
          meta.appendChild(createBadge(`回收：${item.nextTitle}`));
        }
        card.appendChild(meta);
        dom.routeList.appendChild(card);
      });
    }

    const flags = Object.entries(state.flags).filter(([, value]) => value);
    flags.forEach(([flag]) => {
      appendText(create("span", { className: "flag-chip" }), flag, dom.flagList);
    });
  }

  function advanceStory() {
    const episode = getCurrentEpisode();
    const node = getCurrentNode();

    if (state.pendingResult && state.pendingResult.nodeId === node.id) {
      const nextNodeId = state.pendingResult.nextNodeId;
      pushTimelineSnapshot();
      state.pendingResult = null;
      goToNode(nextNodeId);
      return;
    }

    if (!isAtLastBlock(node)) {
      pushTimelineSnapshot();
      state.blockIndex += 1;
      saveState();
      render();
      return;
    }

    if (shouldShowChoices(node)) {
      return;
    }

    if (node.nextNodeId) {
      pushTimelineSnapshot();
      goToNode(node.nextNodeId);
      return;
    }

    if (node.type === "ending" && episode.nextEpisodeId && episodesById.has(episode.nextEpisodeId)) {
      pushTimelineSnapshot();
      startEpisode(episode.nextEpisodeId, false);
    }
  }

  function choose(choice) {
    const episode = getCurrentEpisode();
    const node = getCurrentNode();
    const nextNode = getNode(episode.episodeId, choice.nextNodeId);

    pushTimelineSnapshot();
    applyEffects(choice.effects || {});
    (choice.flags || []).forEach((flag) => {
      state.flags[flag] = true;
    });
    const gainedTitles = collectEvidence(choice.gainEvidence || [], "choice", choice.id);

    state.pendingResult = {
      episodeId: episode.episodeId,
      nodeId: node.id,
      choiceId: choice.id,
      label: choice.label,
      resultText: choice.resultText,
      effects: choice.effects || {},
      gainEvidenceTitles: gainedTitles,
      nextNodeId: choice.nextNodeId,
      nextTitle: nextNode ? nextNode.title : "",
    };

    state.history.push({
      episodeId: episode.episodeId,
      episodeNumber: episode.episodeNumber,
      nodeId: node.id,
      nodeTitle: node.title,
      choiceId: choice.id,
      choiceLabel: choice.label,
      resultText: choice.resultText,
      effects: choice.effects || {},
      flags: choice.flags || [],
      gainEvidence: choice.gainEvidence || [],
      nextNodeId: choice.nextNodeId,
      nextTitle: nextNode ? nextNode.title : "",
      timestamp: new Date().toISOString(),
    });

    saveState();
    render();
  }

  function applyEffects(effects) {
    Object.entries(effects).forEach(([id, delta]) => {
      if (!(id in state.variables)) {
        state.variables[id] = 0;
      }
      const current = Number(state.variables[id]);
      const change = Number(delta);
      if (Number.isFinite(current) && Number.isFinite(change)) {
        state.variables[id] = current + change;
      }
    });
  }

  function collectEvidence(ids, sourceType, sourceId) {
    const gainedTitles = [];
    ids.forEach((id) => {
      const card = evidenceById.get(id);
      if (!card) {
        return;
      }
      gainedTitles.push(card.title);
      if (!state.evidence[id]) {
        state.evidence[id] = {
          id,
          episodeId: card.episodeId,
          sourceType,
          sourceId,
          collectedAt: new Date().toISOString(),
        };
      }
    });
    return gainedTitles;
  }

  function claimCurrentNodeEvidence() {
    const episode = getCurrentEpisode();
    const node = getCurrentNode();
    if (!episode || !node || !Array.isArray(node.gainEvidence)) {
      return;
    }
    const claimKey = `${episode.episodeId}:${node.id}`;
    if (state.claimedNodeEvidence[claimKey]) {
      return;
    }
    collectEvidence(node.gainEvidence, "node", node.id);
    state.claimedNodeEvidence[claimKey] = true;
  }

  function goToNode(nodeId) {
    state.currentNodeId = nodeId;
    state.blockIndex = 0;
    state.pendingResult = null;
    claimCurrentNodeEvidence();
    saveState();
    render();
  }

  function startEpisode(episodeId, recordHistory = true) {
    const episode = episodesById.get(episodeId);
    if (!episode) {
      return;
    }
    if (recordHistory) {
      pushTimelineSnapshot();
    }
    state.currentEpisodeId = episodeId;
    state.currentNodeId = episode.startNodeId;
    state.blockIndex = 0;
    state.pendingResult = null;
    claimCurrentNodeEvidence();
    saveState();
    render();
  }

  function rewindStory() {
    if (!state.timelinePast || state.timelinePast.length === 0) {
      return;
    }
    const current = createTimelineSnapshot();
    const previous = state.timelinePast.pop();
    state.timelineFuture = state.timelineFuture || [];
    state.timelineFuture.push(current);
    restoreTimelineSnapshot(previous);
  }

  function advanceOrReplayStory() {
    if (state.timelineFuture && state.timelineFuture.length > 0) {
      const current = createTimelineSnapshot();
      const next = state.timelineFuture.pop();
      state.timelinePast = state.timelinePast || [];
      state.timelinePast.push(current);
      restoreTimelineSnapshot(next);
      return;
    }
    advanceStory();
  }

  function pushTimelineSnapshot() {
    state.timelinePast = state.timelinePast || [];
    state.timelinePast.push(createTimelineSnapshot());
    if (state.timelinePast.length > 160) {
      state.timelinePast.shift();
    }
    state.timelineFuture = [];
  }

  function createTimelineSnapshot() {
    const { timelinePast, timelineFuture, ...rest } = state;
    return JSON.parse(JSON.stringify(rest));
  }

  function restoreTimelineSnapshot(snapshot) {
    const timelinePast = state.timelinePast || [];
    const timelineFuture = state.timelineFuture || [];
    state = {
      ...JSON.parse(JSON.stringify(snapshot)),
      timelinePast,
      timelineFuture,
    };
    normalizeState();
    saveState();
    render();
  }

  function exportProgress() {
    const payload = {
      exportedAt: new Date().toISOString(),
      manifest: {
        projectId: manifest.projectId,
        title: manifest.title,
      },
      state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "她的恶名-互动体验记录.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function getCurrentEpisode() {
    return episodesById.get(state.currentEpisodeId);
  }

  function getCurrentNode() {
    const episodeNodes = nodesByEpisode.get(state.currentEpisodeId);
    return episodeNodes ? episodeNodes.get(state.currentNodeId) : null;
  }

  function getNode(episodeId, nodeId) {
    const episodeNodes = nodesByEpisode.get(episodeId);
    return episodeNodes ? episodeNodes.get(nodeId) : null;
  }

  function getBlocks(node) {
    return Array.isArray(node.blocks) ? node.blocks : [];
  }

  function clampBlockIndex() {
    const node = getCurrentNode();
    const blocks = getBlocks(node);
    const max = Math.max(0, blocks.length - 1);
    state.blockIndex = Math.max(0, Math.min(state.blockIndex, max));
  }

  function isAtLastBlock(node) {
    const blocks = getBlocks(node);
    return blocks.length === 0 || state.blockIndex >= blocks.length - 1;
  }

  function shouldShowChoices(node) {
    return node.type === "choice" && Array.isArray(node.choices) && node.choices.length > 0 && isAtLastBlock(node);
  }

  function applyStageTone(node) {
    const text = `${node.location || ""} ${node.time || ""} ${node.visualTone || ""}`;
    let scene = "academy";
    if (/霜河|驿路|河|马铃/.test(text)) {
      scene = "river";
    } else if (/夜|女傅居所|寝|屋|室|灯|内/.test(text)) {
      scene = "interior";
    } else if (/侧门|门外|暗|暮/.test(text)) {
      scene = "night";
    }
    dom.stage.dataset.scene = scene;
  }

  function isVoiceoverBlock(block) {
    const speaker = block.speaker || "";
    return block.type === "dialogue" && /画外音|旁白/.test(speaker);
  }

  function formatVoiceoverText(block) {
    const speaker = (block.speaker || "")
      .replace(/^画外音[・:：]?/, "")
      .replace(/^旁白[・:：]?/, "")
      .trim();
    return speaker ? `${speaker}：${block.text || ""}` : block.text || "";
  }

  function getBlockPositionClass(block) {
    if (block.type !== "dialogue" && block.type !== "innerVoice") {
      return "is-center";
    }
    const speaker = block.speaker || "";
    if (/谢微仪|裴玉鸾|温令姝|卫明珠/.test(speaker)) {
      return "is-right";
    }
    if (/沈照微|林晚萤|柳含章|陆沉舟/.test(speaker)) {
      return "is-left";
    }
    return stableSideForSpeaker(speaker) === "right" ? "is-right" : "is-left";
  }

  function stableSideForSpeaker(speaker) {
    let total = 0;
    for (const char of speaker || "旁白") {
      total += char.charCodeAt(0);
    }
    return total % 2 === 0 ? "right" : "left";
  }

  function renderEffectChips(effects, target) {
    const entries = Object.entries(effects);
    if (entries.length === 0) {
      appendText(create("span", { className: "effect-chip is-neutral" }), "无变量变化", target);
      return;
    }

    entries.forEach(([id, value]) => {
      const definition = variableDefs[id] || { label: id };
      const numeric = Number(value);
      const className =
        Number.isFinite(numeric) && numeric > 0
          ? "effect-chip is-positive"
          : Number.isFinite(numeric) && numeric < 0
            ? "effect-chip is-negative"
            : "effect-chip is-neutral";
      const prefix = Number.isFinite(numeric) && numeric > 0 ? "+" : "";
      appendText(create("span", { className }), `${definition.label || id} ${prefix}${value}`, target);
    });
  }

  function createBadge(label) {
    return appendText(create("span", { className: "badge" }), label);
  }

  function renderFatalError(error) {
    dom.storyTitle.textContent = "数据加载失败";
    dom.storySubtitle.textContent = error.message;
  }

  function clear(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }

  function create(tag, options = {}) {
    const element = document.createElement(tag);
    if (options.className) {
      element.className = options.className;
    }
    if (options.type) {
      element.type = options.type;
    }
    return element;
  }

  function appendText(element, text, parent) {
    element.textContent = text;
    if (parent) {
      parent.appendChild(element);
    }
    return element;
  }
})();
