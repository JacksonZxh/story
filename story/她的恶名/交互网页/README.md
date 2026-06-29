# 《她的恶名》交互式剧情网页原型说明

## 1. 目录定位

本目录是《她的恶名》交互式剧情网页的独立静态原型。

当前不依赖后端、不依赖构建工具，直接打开 `index.html` 即可体验第1-3集文字剧情、真实选项、变量变化、证据收集和分支回收。

交互形态按互动影游处理：页面中心是固定 16:9 播放画面，剧情文字显示在画面内，点击画面推进当前段落；到选择节点时，选项也在画面内出现，选择后展示分支后果，再回收到公共剧情节点。

也可以把本目录作为 Vercel 项目根目录发布，入口文件仍然是 `index.html`。

## 2. 文件结构

| 文件 | 作用 |
| --- | --- |
| [index.html](./index.html) | 静态网页入口。可直接双击打开。 |
| [styles.css](./styles.css) | 固定 16:9 播放画面、字幕、画面内选项、档案浮层样式。 |
| [app.js](./app.js) | 点击推进、选项分支、变量计算、证据收集、分支记录和本地存档。 |
| [data/manifest.json](./data/manifest.json) | 集数清单。网页入口应先加载该文件。 |
| [data/episode.schema.json](./data/episode.schema.json) | 单集 JSON Schema。定义每集数据结构。 |
| [data/episode-bundle.js](./data/episode-bundle.js) | 由第1-3集 JSON 自动打包出的本地数据包，用于支持直接打开 `index.html`。 |
| [data/episodes/episode-01.json](./data/episodes/episode-01.json) | 第1集《女傅归院》可交互剧情数据。 |
| [data/episodes/episode-02.json](./data/episodes/episode-02.json) | 第2集《第一堂女德课》可交互剧情数据。 |
| [data/episodes/episode-03.json](./data/episodes/episode-03.json) | 第3集《旧案重演》可交互剧情数据。 |
| [scripts/build-data-bundle.mjs](./scripts/build-data-bundle.mjs) | 将 `manifest.json` 和单集 JSON 同步打包到 `episode-bundle.js`。 |
| [vercel.json](./vercel.json) | Vercel 静态发布配置。 |

## 3. 本地体验

直接打开：

```text
index.html
```

页面会优先读取 `data/episode-bundle.js` 中的打包数据，因此不需要本地服务器。

如果修改了 `data/episodes/*.json`，需要重新生成本地数据包：

```bash
node scripts/build-data-bundle.mjs
```

## 4. Vercel 发布

发布时把本目录作为 Vercel 项目根目录即可：

```text
story/她的恶名/交互网页
```

这是纯静态站点，没有 API、数据库或服务端函数。

## 5. 数据加载流程

1. 页面先读取 `data/episode-bundle.js`，保证 `file://` 方式可运行。
2. 若没有打包数据，页面会尝试加载 `data/manifest.json`。
3. 根据 `defaultStartEpisodeId` 找到第一集。
4. 使用该集的 `dataUrl` 加载对应 episode JSON。
4. 从 `startNodeId` 对应节点开始渲染剧情。
5. 如果节点有 `choices`，渲染选项按钮。
6. 玩家点击选项后：
   - 累加 `effects` 到全局变量。
   - 记录 `flags`。
   - 收集 `gainEvidence`。
   - 跳转到 `nextNodeId`。
7. 如果节点没有 `choices`，使用 `nextNodeId` 继续。
8. 选择结果先展示分支后果，再回收到 `nextNodeId`。
9. 到达 `ending` 节点后，根据 `nextEpisodeId` 提示进入下一集。

## 6. 核心字段说明

| 字段 | 类型 | 用途 |
| --- | --- | --- |
| `episodeId` | string | 集数唯一标识，如 `ep01`。 |
| `startNodeId` | string | 本集入口节点。 |
| `nextEpisodeId` | string | 本集结束后建议进入的下一集。 |
| `variables` | object | 本集变量初始值和显示规则。 |
| `characters` | array | 本集登场人物。 |
| `evidenceCards` | array | 本集可收集证据卡。 |
| `nodes` | array | 剧情节点、选择节点和结尾节点。 |
| `blocks` | array | 节点内的文本块，用于渲染旁白、对白、颅内声、系统提示等。 |
| `choices` | array | 可点击选项。 |
| `effects` | object | 选择造成的变量增减。 |
| `flags` | array | 分支标记，用于后续集数判断。 |
| `gainEvidence` | array | 获得的证据卡 ID。 |

## 7. 当前原型能力

| 能力 | 说明 |
| --- | --- |
| 固定画幅 | 页面中心保持 16:9 互动影游画面。 |
| 点击推进 | 非选择状态下，点击画面或按空格 / 回车推进剧情段落。 |
| 集数切换 | 画面顶部可进入第1-3集。 |
| 文字剧情 | 画面内逐段渲染 `blocks` 中的旁白、对白、颅内声、系统提示和证据提示。 |
| 真实选择 | 选项在画面底部出现，每个选项会写入变量、证据、flags 和路线记录。 |
| 变量变化 | 档案浮层实时显示可见变量；可切换显示暗线变量。 |
| 证据收集 | 节点证据和选择证据会自动收集，并显示证据卡信息。 |
| 分支回收 | 选择后在画面中展示结果，再点击回收到公共剧情节点。 |
| 本地存档 | 使用浏览器 `localStorage` 保存当前体验记录。 |
| 导出记录 | 可导出当前变量、证据、flags 和路线记录 JSON。 |

## 8. 前端渲染建议

`blocks[].type` 推荐渲染方式：

| 类型 | 建议展示 |
| --- | --- |
| `narration` | 普通剧情正文。 |
| `dialogue` | 人物对白，显示 `speaker`。 |
| `innerVoice` | 双魂颅内声，使用不同颜色或缩进。 |
| `system` | 系统提示、变量提示。 |
| `evidence` | 证据提示。 |
| `identityWarning` | 身份异常提示。 |
| `performance` | 微表情表演提示。网页原型中显示为表演节拍，真实影游中用于导演、演员或 AI 视频生成。 |
| `recap` | 分支回收或本集总结。 |

选项按钮建议展示：

- `label` 作为按钮主文案。
- `text` 作为说明。
- 点击后展示 `resultText`。
- 变量变化可以以小浮层显示，如 `证据 +5`、`残心 -8`。

## 9. 注意事项

- JSON 文件不包含注释，确保可被浏览器直接解析。
- 字段名使用英文，内容文本保留中文。
- `effects` 只记录变化量，不记录最终值。
- `flags` 用于跨集分支，前端应存入全局存档。
- 如果修改单集 JSON 后忘记运行 `node scripts/build-data-bundle.mjs`，直接打开 `index.html` 时仍会看到旧数据包。
