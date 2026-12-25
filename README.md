# 杨森皓 · Senhao Yang 个人主页

个人主页静态源码，通过 GitHub Pages 发布，无需安装依赖或构建。

网站地址：https://ysh020603.github.io/ 。

## 查看

用浏览器打开 `index.html` 即可。也可在本目录运行：

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

然后访问 http://127.0.0.1:4173 。

## 修改位置

- `index.html`：姓名、联系方式、简介、研究方向、论文、教育经历、奖项和兴趣。
- `styles.css`：布局、字体、间距和手机适配。
- `Myphoto/photo.jpg`：用户提供的原始头像，直接引用，未修改原文件。
- `assets/publications/`：论文配图；当前 Works 使用七项工作的配图。
- `paper/`：仅保留在本地的论文 PDF，用于核对论文信息；已排除在 Git 仓库和发布文件之外。
- `.nojekyll`：让 GitHub Pages 直接发布静态文件。

## 当前内容及来源

参考主页：[Sirui Liang](https://liangsirui0205.github.io/)，获取日期为 2026-10-08。
沿用其白底学术主页布局、字体、配色和栏目结构，整理为便于继续编辑的 HTML 和 CSS，并补充手机布局。Works 的内容和配图已替换为用户自己的工作。

已将个人姓名替换为 **杨森皓 / Senhao Yang**，头像替换为项目已有照片，邮箱替换为 `yangsenhao2024@ia.ac.cn` 和 `ysh020603@yeah.net`，个人 GitHub 替换为 https://github.com/ysh020603 ，并移除个人 Google Scholar 入口及论文介绍中的相关引用。简介和教育经历已同步为中国科学院自动化研究所、本科辽宁大学，移除中关村学院、导师信息和原模板中的本科学院名称。年级已确认为博士三年级，页面更新日期为 2026-12-25。教育年份暂沿用模板，待确认；地址仍为参考主页的临时占位内容。爱好保留摄影，其余按用户要求改为健身、读书、足球、乒乓球和旅游，均使用英文并配有对应的 emoji。

简介已补充实验室归属，英文名称采用自动化所 [2026 年开放基金申请通知](https://ia.cas.cn/qtgn/tzgg/202607/t20260721_8252870.html) 中的正式署名：National Key Laboratory of Cognition and Decision Intelligence for Complex Systems（2026-10-09 核对）。

Awards 已替换为用户确认的七项奖项，依次为国家奖学金、小米特等奖学金、辽宁省优秀毕业生、挑战杯一等奖、MCM Finalist、全国大学生数学建模竞赛全国二等奖、星火杯优秀奖。年份均使用单个年份，两项 2022–2023 学年奖学金记为 2023；颁发单位按用户确认的信息展示。MCM 条目使用英文，比例保留 Top 3%；国赛本科组二等奖比例为 2.32%，星火杯优秀奖比例按用户提供的 20/1656 展示为约 1.21%。

Research Interests 已采用用户确认的英文表述，主要方向为 LLM 智能体、智能博弈决策和人机协同智能，涵盖模型与系统评估、LLM 后训练及智能体系统设计，并关注从交互中学习、有效决策和复杂环境中的人机协作。

Works 共展示七项工作，保留完整作者顺序，并加粗 Senhao Yang；不标注一作或共一。标题、作者和简要介绍依据用户提供的论文及粘贴文本整理，状态按用户提供的信息展示：

| 工作 | 展示状态 | 配图 |
| --- | --- | --- |
| K2DAgent | Proceedings of AAMAS 2027 (Oral) | `k2dagent-composite.svg` |
| SoDeArena | NeurIPS 2026, Evaluations and Datasets Track (Poster) | `sodearena-composite.svg` |
| MrCoM | AAAI 2026 (Poster) | `mrcom-composite.svg` |
| Private Relational Social-State Tracking (PRS) | IEEE SMC 2026 | `prs.png` |
| IdeationFlow | ICASSP 2027 (Under review) | `ideationflow-composite.svg` |
| LangCommander | ICASSP 2027 (Under review) | `langcommander.png` |
| STEER | ICASSP 2027 (Under review) | `steer-composite.svg` |

K2DAgent、SoDeArena 和 MrCoM 的本地 PDF 为匿名稿，作者信息依据用户提供的投稿信息整理；其余作者来自 PDF 首页。IdeationFlow 使用 PDF 的正式标题 “Information Flow Shapes Collective Creativity: A Process-Aware Benchmark for Multi-Agent Language Generation”。按用户最新要求，Works 暂不展示 Paper、Code 或 OpenReview 链接；图片可点击查看原图。

所有 Works 配图使用统一展示宽度：桌面端图片列占 37.5%，文字列占 62.5%；窄屏图片宽度为可用空间的 100%，上限 480px。图片保持原始宽高比，组合图与未组合的图片遵循同一套样式。

K2DAgent 配图采用上方系统总览图（Figure 1）、下方主实验对比柱状图（Figure 4）的组合，源 PNG 以原始字节嵌入 SVG。运行 `node scripts/compose-k2dagent.mjs` 可重新生成组合图，原图仍保留。

SoDeArena 配图采用上方框架图、下方三张结果图的组合，源 PNG 以原始字节嵌入 SVG，保持图表内容和数值不变。运行 `node scripts/compose-sodearena.mjs` 可重新生成组合图，原图仍保留。

MrCoM 配图同样采用两行组合：上方为原框架图，下方为 CaDM、DreamerV3 和 MrCoM 的模型结构对比图，原 PNG 内容完整保留。运行 `node scripts/compose-mrcom.mjs` 可重新生成；展示宽度与 SoDeArena 组合图一致。

STEER 配图上方为新增的技能初始化与迭代优化流程图，下方为原有折线结果图。运行 `node scripts/compose-steer.mjs` 可重新生成；两张源图完整保留，展示宽度与其他组合图一致。

IdeationFlow 配图上方保留原框架图，下方并排展示轮次发散度和人类偏好相关性两张结果图。运行 `node scripts/compose-ideationflow.mjs` 可重新生成；三张源图内容完整保留，展示宽度与其他组合图一致。

原页面的第三方访问统计脚本未接入；本地预览不显示访问量。原参考页的五篇示例论文及链接已从 Works 移除。

发布仓库为 `ysh020603/ysh020603.github.io`，GitHub Pages 发布源为 `main` 分支根目录。修改页面后提交并推送到 `main` 即可触发更新。本地预览文件、论文 PDF 以及原模板中未使用的图片均不参与发布。
