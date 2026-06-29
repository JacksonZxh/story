window.HER_BAD_NAME_DATA = {
  "generatedAt": "2026-06-29T15:51:19.468Z",
  "manifest": {
    "schemaVersion": "1.0.0",
    "projectId": "ta-de-e-ming",
    "title": "她的恶名",
    "format": "interactive-episode-json",
    "schemaUrl": "./episode.schema.json",
    "defaultStartEpisodeId": "ep01",
    "episodes": [
      {
        "episodeId": "ep01",
        "episodeNumber": 1,
        "title": "女傅归院",
        "dataUrl": "./episodes/episode-01.json",
        "status": "playable-draft"
      },
      {
        "episodeId": "ep02",
        "episodeNumber": 2,
        "title": "第一堂女德课",
        "dataUrl": "./episodes/episode-02.json",
        "status": "playable-draft"
      },
      {
        "episodeId": "ep03",
        "episodeNumber": 3,
        "title": "旧案重演",
        "dataUrl": "./episodes/episode-03.json",
        "status": "playable-draft"
      }
    ],
    "globalVariables": [
      "evidence",
      "roster",
      "infamy",
      "implication",
      "mercy",
      "soulStability",
      "hiddenLine",
      "tutorCase",
      "familyPressure",
      "haremGame",
      "luTrust"
    ],
    "loadingNotes": [
      "网页先加载 manifest.json，再读取 episodes 中的 dataUrl。",
      "每个节点由 startNodeId 进入，通过 nextNodeId 或 choices[].nextNodeId 推进。",
      "变量变化由 choices[].effects 记录，前端可累加到全局存档。",
      "证据收集由 node.gainEvidence 或 choices[].gainEvidence 记录。"
    ]
  },
  "episodes": [
    {
      "schemaVersion": "1.0.0",
      "projectId": "ta-de-e-ming",
      "episodeId": "ep01",
      "episodeNumber": 1,
      "title": "女傅归院",
      "subtitle": "双魂女傅入昭文院，第一场退名发生在门前。",
      "source": {
        "scriptFile": "../../大纲剧本/《她的恶名》第1集互动剧本.md",
        "updatedFrom": "interactive-script-draft"
      },
      "durationMinutes": "12-15",
      "summary": [
        "谢微仪奉皇后懿旨入昭文院，外人只看见宫中女傅照常到任。",
        "沈照微的魂与谢微仪共身，二人必须维持谢微仪身份。",
        "新陪读林晚萤被当众退名，玩家第一次决定救人、忍耐或暗中留证。",
        "皇后密令与名册副录失踪，女傅遇害案进入主线。",
        "马铃声出现，暗处有人试探谢微仪是否记得霜河。"
      ],
      "startNodeId": "ep01_s01",
      "nextEpisodeId": "ep02",
      "variables": {
        "evidence": {
          "label": "证据",
          "initial": 10,
          "visible": true,
          "description": "旧案与女傅案可公开推进的程度。"
        },
        "roster": {
          "label": "名册",
          "initial": 20,
          "visible": true,
          "description": "谢微仪能撬动昭文院名册制度的程度。"
        },
        "infamy": {
          "label": "恶名",
          "initial": 0,
          "visible": true,
          "description": "谢微仪震慑敌人与被围剿的风险。"
        },
        "implication": {
          "label": "牵连",
          "initial": 0,
          "visible": true,
          "description": "无辜者被卷入复仇局的程度。"
        },
        "mercy": {
          "label": "残心",
          "initial": 70,
          "visible": true,
          "description": "沈照微与谢微仪是否保留底线。"
        },
        "soulStability": {
          "label": "双魂稳定",
          "initial": 50,
          "visible": true,
          "description": "两魂能否协作行动。"
        },
        "hiddenLine": {
          "label": "暗线",
          "initial": 10,
          "visible": false,
          "description": "是否识破温令姝过于顺手的证据。"
        },
        "tutorCase": {
          "label": "女傅疑案",
          "initial": 10,
          "visible": false,
          "description": "谢微仪遇害案推进程度。"
        },
        "familyPressure": {
          "label": "家族压力",
          "initial": 0,
          "visible": false,
          "description": "贵女背后家族反扑强度。"
        },
        "haremGame": {
          "label": "后宫棋局",
          "initial": 0,
          "visible": false,
          "description": "是否看懂皇后与裴氏贵人的局。"
        },
        "luTrust": {
          "label": "陆沉舟信任",
          "initial": "locked",
          "visible": false,
          "description": "第9集前不正式开启。"
        }
      },
      "characters": [
        {
          "id": "xie-weiyi",
          "name": "谢微仪",
          "role": "宫中女傅，公开身份",
          "publicKnowledge": "皇后派入昭文院的宫仪女傅。"
        },
        {
          "id": "shen-zhaowei",
          "name": "沈照微",
          "role": "旧案死者之魂",
          "publicKnowledge": "外人不知道她存在。"
        },
        {
          "id": "lin-wanying",
          "name": "林晚萤",
          "role": "新陪读，旧案镜像",
          "publicKnowledge": "被当众退名的待裁陪读。"
        },
        {
          "id": "pei-yuluan",
          "name": "裴玉鸾",
          "role": "昭文院中心位贵女",
          "publicKnowledge": "太子妃人选中最有资格竞争者。"
        },
        {
          "id": "wen-lingshu",
          "name": "温令姝",
          "role": "怯弱女史，暗线观察者",
          "publicKnowledge": "皇后身边女史，协助名册事务。"
        }
      ],
      "evidenceCards": [
        {
          "id": "E1-01",
          "title": "女傅印信",
          "visibleInfo": "谢微仪随身印信仍在。",
          "hiddenInfo": "凶手不是为了阻止女傅身份入院，而是为了拿走她真正要查的东西。",
          "reliability": "high",
          "futureUse": "证明谢微仪遇害不是普通劫财。",
          "risk": "只能证明案情异常，不能指认执行者。"
        },
        {
          "id": "E1-02",
          "title": "皇后密令失踪",
          "visibleInfo": "谢微仪原本携带的皇后密令不见。",
          "hiddenInfo": "有人知道她奉命复核昭文名册。",
          "reliability": "high",
          "futureUse": "连接女傅遇害案、名册复核和皇后棋局。",
          "risk": "谢微仪无法公开承认密令失踪。"
        },
        {
          "id": "E1-03",
          "title": "名册副录不见",
          "visibleInfo": "包袱中只剩空封，副录被取走。",
          "hiddenInfo": "凶手目标与东宫红笺前后的名册改动有关。",
          "reliability": "high",
          "futureUse": "第4集、第8集连接红笺和兰台旧卷。",
          "risk": "无副录原件，第一集只能作为调查方向。"
        },
        {
          "id": "E1-04",
          "title": "马铃声",
          "visibleInfo": "昭文院外突然响起急促马铃，谢微仪身体本能反应。",
          "hiddenInfo": "执行者或传信者在确认谢微仪是否记得霜河遇袭。",
          "reliability": "medium",
          "futureUse": "第2集、第9集连接曹慎与驿路系统。",
          "risk": "马铃本身不能入罪，只能作为试探线索。"
        }
      ],
      "nodes": [
        {
          "id": "ep01_s01",
          "type": "scene",
          "title": "霜河残梦",
          "location": "霜河驿路",
          "time": "入院前夜",
          "visualTone": "冷青河雾，湿纸，车轮压泥，马铃声先于画面出现。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "黑屏中先响起马铃。铃声急促，像从水面上滚过来。"
            },
            {
              "type": "narration",
              "text": "一只手攥着宫中密封文袋。马车翻倒，黑衣人没有抢金银，只翻文袋、卷册和袖袋。"
            },
            {
              "type": "narration",
              "text": "另一个画面闪入：昭文院旧屋，沈照微被人按住右手，炭火映在她眼里。"
            },
            {
              "type": "dialogue",
              "speaker": "画外音・沈照微",
              "text": "那一夜，我死在昭文院。"
            },
            {
              "type": "narration",
              "text": "炭火落在她右手边，红光映出退名笺上的朱印。有人在她耳边低声说：认了吧。"
            },
            {
              "type": "dialogue",
              "speaker": "画外音・谢微仪",
              "text": "那一夜，我死在去昭文院的路上。"
            },
            {
              "type": "narration",
              "text": "霜河水漫过车轮，谢微仪的手从空文袋旁滑落，指尖沾着泥水。她想喊人，却只吐出一口冷气。"
            },
            {
              "type": "narration",
              "text": "两段记忆撞在一起。炭火、河水、马铃、朱印，像同时压进同一具身体。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "我的手……还在疼。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "别陷进去。先醒过来。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪的眼神先失焦，像还停在河水里；听见马铃后一瞬钉住虚空。她短促吸气，右手本能摸向袖袋，却只摸到空掉的文袋。嘴唇轻张，沈照微的痛感从同一张脸里压上来，下一息又被谢微仪强行收成一个冷点。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "她摸到女傅印信还在时没有松气，反而先看空掉的文袋。呼吸停半拍，指尖按住湿纸边缘，观众能看出凶手要的不是财物。"
            }
          ],
          "nextNodeId": "ep01_s02"
        },
        {
          "id": "ep01_s02",
          "type": "choice",
          "title": "昭文门退名",
          "location": "昭文院正门",
          "time": "春日清晨",
          "visualTone": "朱红宫墙，白石台阶，雨后反光，贵女群像像被摆好的花。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "lin-wanying",
            "pei-yuluan",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "昭文门缓缓打开。林晚萤跪在白石阶下，被迫读出退名评语。"
            },
            {
              "type": "dialogue",
              "speaker": "卫明珠",
              "text": "林晚萤，举止轻浮，不堪入册。依院规，退名。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "扶她起来。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "你现在扶她，就会让所有人知道你怕这四个字。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "林晚萤看向谢微仪，眼底有求救却不敢喊；她读“不堪入册”前吞咽一次，湿袖被攥出褶，读完后眼神空掉。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪本能看向林晚萤的手，又强迫自己把视线移到退名笺。左手压住右袖，像整理衣纹，实际是在压住沈照微前冲。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "裴玉鸾第一次真正看谢微仪。她笑意不变，眼尾温度却退掉，手指轻碰披帛边缘，像整理仪容，也像确认新的对手。"
            }
          ],
          "choices": [
            {
              "id": "CH1-01A",
              "label": "听谢微仪，当众维持女傅体面",
              "text": "不救人，只让林晚萤读完评语，并要求退名记录按规归档。",
              "choiceType": "listen_original_soul",
              "effects": {
                "soulStability": 5,
                "mercy": -5,
                "roster": 3
              },
              "flags": [
                "ep01_gate_stable"
              ],
              "resultText": "卫明珠认为谢微仪懂规矩，苏清晏暂时放心，沈照微怨气累积。",
              "nextNodeId": "ep01_s03"
            },
            {
              "id": "CH1-01B",
              "label": "听沈照微，直接逼问裴玉鸾",
              "text": "看向裴玉鸾，问退名评语由谁先起草。",
              "choiceType": "listen_old_soul",
              "effects": {
                "infamy": 8,
                "soulStability": -8
              },
              "flags": [
                "identity_anomaly_1",
                "pei_alert_1"
              ],
              "resultText": "裴玉鸾第一次正眼看谢微仪，温令姝注意到谢微仪对退名过度敏感。",
              "nextNodeId": "ep01_s03"
            },
            {
              "id": "CH1-01C",
              "label": "暗中留证，私下给林晚萤半枚青签",
              "text": "表面不动，只在经过林晚萤时把青签压进她袖中。",
              "choiceType": "slow_poison",
              "effects": {
                "hiddenLine": 5,
                "implication": 5
              },
              "flags": [
                "lin_wanying_witness_open"
              ],
              "resultText": "林晚萤暂时退场，第2集可回递匿名线索。",
              "nextNodeId": "ep01_s03"
            }
          ]
        },
        {
          "id": "ep01_s03",
          "type": "choice",
          "title": "第一堂宫仪课",
          "location": "含章堂",
          "time": "上午",
          "visualTone": "金色天光，屏风，漆案，瓶花，贵女围坐。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "pei-yuluan",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "今日不讲拜礼，讲名。名册写你端静，你在京中便端静。名册写你轻浮，你辩到死，也只是轻浮。"
            },
            {
              "type": "dialogue",
              "speaker": "裴玉鸾",
              "text": "谢女傅初来，便要重问旧名册？"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她怕了。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "她不是怕旧案。她怕旧案碰到红笺。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "温令姝听见“体面”二字时眼睫停住，余光落到谢微仪右手。她没有抬头，只在袖中按住掌心，像怕自己先露出惊惧。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪说“体面二字，最怕只挂在门上”时音量很轻，嘴角没有锋芒，但台阶上下的人都慢了一息。"
            }
          ],
          "choices": [
            {
              "id": "CH1-02A",
              "label": "只讲宫仪，稳住女傅身份",
              "text": "把话收回礼法，不立刻碰裴玉鸾。",
              "choiceType": "listen_original_soul",
              "effects": {
                "soulStability": 3,
                "roster": 2
              },
              "flags": [
                "shen_resentment_1"
              ],
              "resultText": "苏清晏认为谢微仪识大体，裴玉鸾暂不反扑。",
              "nextNodeId": "ep01_s04"
            },
            {
              "id": "CH1-02B",
              "label": "借旧评语试探裴玉鸾",
              "text": "提到“心术不贞”一类评语，看谁反应最快。",
              "choiceType": "quick_blade",
              "effects": {
                "infamy": 5,
                "evidence": 3
              },
              "flags": [
                "identity_anomaly_1"
              ],
              "resultText": "柳含章和赵清梧有细微反应，温令姝确认谢微仪对旧案敏锐。",
              "nextNodeId": "ep01_s04"
            },
            {
              "id": "CH1-02C",
              "label": "要求兰台阁呈近三年退名档",
              "text": "不点人，只点制度。",
              "choiceType": "change_roster",
              "effects": {
                "roster": 8,
                "evidence": 5
              },
              "flags": [
                "zheng_alert_1"
              ],
              "resultText": "郑月容以卷宗封存为由推迟，兰台阁线提前开启。",
              "nextNodeId": "ep01_s04"
            }
          ]
        },
        {
          "id": "ep01_s04",
          "type": "scene",
          "title": "女傅居所",
          "location": "谢微仪住处",
          "time": "傍晚",
          "visualTone": "象牙白帷幕，宫帖，印信，空封，夕光像薄金。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "谢微仪打开随身匣。女傅印信仍在，宫中告身仍在，装皇后密令的文袋空了，名册副录封皮也空了。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "我要的是她们的命。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "我要知道谁要我的命。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "七个人。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "不止七个。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "郑月容听见“呈近三年退名档”时，眼神极短地冷下来；她袖中按住钥印，脸上仍是兰台掌卷该有的温顺。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪看着名册样卷，呼吸慢到近乎没有。沈照微想立刻撕开旧案，她却把朱笔推到案中央，先逼众人把话留下来。"
            }
          ],
          "gainEvidence": [
            "E1-01",
            "E1-02",
            "E1-03"
          ],
          "nextNodeId": "ep01_s05"
        },
        {
          "id": "ep01_s05",
          "type": "choice",
          "title": "马铃试探",
          "location": "昭文院侧门外回廊",
          "time": "黄昏",
          "visualTone": "夕阳压低，朱墙转暗红，马铃声穿过花树。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "远处忽然响起急促马铃。谢微仪脚步停住，后颈发冷，本能回头。温令姝刚好看见。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "霜河。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "追。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "马铃声入院时，谢微仪眼神失焦一瞬，又强迫自己看向门外。右手本能摸向后颈，被左手半路按住。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "若她反问马铃来处，声音轻而平；若她假装受惊，尾音故意发虚。不论哪条分支，暗处的人都确认铃声能刺中她。"
            }
          ],
          "choices": [
            {
              "id": "CH1-03A",
              "label": "强忍不动",
              "text": "继续前行，像没有听见。",
              "choiceType": "listen_original_soul",
              "effects": {
                "soulStability": 3
              },
              "flags": [
                "bell_no_confirm"
              ],
              "gainEvidence": [
                "E1-04"
              ],
              "resultText": "试探者无法确认谢微仪是否记得霜河。",
              "nextNodeId": "ep01_end"
            },
            {
              "id": "CH1-03B",
              "label": "假装受惊",
              "text": "扶住廊柱，让对方以为她只是身体虚弱。",
              "choiceType": "slow_poison",
              "effects": {
                "tutorCase": 3
              },
              "flags": [
                "identity_anomaly_1",
                "wen_observe_1"
              ],
              "gainEvidence": [
                "E1-04"
              ],
              "resultText": "温令姝认为谢微仪受惊未愈，但不确定她记得多少。",
              "nextNodeId": "ep01_end"
            },
            {
              "id": "CH1-03C",
              "label": "反问马铃来处",
              "text": "命女使去查侧门外何人牵马。",
              "choiceType": "investigate",
              "effects": {
                "tutorCase": 8,
                "hiddenLine": 3
              },
              "flags": [
                "killer_alert_1"
              ],
              "gainEvidence": [
                "E1-04"
              ],
              "resultText": "女使只查到一名送柴马夫，马夫已离开；试探者很谨慎。",
              "nextNodeId": "ep01_end"
            }
          ]
        },
        {
          "id": "ep01_end",
          "type": "ending",
          "title": "昭文罪录",
          "location": "女傅居所与兰台阁",
          "time": "深夜",
          "visualTone": "烛火、白纱手套、青金名册、空文袋，兰台阁旧卷在暗处醒来。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "谢微仪摘下薄纱手套。这只手完好无损，可右手忽然像被火烫过，指尖蜷起。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她们害死了我。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "也有人害死了我。"
            },
            {
              "type": "narration",
              "text": "谢微仪蘸朱砂，在空白纸上落下四个字：昭文罪录。"
            },
            {
              "type": "dialogue",
              "speaker": "温令姝",
              "text": "旧账都回来了。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "林晚萤藏住青签时呼吸停半拍，不敢回头。她仍跪在昭文院的规矩里，但眼底多了一点活路，也多了一点被卷入的恐惧。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪按住旧卷和空封，沈照微的恨让眼神变锋利，又被她压回清醒。镜头最后停在旧卷、空封和女傅印信同框。"
            }
          ]
        }
      ]
    },
    {
      "schemaVersion": "1.0.0",
      "projectId": "ta-de-e-ming",
      "episodeId": "ep02",
      "episodeNumber": 2,
      "title": "第一堂女德课",
      "subtitle": "女德课表面教贞静，实际复刻旧案围剿。",
      "source": {
        "scriptFile": "../../大纲剧本/《她的恶名》第2集互动剧本.md",
        "updatedFrom": "interactive-script-draft"
      },
      "durationMinutes": "12-15",
      "summary": [
        "谢微仪正式授第一堂女德课。",
        "林晚萤被指偷看东宫红笺，裴玉鸾借“越界”定义压人。",
        "匿名信出现，温令姝暗线开启。",
        "马铃复响，女傅遇害案继续试探谢微仪。",
        "裴玉鸾名牌旁出现退名朱砂点。"
      ],
      "startNodeId": "ep02_s01",
      "nextEpisodeId": "ep03",
      "variables": {
        "evidence": {
          "label": "证据",
          "initial": 13,
          "visible": true,
          "description": "本集可获得匿名信、围问记录和马铃复响线索。"
        },
        "roster": {
          "label": "名册",
          "initial": 23,
          "visible": true,
          "description": "开始触碰退名复核。"
        },
        "infamy": {
          "label": "恶名",
          "initial": 0,
          "visible": true,
          "description": "谢微仪是否初显锋芒。"
        },
        "implication": {
          "label": "牵连",
          "initial": 0,
          "visible": true,
          "description": "林晚萤被卷入程度。"
        },
        "mercy": {
          "label": "残心",
          "initial": 68,
          "visible": true,
          "description": "是否把林晚萤当作复仇棋子。"
        },
        "soulStability": {
          "label": "双魂稳定",
          "initial": 50,
          "visible": true,
          "description": "沈照微面对陪读受辱会前冲。"
        },
        "hiddenLine": {
          "label": "暗线",
          "initial": 12,
          "visible": false,
          "description": "温令姝递线是否被识破。"
        },
        "tutorCase": {
          "label": "女傅疑案",
          "initial": 13,
          "visible": false,
          "description": "马铃试探继续推进。"
        },
        "familyPressure": {
          "label": "家族压力",
          "initial": 0,
          "visible": false,
          "description": "裴氏仍在观望。"
        },
        "haremGame": {
          "label": "后宫棋局",
          "initial": 0,
          "visible": false,
          "description": "本集暂不开启。"
        },
        "luTrust": {
          "label": "陆沉舟信任",
          "initial": "locked",
          "visible": false,
          "description": "第9集前不正式开启。"
        }
      },
      "characters": [
        {
          "id": "xie-weiyi",
          "name": "谢微仪",
          "role": "宫中女傅",
          "publicKnowledge": "昭文院新任宫仪女傅。"
        },
        {
          "id": "shen-zhaowei",
          "name": "沈照微",
          "role": "旧案死者之魂",
          "publicKnowledge": "外人不知道她存在。"
        },
        {
          "id": "lin-wanying",
          "name": "林晚萤",
          "role": "待裁陪读",
          "publicKnowledge": "被指偷看东宫红笺。"
        },
        {
          "id": "pei-yuluan",
          "name": "裴玉鸾",
          "role": "贵女中心位",
          "publicKnowledge": "太子妃人选中最有资格竞争者。"
        },
        {
          "id": "wen-lingshu",
          "name": "温令姝",
          "role": "女史，暗线调度者",
          "publicKnowledge": "表现怯弱，像是在帮谢微仪。"
        }
      ],
      "evidenceCards": [
        {
          "id": "E2-01",
          "title": "新陪读匿名信",
          "visibleInfo": "林晚萤收到匿名信：“想活，就照我说的做。”",
          "hiddenInfo": "信不一定来自谢微仪，更可能是有人故意把林晚萤推入旧案结构。",
          "reliability": "medium",
          "futureUse": "开启温令姝暗线，证明有人在调度证据和人。",
          "risk": "信纸来源不明，不能直接定罪。"
        },
        {
          "id": "E2-02",
          "title": "马铃复响",
          "visibleInfo": "女德课前后再次出现急促马铃，谢微仪身体出现反应。",
          "hiddenInfo": "女傅遇害案执行者仍在确认谢微仪记忆。",
          "reliability": "medium",
          "futureUse": "第9集连接曹慎与驿路系统。",
          "risk": "若谢微仪反应过大，会增加身份异常。"
        },
        {
          "id": "E2-03",
          "title": "裴玉鸾名牌朱砂点",
          "visibleInfo": "裴玉鸾寝阁名牌旁出现一点退名朱砂。",
          "hiddenInfo": "有人在威吓裴玉鸾，也可能是在把谢微仪引向裴玉鸾。",
          "reliability": "medium",
          "futureUse": "第4集待选名册旁注和红笺资格危机。",
          "risk": "朱砂点可能是栽赃或温令姝布点。"
        },
        {
          "id": "E2-04",
          "title": "女德课围问记录",
          "visibleInfo": "课堂堂记记录了哪些贵女逼问林晚萤。",
          "hiddenInfo": "裴玉鸾没有明令害人，却通过提问顺序控制众人。",
          "reliability": "medium-high",
          "futureUse": "证明礼法围剿不是偶发冲突，而是昭文院制度化动作。",
          "risk": "堂记由掌簿誊写，可能被郑月容调换或删改。"
        }
      ],
      "nodes": [
        {
          "id": "ep02_s01",
          "type": "scene",
          "title": "女德开课",
          "location": "含章堂",
          "time": "春日上午",
          "visualTone": "金色晨光，牡丹瓶花，屏风上画仕女训诫图。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "pei-yuluan"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "含章堂内，屏风上画着仕女训诫图。所有贵女坐姿端正，连袖摆都像被规矩量过。"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "今日讲贞静。诸位说说，女子何为越界？"
            },
            {
              "type": "dialogue",
              "speaker": "裴玉鸾",
              "text": "不守本分，妄求非己之物，是越界。"
            },
            {
              "type": "dialogue",
              "speaker": "画外音・沈照微",
              "text": "当年他们说，我想要的名次、婚配、清白，都不是我该碰的东西。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪的视线从裴玉鸾身上移到屏风里的训诫仕女图。她呼吸短了一息，右手在袖中轻轻收紧，脸上仍是女傅听课时的平静。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她说的，是当年的我。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "也是所有不肯低头的人。"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "那今日便讲，谁来定义“非己”。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "裴玉鸾说“不守本分”时声线轻而清，像在背礼法。她眼神扫过众贵女，确认所有人跟上后才坐下。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪听见“非己之物”时，眼神没有落在裴玉鸾脸上，而是落在众人同时低头的一瞬。她知道课堂已经变成围猎场。"
            }
          ],
          "nextNodeId": "ep02_s02"
        },
        {
          "id": "ep02_s02",
          "type": "choice",
          "title": "女德课围问",
          "location": "含章堂",
          "time": "上午",
          "visualTone": "暖光不变，堂中央空出一块，像等人跪进去。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "lin-wanying",
            "pei-yuluan",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "林晚萤被带入堂中。昨日是退名笺，今日是红笺。罪名换了，站位没有换。"
            },
            {
              "type": "dialogue",
              "speaker": "卫明珠",
              "text": "林晚萤昨夜近红笺斋，被人看见探看东宫红笺。待裁之身，不知避嫌，已是二过。"
            },
            {
              "type": "dialogue",
              "speaker": "林晚萤",
              "text": "学生没有。"
            },
            {
              "type": "dialogue",
              "speaker": "裴玉鸾",
              "text": "女傅昨日说，名册经得起复核。那红笺呢？"
            },
            {
              "type": "narration",
              "text": "一个低位女子站在所有贵女目光中间，等着被定义。谢微仪手指停在女训边缘。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她们当年也是这样，把一个人推到中间，再让所有人都说她有罪。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "看谁先把话说死。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "林晚萤被带入堂中时先看门，像想逃；再看谢微仪，像不敢再求救。她说“学生没有”时声音比昨日更低。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "柳含章听见“误会二字不能替人脱罪”后，嘴唇微张又合上，手指按住诗稿边缘，完成一次新的沉默。"
            }
          ],
          "choices": [
            {
              "id": "CH2-01A",
              "label": "当场指出林晚萤无罪",
              "text": "要求拿出红笺斋出入记录，暂止围问。",
              "choiceType": "mercy",
              "effects": {
                "mercy": 8,
                "implication": -5,
                "evidence": 3
              },
              "flags": [
                "lin_trust_up"
              ],
              "resultText": "林晚萤开始信任谢微仪，但贵女们觉得女傅偏护陪读。",
              "nextNodeId": "ep02_s03"
            },
            {
              "id": "CH2-01B",
              "label": "让贵女们继续逼问",
              "text": "不救林晚萤，观察谁最急着定罪。",
              "choiceType": "slow_poison",
              "effects": {
                "evidence": 8,
                "implication": 8,
                "mercy": -8,
                "soulStability": -5
              },
              "flags": [
                "lin_fear_up",
                "shen_forward"
              ],
              "resultText": "赵清梧、卫明珠、裴玉鸾反应更清楚，林晚萤对谢微仪恐惧加深。",
              "nextNodeId": "ep02_s03"
            },
            {
              "id": "CH2-01C",
              "label": "借女德课反问裴玉鸾",
              "text": "不替林晚萤辩，只问裴玉鸾“越界由谁定”。",
              "choiceType": "quick_blade",
              "effects": {
                "infamy": 5,
                "familyPressure": 3,
                "evidence": 5
              },
              "flags": [
                "pei_alert_2"
              ],
              "resultText": "裴玉鸾首次被迫解释自己的规则，裴氏线提前起波。",
              "nextNodeId": "ep02_s03"
            }
          ]
        },
        {
          "id": "ep02_s03",
          "type": "scene",
          "title": "慎言反杀",
          "location": "含章堂",
          "time": "上午",
          "visualTone": "阳光压在案上，朱笔、堂记、名册样卷同框。",
          "characters": [
            "xie-weiyi",
            "pei-yuluan"
          ],
          "blocks": [
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "既然女子当慎言，诸位方才哪一句，愿意写进名册？"
            },
            {
              "type": "dialogue",
              "speaker": "裴玉鸾",
              "text": "谢女傅是要为一个陪读，记贵女的过？"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "我只记话。至于话里有没有过，名册会看。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪把朱笔轻轻推到案中央，动作极慢。她说“哪一句愿意写进名册”时音量不高，但众贵女先看堂记，再看彼此。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "赵清梧笑意僵住半息，又很快恢复热络。她没有道歉，只把眼神从林晚萤身上移开，像这事从没发生过。"
            }
          ],
          "gainEvidence": [
            "E2-04"
          ],
          "nextNodeId": "ep02_s04"
        },
        {
          "id": "ep02_s04",
          "type": "choice",
          "title": "匿名信处理",
          "location": "含章堂后侧廊",
          "time": "课后",
          "visualTone": "廊下花影碎，远处课堂仍亮，侧廊偏冷。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "lin-wanying",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "林晚萤从袖中摸出一张折得极小的纸。纸上只有一句：想活，就照我说的做。"
            },
            {
              "type": "dialogue",
              "speaker": "温令姝",
              "text": "林姑娘昨日受惊，今日又被问话，怕是有人趁乱递了脏东西。"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "你怎么知道是递？"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "温令姝递匿名信时不正视谢微仪，只用余光看她手指碰到信的一瞬。递出的手先伸三分，又像害怕般收回一分。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪捏住信纸边缘，沈照微的狠意先压上来：可以用林晚萤钓人。下一息，谢微仪把呼吸压慢，没有立刻拆信。"
            }
          ],
          "choices": [
            {
              "id": "CH2-02A",
              "label": "公开匿名信",
              "text": "将信交给苏清晏，要求查纸源和送信人。",
              "choiceType": "change_roster",
              "effects": {
                "evidence": 6,
                "roster": 2,
                "hiddenLine": -3
              },
              "flags": [
                "letter_public"
              ],
              "gainEvidence": [
                "E2-01"
              ],
              "resultText": "苏清晏要求低调处理，避免院誉受损；递信者暂时收手。",
              "nextNodeId": "ep02_s05"
            },
            {
              "id": "CH2-02B",
              "label": "私藏匿名信，反钓递信者",
              "text": "只拓下笔迹，原信仍交还林晚萤。",
              "choiceType": "slow_poison",
              "effects": {
                "hiddenLine": 8,
                "evidence": 4,
                "soulStability": 3
              },
              "flags": [
                "letter_bait"
              ],
              "gainEvidence": [
                "E2-01"
              ],
              "resultText": "温令姝不确定谢微仪是否上钩。",
              "nextNodeId": "ep02_s05"
            },
            {
              "id": "CH2-02C",
              "label": "让林晚萤照信行动",
              "text": "让林晚萤装作被信操控，引出幕后人。",
              "choiceType": "use_bait",
              "effects": {
                "evidence": 8,
                "implication": 10,
                "mercy": -10
              },
              "flags": [
                "wen_evidence_dependency_1",
                "lin_as_bait"
              ],
              "gainEvidence": [
                "E2-01"
              ],
              "resultText": "林晚萤成为诱饵，沈照微一时满意，谢微仪明显不安。",
              "nextNodeId": "ep02_s05"
            }
          ]
        },
        {
          "id": "ep02_s05",
          "type": "choice",
          "title": "马铃复响",
          "location": "掌簿房外回廊",
          "time": "午后",
          "visualTone": "花影明亮，马铃声突兀，画面从暖转冷。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "远处又响起急促马铃。这一次铃声只响三下。谢微仪手中堂记险些滑落。"
            },
            {
              "type": "dialogue",
              "speaker": "画外音・谢微仪",
              "text": "霜河那夜，杀我的人敲过三下车壁。"
            },
            {
              "type": "narration",
              "text": "一闪而过的记忆里，黑衣人的刀背在车壁上叩了三下。下一瞬，回廊里的马铃声和那三下叩击重叠。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "三下。不是巧合。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "追过去，别让他走。"
            },
            {
              "type": "dialogue",
              "speaker": "女使",
              "text": "白芷姐姐说，女傅从前最怕急马铃，若院中铃响，记得关窗。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "马铃复响时谢微仪不先看门，而是先看众人反应。茶盏停在半空半息，再自然落下，像什么都没发生。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "温令姝站在回廊另一侧，眼神落在谢微仪手上。她的怯弱表情完整，呼吸却比旁人稳。"
            }
          ],
          "choices": [
            {
              "id": "CH2-03A",
              "label": "强忍不动，按谢微仪旧习惯关窗",
              "text": "保住生活细节，但错过铃声来源。",
              "choiceType": "listen_original_soul",
              "effects": {
                "soulStability": 3
              },
              "flags": [
                "habit_preserved"
              ],
              "gainEvidence": [
                "E2-02"
              ],
              "resultText": "白芷习惯被维持，谢微仪身份更稳。",
              "nextNodeId": "ep02_end"
            },
            {
              "id": "CH2-03B",
              "label": "借病遮掩，称途中受惊",
              "text": "解释身体反应，但让温令姝确认她对马铃敏感。",
              "choiceType": "cover_identity",
              "effects": {
                "tutorCase": 3
              },
              "flags": [
                "identity_anomaly_1",
                "wen_observe_1"
              ],
              "gainEvidence": [
                "E2-02"
              ],
              "resultText": "温令姝相信谢微仪记得一部分霜河。",
              "nextNodeId": "ep02_end"
            },
            {
              "id": "CH2-03C",
              "label": "反查侧门马夫",
              "text": "命女使查当日所有进出马匹。",
              "choiceType": "investigate",
              "effects": {
                "tutorCase": 8,
                "evidence": 3
              },
              "flags": [
                "killer_alert_1"
              ],
              "gainEvidence": [
                "E2-02"
              ],
              "resultText": "查到侧门有一匹驿马短暂停过，但登记名被刮花。",
              "nextNodeId": "ep02_end"
            }
          ]
        },
        {
          "id": "ep02_end",
          "type": "ending",
          "title": "朱砂点",
          "location": "裴玉鸾寝阁外",
          "time": "夜",
          "visualTone": "华丽寝阁，松石青花瓶，淡金帷幕，一点朱砂突兀刺眼。",
          "characters": [
            "pei-yuluan",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "裴玉鸾回到寝阁。门侧挂着她的名牌，名牌旁多了一点朱砂。"
            },
            {
              "type": "narration",
              "text": "那不是普通朱砂，是退名朱印的颜色。"
            },
            {
              "type": "dialogue",
              "speaker": "裴玉鸾",
              "text": "谢微仪。"
            },
            {
              "type": "narration",
              "text": "窗外有一角衣影掠过，像温令姝，又像只是风吹帷幕。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "裴玉鸾看见名牌旁朱砂点，先钉住那一点红，再极快扫向谢微仪。她笑意消失，又重新挂回脸上。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "裴玉鸾没有问是谁做的，只轻声说“有趣”。袖中的手指掐住名牌边缘，指节发白，步子却仍然稳。"
            }
          ],
          "gainEvidence": [
            "E2-03"
          ]
        }
      ]
    },
    {
      "schemaVersion": "1.0.0",
      "projectId": "ta-de-e-ming",
      "episodeId": "ep03",
      "episodeNumber": 3,
      "title": "旧案重演",
      "subtitle": "柳含章必须再次面对同一个选择。",
      "source": {
        "scriptFile": "../../大纲剧本/《她的恶名》第3集互动剧本.md",
        "updatedFrom": "interactive-script-draft"
      },
      "durationMinutes": "12-15",
      "summary": [
        "昭文院春日诗会，柳含章以新诗压过众人。",
        "无名旧诗出现在林晚萤书匣中，旧案偷诗结构重现。",
        "玩家决定公开评诗、观察众人或先查诗源。",
        "柳含章当年证词底稿和才名排序改动出现。",
        "柳含章承认私通流言不是她第一个说出，赵清梧线被钩出。"
      ],
      "startNodeId": "ep03_s01",
      "nextEpisodeId": "ep04",
      "variables": {
        "evidence": {
          "label": "证据",
          "initial": 20,
          "visible": true,
          "description": "本集可获得旧诗、证词底稿和才名排序改动。"
        },
        "roster": {
          "label": "名册",
          "initial": 28,
          "visible": true,
          "description": "才名榜与名册利益开始绑定。"
        },
        "infamy": {
          "label": "恶名",
          "initial": 5,
          "visible": true,
          "description": "公开逼证会提高震慑力与围剿风险。"
        },
        "implication": {
          "label": "牵连",
          "initial": 5,
          "visible": true,
          "description": "林晚萤是否继续被旧案复刻牵连。"
        },
        "mercy": {
          "label": "残心",
          "initial": 65,
          "visible": true,
          "description": "是否给柳含章自救机会。"
        },
        "soulStability": {
          "label": "双魂稳定",
          "initial": 48,
          "visible": true,
          "description": "沈照微面对旧友背叛会强烈前冲。"
        },
        "hiddenLine": {
          "label": "暗线",
          "initial": 15,
          "visible": false,
          "description": "温令姝递证是否过于准确。"
        },
        "tutorCase": {
          "label": "女傅疑案",
          "initial": 15,
          "visible": false,
          "description": "本集只保留余波，不主推。"
        },
        "familyPressure": {
          "label": "家族压力",
          "initial": 0,
          "visible": false,
          "description": "柳家与清流夫人席开始介入。"
        },
        "haremGame": {
          "label": "后宫棋局",
          "initial": 0,
          "visible": false,
          "description": "本集暂不开启。"
        },
        "luTrust": {
          "label": "陆沉舟信任",
          "initial": "locked",
          "visible": false,
          "description": "第9集前不正式开启。"
        }
      },
      "characters": [
        {
          "id": "xie-weiyi",
          "name": "谢微仪",
          "role": "宫中女傅",
          "publicKnowledge": "以诗会为局，逼柳含章重新选择。"
        },
        {
          "id": "shen-zhaowei",
          "name": "沈照微",
          "role": "旧案死者之魂",
          "publicKnowledge": "外人不知道她存在。"
        },
        {
          "id": "liu-hanzhang",
          "name": "柳含章",
          "role": "清流才女，旧案伪证者",
          "publicKnowledge": "昭文院才名榜首，温婉公正。"
        },
        {
          "id": "lin-wanying",
          "name": "林晚萤",
          "role": "旧案镜像",
          "publicKnowledge": "被人塞入旧诗，可能再次被牵连。"
        },
        {
          "id": "zhao-qingwu",
          "name": "赵清梧",
          "role": "流言线钩子",
          "publicKnowledge": "消息灵通，人人都愿意与她说话。"
        },
        {
          "id": "wen-lingshu",
          "name": "温令姝",
          "role": "暗线递证者",
          "publicKnowledge": "递出证词底稿可能在兰台夹层的线索。"
        }
      ],
      "evidenceCards": [
        {
          "id": "E3-01",
          "title": "无名旧诗",
          "visibleInfo": "旧诗与柳含章新诗有相似意象，且被塞进林晚萤书匣。",
          "hiddenInfo": "旧诗是当年沈照微被诬陷偷诗的引线。",
          "reliability": "medium",
          "futureUse": "逼柳含章重新作证。",
          "risk": "单凭旧诗只能制造疑点，不能证明当年伪证。"
        },
        {
          "id": "E3-02",
          "title": "柳含章当年证词底稿",
          "visibleInfo": "底稿中有“我确曾见过那封信”的句式。",
          "hiddenInfo": "柳含章并非临场被逼，她提前准备过证词。",
          "reliability": "high",
          "futureUse": "证明柳含章作伪证。",
          "risk": "柳家可辩称底稿只是“院中代拟”。"
        },
        {
          "id": "E3-03",
          "title": "才名排序改动",
          "visibleInfo": "沈照微退名后，柳含章才名榜上升一位。",
          "hiddenInfo": "她不只是害怕，她从伪证中获利。",
          "reliability": "high",
          "futureUse": "把情感背叛升级为名册利益链。",
          "risk": "排序改动需要与证词时间互证。"
        },
        {
          "id": "E3-04",
          "title": "清流夫人席评帖",
          "visibleInfo": "夫人席对柳含章“才德双全”的评语尚未盖定。",
          "hiddenInfo": "柳含章今日的迟疑会直接影响议亲名声。",
          "reliability": "medium",
          "futureUse": "制造柳含章二次选择压力。",
          "risk": "过度借夫人席施压会提高家族压力。"
        }
      ],
      "nodes": [
        {
          "id": "ep03_s01",
          "type": "scene",
          "title": "春日诗会",
          "location": "昭文院花庭",
          "time": "春日下午",
          "visualTone": "桃粉杏花，朱红回廊，隔帘夫人席，诗笺铺在漆案上。",
          "characters": [
            "xie-weiyi",
            "liu-hanzhang",
            "zhao-qingwu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "柳含章念完新诗，隔帘后的夫人席传来轻声赞叹。"
            },
            {
              "type": "dialogue",
              "speaker": "赵清梧",
              "text": "含章姐姐这首，怕是今年才名榜又要稳了。"
            },
            {
              "type": "dialogue",
              "speaker": "柳含章",
              "text": "诸位抬爱。我只是随手写春景。"
            },
            {
              "type": "narration",
              "text": "谢微仪没有立刻称赞。她看向诗笺末尾那个“微”字：收笔很轻，像故意避开锋芒。"
            },
            {
              "type": "narration",
              "text": "沈照微记忆里，旧案那封诗笺上也有同样的收笔。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "这个字，她当年也这样写过。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "不要急。字会说话，人也会。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "柳含章念完诗后不先看谢微仪，而是看隔帘夫人席。听见轻声赞叹，她眼神亮一瞬，又立刻装作谦逊。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪没有称赞，只看诗笺末尾那个字。沈照微的记忆从字形里浮上来，眼神先冷，又被谢微仪压住。"
            }
          ],
          "nextNodeId": "ep03_s02"
        },
        {
          "id": "ep03_s02",
          "type": "choice",
          "title": "无名旧诗",
          "location": "花庭侧廊",
          "time": "诗会中段",
          "visualTone": "花影遮半廊，书匣、旧纸、杏花瓣同框。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "lin-wanying",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "林晚萤从匣底摸出一张旧纸。纸色泛黄，边角有水痕。"
            },
            {
              "type": "dialogue",
              "speaker": "林晚萤",
              "text": "女傅，这不是我的。"
            },
            {
              "type": "narration",
              "text": "旧诗开头写：春风不入深门里。"
            },
            {
              "type": "dialogue",
              "speaker": "画外音・沈照微",
              "text": "这是我十六岁写的诗。那天之后，它成了我偷诗的罪证。"
            },
            {
              "type": "narration",
              "text": "旧纸上的水痕和记忆里的泪痕重在一起。年轻的沈照微把诗笺藏进书匣，下一瞬，诗笺出现在众人手里。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "这是我的诗。她们用它杀过我一次。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "谁把你的诗放进她匣里？"
            },
            {
              "type": "dialogue",
              "speaker": "温令姝",
              "text": "诗会人多，书匣混了也有。"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "你还没看，怎么知道是混了？"
            },
            {
              "type": "dialogue",
              "speaker": "温令姝",
              "text": "我猜的。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪看见“春风不入深门里”时，视线像被刺住。她吸气短促，拿纸的手指收紧，旧纸边角微微皱起。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "温令姝说“我猜的”时目光落在地上，不和谢微仪对视。她捧茶的手稳得不符合害怕的表象。"
            }
          ],
          "choices": [
            {
              "id": "CH3-01A",
              "label": "公开旧诗，让柳含章当场评",
              "text": "把旧诗带回花庭，要求才名榜首评判。",
              "choiceType": "quick_blade",
              "effects": {
                "evidence": 5,
                "infamy": 3,
                "soulStability": -3
              },
              "flags": [
                "liu_center_pressure"
              ],
              "gainEvidence": [
                "E3-01"
              ],
              "resultText": "柳含章立刻被推上中心位，情绪压力最大。",
              "nextNodeId": "ep03_s03"
            },
            {
              "id": "CH3-01B",
              "label": "让众贵女先评，不点柳含章",
              "text": "观察谁认出旧诗，谁急着定性。",
              "choiceType": "slow_poison",
              "effects": {
                "evidence": 6,
                "hiddenLine": 3,
                "implication": 3
              },
              "flags": [
                "zhao_gossip_habit_seen"
              ],
              "gainEvidence": [
                "E3-01"
              ],
              "resultText": "赵清梧最先说“像偷来的诗”，暴露流言习惯。",
              "nextNodeId": "ep03_s03"
            },
            {
              "id": "CH3-01C",
              "label": "先查诗源，暂不公开",
              "text": "拓下纸纹，先看它与匿名信是否同源。",
              "choiceType": "investigate",
              "effects": {
                "hiddenLine": 8,
                "evidence": 3
              },
              "flags": [
                "wen_uncertain"
              ],
              "gainEvidence": [
                "E3-01"
              ],
              "resultText": "温令姝无法确认谢微仪是否顺着旧诗走。",
              "nextNodeId": "ep03_s03"
            }
          ]
        },
        {
          "id": "ep03_s03",
          "type": "choice",
          "title": "偷诗疑云",
          "location": "花庭主位",
          "time": "诗会中段",
          "visualTone": "花庭明亮，旧纸被放在新诗旁。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "liu-hanzhang",
            "lin-wanying"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "谢微仪把旧诗放到柳含章面前。"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "柳小姐才名最好，你来评。"
            },
            {
              "type": "dialogue",
              "speaker": "柳含章",
              "text": "这诗……意象旧了些。"
            },
            {
              "type": "dialogue",
              "speaker": "赵清梧",
              "text": "林晚萤书匣里的诗，怎会劳含章姐姐评？"
            },
            {
              "type": "dialogue",
              "speaker": "裴玉鸾",
              "text": "含章，你素来公正。"
            },
            {
              "type": "narration",
              "text": "当年的旧屋里，柳含章也这样站在人群侧边。她没有第一个开口，却在所有人等她一句话时，轻轻点了头。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她当年也是这样，不先害人，只在最后补上一句。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "让她自己选。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "柳含章看见旧诗第一眼闪躲，第二眼被迫聚焦。脸色慢慢退白，手指停在诗纸半寸外，不敢碰。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪把旧诗推前一寸，动作慢而轻。她说“是旧”时没有恨意，只有一种不给人逃开的平静。"
            }
          ],
          "choices": [
            {
              "id": "CH3-02A",
              "label": "逼柳含章当众作证",
              "text": "要求柳含章明确回答：她是否见过林晚萤偷诗。",
              "choiceType": "quick_blade",
              "effects": {
                "evidence": 8,
                "infamy": 5,
                "familyPressure": 3,
                "mercy": -3
              },
              "flags": [
                "liu_public_pressure"
              ],
              "resultText": "柳含章被迫公开表态，可能把责任推给裴玉鸾。",
              "nextNodeId": "ep03_s04"
            },
            {
              "id": "CH3-02B",
              "label": "私下给她一次自救机会",
              "text": "暂停诗会，让柳含章到侧廊回话。",
              "choiceType": "mercy",
              "effects": {
                "mercy": 6,
                "evidence": 4
              },
              "flags": [
                "liu_given_exit",
                "liu_betrayal_risk_1"
              ],
              "resultText": "柳含章获得退路，但她仍可能选择自保。",
              "nextNodeId": "ep03_s04"
            },
            {
              "id": "CH3-02C",
              "label": "让清流夫人席看见她迟疑",
              "text": "不逼她，只请夫人席记录柳含章评诗与证词。",
              "choiceType": "borrow_knife",
              "effects": {
                "familyPressure": 8,
                "evidence": 5,
                "infamy": 3
              },
              "flags": [
                "madam_seat_witness"
              ],
              "gainEvidence": [
                "E3-04"
              ],
              "resultText": "柳含章最怕失去清流名声，迟疑会被夫人席看见。",
              "nextNodeId": "ep03_s04"
            }
          ]
        },
        {
          "id": "ep03_s04",
          "type": "choice",
          "title": "证词底稿",
          "location": "兰台阁偏室",
          "time": "诗会后",
          "visualTone": "墨绿帷幕，旧卷夹层，烛光压低，朱批像暗红伤口。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "wen-lingshu"
          ],
          "blocks": [
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "柳小姐，看见便说看见，没看见便说没看见。"
            },
            {
              "type": "dialogue",
              "speaker": "柳含章",
              "text": "我愿信林姑娘清白，可这诗确在她匣中。"
            },
            {
              "type": "narration",
              "text": "不论在哪条分支里，柳含章都说出一句模糊证词。她没有直接杀人，却把低位者推回嫌疑里。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她永远这样。话里留路，路上埋人。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "她怕的不是错，是被记错。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "柳含章开口前吸气两次，第一次失败，第二次才把“我确曾见过”说出来。泪不上脸，只在眼眶里打转。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "沈照微想立刻逼她认罪，谢微仪却只垂眼看证词底稿。右手按住袖口，声音在颅内说：等。"
            }
          ],
          "choices": [
            {
              "id": "CH3-03A",
              "label": "公开底稿，立刻压柳含章",
              "text": "用底稿撕开柳含章的清流名声。",
              "choiceType": "quick_blade",
              "effects": {
                "evidence": 8,
                "infamy": 6,
                "familyPressure": 5
              },
              "flags": [
                "liu_breaks",
                "liu_family_counter_fast"
              ],
              "gainEvidence": [
                "E3-02"
              ],
              "resultText": "柳含章当场崩溃，但柳家会迅速反击。",
              "nextNodeId": "ep03_s05"
            },
            {
              "id": "CH3-03B",
              "label": "暂留底稿，反钓裴玉鸾",
              "text": "不公开，看谁急着毁掉底稿。",
              "choiceType": "slow_poison",
              "effects": {
                "hiddenLine": 6,
                "evidence": 5
              },
              "flags": [
                "bait_with_testimony_draft",
                "pei_alert_1"
              ],
              "gainEvidence": [
                "E3-02"
              ],
              "resultText": "裴玉鸾或赵清梧可能派人找底稿来源。",
              "nextNodeId": "ep03_s05"
            },
            {
              "id": "CH3-03C",
              "label": "交兰台复核，走制度记录",
              "text": "要求郑月容登记底稿来源。",
              "choiceType": "change_roster",
              "effects": {
                "roster": 6,
                "evidence": 6
              },
              "flags": [
                "zheng_alert_1"
              ],
              "gainEvidence": [
                "E3-02"
              ],
              "resultText": "郑月容不得不留档，但可能调换副本。",
              "nextNodeId": "ep03_s05"
            }
          ]
        },
        {
          "id": "ep03_s05",
          "type": "scene",
          "title": "才名榜上升一位",
          "location": "掌簿房",
          "time": "黄昏",
          "visualTone": "旧榜册、青金封皮、朱砂小注，夕光如旧纸黄。",
          "characters": [
            "xie-weiyi"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "谢微仪在旧卷匣夹层里摸到半页底稿。上面写着：我也愿信她清白，可我确曾见过那封信。"
            },
            {
              "type": "narration",
              "text": "底稿上的字迹很稳，没有临场慌乱的涂改。那不是被逼到台前的一句话，而是早就准备好的退路。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她不是临时害怕，她早就写好了。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "也有人替她把这张纸留到今天。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪指腹压住底稿里的“确曾见过”，眼神先冷，短暂发亮，最后又压回女傅的平静。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "郑月容看见底稿被取出，唇线压直。她没有立刻阻止，只把袖中的兰台钥印转了半圈。"
            }
          ],
          "gainEvidence": [
            "E3-03"
          ],
          "nextNodeId": "ep03_end"
        },
        {
          "id": "ep03_end",
          "type": "ending",
          "title": "门外笑声",
          "location": "昭文院侧门内",
          "time": "夜",
          "visualTone": "侧门狭窄，外面冷街灯，里面朱墙暗影。",
          "characters": [
            "xie-weiyi",
            "shen-zhaowei",
            "liu-hanzhang",
            "zhao-qingwu"
          ],
          "blocks": [
            {
              "type": "narration",
              "text": "柳含章跪在侧门内。她没有白日那种从容。"
            },
            {
              "type": "dialogue",
              "speaker": "柳含章",
              "text": "谢女傅，我知道你要什么。"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "我要真话。"
            },
            {
              "type": "dialogue",
              "speaker": "柳含章",
              "text": "我当年是错了。可我不是第一个说她私通的人。"
            },
            {
              "type": "dialogue",
              "speaker": "柳含章",
              "text": "那句话传到我这里时，已经像是真的了。我只是……我只是没敢反驳。"
            },
            {
              "type": "narration",
              "text": "“只是”两个字出口时，谢微仪眼前闪回沈照微跪在旧屋里。每个人都说“我只是听说”“我只是照规矩”“我只是没拦住”。"
            },
            {
              "type": "innerVoice",
              "speaker": "沈照微",
              "text": "她们每个人都说，只是。"
            },
            {
              "type": "innerVoice",
              "speaker": "谢微仪",
              "text": "让她说完。"
            },
            {
              "type": "dialogue",
              "speaker": "谢微仪",
              "text": "第一个是谁？"
            },
            {
              "type": "narration",
              "text": "门外忽然传来轻笑。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "柳含章侧门求情时不敢看谢微仪的眼睛，只看她袖口。她上前半步又停住，声音低得像体面终于裂开。"
            },
            {
              "type": "performance",
              "speaker": "微表情表演",
              "text": "谢微仪没有安慰她，也没有痛快落刀。她只给柳含章一个选择，眼神停在冷静和怨恨之间。"
            }
          ]
        }
      ]
    }
  ]
};
