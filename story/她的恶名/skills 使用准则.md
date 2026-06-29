下面这 4 个 skills 的关系可以这样定义，给 AI 看就很清楚。

## 4 个 Skills 定位

| Skill | 核心职责 | 解决的问题 | 不负责什么 |
|---|---|---|---|
| `$character-identity-board` | 锁定角色身份 | 角色是谁、脸长什么样、发型服装比例是否稳定 | 不设计完整表演，不做分镜 |
| `$micro-expression-acting` | 设计微表情表演 | 人物怎么演、眼神呼吸嘴角身体声音如何变化 | 不做 16 格故事板，不负责镜头蓝图 |
| `$drama-storyboard-video` | 文戏分镜与视频蓝图 | 把情绪表演链转成 16 格文戏故事板和 Seedance 视频提示词 | 不做打斗动作编排 |
| `$fight-storyboard-video` | 打斗分镜与视频蓝图 | 把动作链转成 16 格打斗故事板和 Seedance 视频提示词 | 不做细腻文戏微表情设计 |

## 配合顺序

### 文戏流程

```text
$character-identity-board
先锁定角色身份：脸、发型、服装、身体比例、核心气质。

↓
$micro-expression-acting
再设计表演：动机、眼神、呼吸、脸部、身体、声音、收尾。

↓
$drama-storyboard-video
最后做分镜：16 格文戏故事板、镜头节拍、情绪连续性、Seedance 视频蓝图。
```

适合：等待落空、隐忍落泪、台词表演、心碎但不崩溃、对视、沉默、告别、误会、压抑爆发。

### 打斗流程

```text
$character-identity-board
先锁定双方角色身份。

↓
$fight-storyboard-video
设计 16 格动作故事板：站位、攻防、接触点、身体力学、镜头连续性、Seedance 视频蓝图。
```

适合：武侠对战、近身格斗、追逐、Boss 战、动作序列、攻防反制。

## AI 使用规则

1. 如果用户要“角色一致性”“人物参考图”“身份板”，优先用 `$character-identity-board`。

2. 如果用户要“情绪怎么演”“微表情”“台词怎么说”“眼神呼吸细节”，用 `$micro-expression-acting`。

3. 如果用户要“文戏分镜”“情绪故事板”“16 格文戏”“文戏视频蓝图”，用 `$drama-storyboard-video`，并把 `$character-identity-board` 和 `$micro-expression-acting` 的结果作为上游输入。

4. 如果用户要“打斗分镜”“动作故事板”“对战视频”“攻防动作链”，用 `$fight-storyboard-video`。

5. 不要混用职责：
   - 角色身份板不是故事板。
   - 微表情提示词不是视频蓝图。
   - 文戏故事板不写打斗攻防。
   - 打斗故事板不负责细腻情绪表演。

## 一句话总纲

```text
$character-identity-board 负责“谁”，
$micro-expression-acting 负责“怎么演”，
$drama-storyboard-video 负责“文戏怎么拍”，
$fight-storyboard-video 负责“打斗怎么拍”。
```