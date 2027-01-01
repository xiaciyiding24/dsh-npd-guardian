# dsh-npd-guardian

**Project links / 项目入口**: [Star this repository / 点 Star](https://github.com/xiaciyiding24/dsh-npd-guardian/stargazers) · [Download release package / 下载插件包](https://github.com/xiaciyiding24/dsh-npd-guardian/releases/download/v0.1.0/dsh-npd-guardian-0.1.0.tgz) · [Release notes / 版本说明](https://github.com/xiaciyiding24/dsh-npd-guardian/releases/tag/v0.1.0)


Detects 15 manipulation patterns in chat logs, triages risk in four tiers, and delivers six-part coping plans, ready-to-send scripts and a three-stage recovery roadmap.

识别对话记录中 15 种操纵模式、四级风险分级，输出六段应对方案、可发送话术与三阶段恢复路线图。

For DeepSeek Harness · 适用于 DeepSeek Harness（技能插件 / skill plugin）。

## What it does · 能做什么

The plugin registers one agent skill, `npd-guardian`, with 4 workflows:

本插件注册一个 agent 技能 `npd-guardian`，内含 4 条工作流：

| Flow · 流程 | What it does · 做什么 |
|---|---|
| Decode 解读 | 15 manipulation patterns, line-by-line chat-log decoding with evidence quotes. 15 种操纵模式、逐句拆解并附证据片段 · Local keyword detector is assistive only |
| Triage 分级 | Green/yellow/orange/red risk triage with crisis referral. 四级风险分级与危机转介 · Crisis signals override all other steps |
| Respond 应对 | Six-part coping plans and three intensity levels of copy-ready scripts. 六段应对方案 + 三档可直接发送话术 · No placeholders, no illegal retaliation |
| Recover 恢复 | Three-stage recovery roadmap, weekly self-assessment scoring and coping plan templates. 三阶段恢复路线图、周自评计分与应对计划模板 · No clinical diagnosis of third parties |

## Design rules · 设计原则

- Empathy before plans; feelings and events are validated as real. 先共情后方案，确认感受与事实为真。
- Behaviour patterns only, never a clinical diagnosis or a label for the other person. 只描述行为模式，绝不做临床诊断或贴诊断标签。
- Safety first: crisis signals interrupt every routine; evidence preservation is for protection, not threats. 安全最高优先级，证据保全只为保护用户。
- Never minimise abuse or suggest illegal retaliation; no chat log leaves the machine. 绝不和稀泥、绝不建议违法报复，聊天记录不上传。

## Plugin build optimizations · 本次插件化优化

- DSH tool mapping: file, search, shell, web and scheduling operations are routed to the harness tools in `references/dsh-integration.md`. 工具映射：文件、检索、命令行、网页与定时任务统一走 DSH 工具（见 `references/dsh-integration.md`）。
- Environment probe: `scripts/dsh_probe.py` checks Python, required scripts and output writability before a run, and prints a degradation hint as JSON. 环境探测：运行前检查 Python、关键脚本与输出目录可写性，并以 JSON 给出降级提示。
- Fixed output root `安澜守护/` with an `index.md` catalog, plus a declared degradation matrix for unreachable sources. 固定输出根目录 `安澜守护/` 与 `index.md` 索引，并为不可达数据源声明降级矩阵。
- Bilingual market metadata (`locale/en.json`, `locale/zh.json`), detail pages and preview artwork. 中英双语市场元数据、详情页与配图。

## Install · 安装

In DSH: open the plugin market and install **dsh-npd-guardian**, or run:

```bash
dsh plugin add dsh-npd-guardian
```

Requires DSH ≥ 0.3.0-rc.4 and Python 3.9+ for the bundled optional scripts (standard library only). No API keys, no runtime dependencies, no build scripts.

需要 DSH ≥ 0.3.0-rc.4；可选脚本需 Python 3.9+（仅标准库）。零配置、无 API Key、无运行时依赖、无构建脚本。

## Use · 使用

Just ask · 直接对 agent 说：

- 「帮我看看这段微信记录」 → Pattern decode with evidence · 操纵模式逐句解读
- 「他又翻旧账，我该怎么回」 → Six-part plan + reply scripts · 六段方案与三档话术
- 「我想设界限但怕吵起来」 → Boundary scripts with if-then branches · 界限话术与预案
- 「搬出来后还是失眠自责」 → Three-stage recovery roadmap · 三阶段恢复路线图
- 「他威胁要来找我」 → Crisis flow: 110 / protection order / evidence preservation · 危机流程与证据保全

The skill is also model-invocable: it loads automatically when your request matches its triggers. 技能同样可被模型自动调用：命中触发词时自动加载。

## Output · 落盘

All artifacts land in `安澜守护/` inside your workspace · 所有产出写入工作区 `安澜守护/`：

```
安澜守护/
├── decodes/            # line-by-line decode reports · 逐句解读报告
├── plans/              # six-part coping plans and scripts · 应对方案与话术
├── recovery/           # roadmap and weekly logs · 恢复路线图与周记
└── index.md            # index of everything · 全部产出索引
```

## Structure · 仓库结构

```
index.js                       # cordis bundle entry: skill provider · 技能 provider 入口
cordis.patch.yml               # bundle layer declaration
skills/npd-guardian/    # SKILL.md + references/ + scripts/ + templates/
locale/{en,zh}.json            # market display metadata · 市场展示元数据
docs/                          # detail page + preview artwork · 详情页与配图
assets/                        # raster icon + light/dark preview PNG
screenshots.json               # storefront screenshots · 市场截图声明
icon.svg                       # plugin icon · 插件图标
```

## License

MIT © npd-guardian authors

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
