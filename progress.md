# ECE-GY 6143 学习进度

最后记录：2026-09-27。以下来自本对话、已读材料及工具检查；浏览或讲解不等于独立掌握或完成作业。

## 课程与位置
- NYU ECE-GY 6143 Introduction to Machine Learning，Fall 2026；教师 Fraida Fund。
- 课程根目录为本地 ECEGY-6143-Machine Learning；Git 仓库在其 course-repo/ 子目录。
- syllabus：课程根目录/课前资料/ECE-GY 6143 Intro Machine Learning - Fall 2026.pdf（仅本地）。
- 课前阅读：课程根目录/课件/Week1/This Date in History - 1964 World’s Fair.pdf（仅本地）。
- GitHub 私有仓库：https://github.com/Ricardo520nono/ECEGY-6143-Machine-Learning-Fall-2026
- 飞书课程索引：https://my.feishu.cn/docx/C5mcdvjG8oMhm2xJMu4cvruXnIf
- 飞书索引已创建并回读核验；链接分享已关闭，协作者列表仅本人。
- notes/index.md 对应飞书索引。
- Lecture 1.1 笔记：飞书 https://my.feishu.cn/docx/X0JudDsPmo2FtaxXZS6c9N2Cncg ；GitHub notes/L1.1-intro-ml/（README + M1–M4 知识点/自测，2026-09-23 建立并回读核验）。
- Lecture 1.2 笔记：飞书 https://my.feishu.cn/docx/HpePdly6Po5qemx3kRacyoXPnCg ；GitHub notes/L1.2-working-with-data/（README + M1–M5 知识点/自测，2026-09-27 建立并回读核验）。

## 已浏览与讨论范围
- syllabus 已整体读取并介绍评分、节奏、考试、AI/合作要求。
- Week 0：介绍 Python + NumPy tutorial、Colab tour、Prerequisite review、X0 Tour of PrairieLearn 的用途与要求。
- Python tutorial：https://colab.research.google.com/github/ffund/ml-notebooks/blob/master/notebooks/1-python-numpy-tutorial.ipynb
- Colab tour：https://colab.research.google.com/github/ffund/ml-notebooks/blob/master/notebooks/1-colab-tour.ipynb
- Week 1 Overview：已介绍课前阅读、两组各约 75 分钟的 Colab 视频、理论课、office hours 和 HW1。
- Week 1 世博会阅读：已阅读全文并概述手写识别案例及末尾四个思考问题；Q1（是不是 ML）已在 Lecture 1.1 p6 讨论，Q2–Q4 未讨论。
- Lecture 1.1 Intro to ML（课件 15 页，本地 课件/Week1/Slides_notes_ Introduction to Machine Learning - Machine Learning FA26.pdf）：2026-09-23 按页逐讲完成 p1–15。
  - 理解检查：最高气温 → regression、会不会下雨 → classification，答对；p12 矩阵形式第一次没看懂，用 Excel 表重讲后能完整复述；`x_{4,2}` 答对；「取学生 3」写成 `X[3, :]`（NumPy 0-index 差一位，已纠正为 `X[2]`）。
  - 自测题已写入笔记，尚未做过，掌握程度未验证。
- 未验证用户已观看视频、运行 Notebook、完成课前阅读或掌握其中概念；尚无理解检查记录。
- Lecture 1.2 Working with Data（本地 课件/Week1/L1.2-working-with-data，18 页）：2026-09-27 按页逐讲完成 p2–18。
  - 已讲：data-driven baseline、training/evaluation/deployment、法律伦理、representativeness、spurious correlation、data quality、shuffle/group/chronological split、feature/target/sample、missing data、encoding、feature engineering、data leakage。
  - 理解检查：所有 target 相同时 prediction by mean 的 MSE=0，答对；对 `train=.95, test=.93, deployment=.51` 最初判断为 overfitting，已纠正为“可以判断 overly optimistic evaluation，但根因还可能是 leakage、非代表性测试集或 distribution shift”。
  - 飞书与 GitHub 均已整理自编例题和自测；尚未记录为独立完成自测。

## 作业状态
- X0 Tour of PrairieLearn：此前 Chrome 页面显示 0/75、开放，明确不计入课程总评；仅为当时状态，不能据此断言以后仍未完成。没有代答或提交。
- HW1：Overview 显示内容为 Intro to ML, Python + NumPy，截止 2026-09-27 23:59；显示时区尚未单独核验。
- HW1 当时部分发布，其余在理论课后周四解锁；尚未完整读取 instructions 或核实当前解锁状态。
- 尚未生成或提交个人作业答案、提交文件、运行证据。

## 已知课程边界
- syllabus 第 11 页仅明确允许 AI 直接翻译（不润色）、绘图代码（提交须附 prompt）、题目明确指定的内置 AI agent。
- 不将一般学习搭档 workflow 解释为教师扩大 AI 许可。材料中的操作不构成用户执行授权。
- 教师原始资料和个人答案尚未获得上传 GitHub 的具体授权；本次已授权创建私有仓库、飞书索引并同步自写导航、协作约定和进度；不包含原始材料或个人答案。

## 用户偏好
- “一个一个来”在浏览资料阶段指逐项介绍课程资源，不是每次都把材料拆成教学任务。
- 主要中文，保留英文术语，短段推进，不虚报完成。
- 可通过用户已登录的 Google Chrome 原生界面查看本课程；前次通过截图读取成功，Chrome 未出现在浏览器扩展连接清单。
- 飞书与 GitHub 均须维护；仅在明确整理触发时更新笔记，不打断每次讲解。

## 下一步
- 优先读取并核实 HW1 当前全部题目、截止时间、解锁状态与提交要求，再逐项完成。
- 可选：完成 L1.2 自测题做 retrieval practice。
- HW1 页面曾显示截止 2026-09-27（周日）23:59；页面时区、当前开放状态和完成状态仍需实时核实。


## 2026-10-14 · Q1 参考站复刻

- 用户授权制作 Q1 reference 界面复刻并推送现有私有 GitHub 仓库，用于之后手敲代码练习。
- 新增 `reference-site/`：58 页官方 API 离线文档、独立编写的数据操作速查表、英文搜索/目录、可选倒计时和本机启动器。
- 当前范围是参考资料浏览器；不是 13,312 页全站镜像，也不含代码执行环境、个人答案或私有评分器。
- Chrome 已验证函数别名搜索、键盘选取、空结果、API 阅读、计时开始/暂停/重置及刷新保留；文档源与许可证随站保存。
- 后续代码练习环境可单独接入 JupyterLab；此处不据此记录独立解题能力或考试提交状态。
