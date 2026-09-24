# Lecture 1.1 笔记｜Intro to Machine Learning

> **ECE-GY 6143 · Fall 2026 · Fraida Fund** · 课件：*Intro to Machine Learning*（15 页，Week 1，2026-09-14 课）
> 学习日期：2026-09-23 · 按页逐讲完成 p1–p15
> 飞书版：[ECE-GY 6143 Lecture 1.1 笔记｜Intro to ML](https://my.feishu.cn/docx/X0JudDsPmo2FtaxXZS6c9N2Cncg) ｜ 课程索引：[notes/index.md](../index.md)

**用法**：左侧文件按 `M1-知识点 → M1-自测 → M2-知识点 → M2-自测 …` 交替排列。先看「知识点」（按课件页码，每页：🤔 问题 → 知识点 → 📌 跟读总结），再做「自测」（自编 retrieval practice 题，答案折叠，先自己答再展开）。

> 自测题全部是**自编练习**，不是 HW / 考试原题。本课 AI 政策见 syllabus；本仓库不含任何作业答案。

---

## 目录

| 模块 | 知识点 | 自测 | 页码 | 核心问题 |
| --- | --- | --- | --- | --- |
| ① 什么是 ML | [M1-知识点](M1-知识点.md) | [M1-自测](M1-自测.md) | p1–6 上 | 什么情况下才算 ML？ |
| ② 什么问题适合 ML | [M2-知识点](M2-知识点.md) | [M2-自测](M2-自测.md) | p6 下–9 | 能用 ML ≠ 应该用 ML |
| ③ ML 基本框架 ⭐ | [M3-知识点](M3-知识点.md) | [M3-自测](M3-自测.md) | p10–13 | 任何 ML 模型都能拆成哪几块？ |
| ④ 局限性 | [M4-知识点](M4-知识点.md) | [M4-自测](M4-自测.md) | p14–15 | 训练指标好看，为何现实不行？ |

## 全讲主线

**ML = 从数据中学参数（①）→ 不是所有问题都适合 ML（②）→ 每个模型都是 data / model / loss / training / inference / evaluation 六步（③）→ 从训练指标到真实效果一路在漏（④）。**

模块关系：
- **① ↔ ③ 首尾呼应**：① 的例 3（均值）、例 4（3 近邻中位数）在 ③ 的 p13 用 recipe 重新拆解。
- **② 与 ④ 是同一主题的两层**：② 从「选问题」看风险，④ 从「整条 pipeline」看风险；proxy、bias 在 ③ p10 有正式定义。
- **考试价值**：③ 最高（概念 + notation，全学期复用）> ①（判断是不是 ML）> ②④（讨论题关键词）。

## 📐 Notation 速查

| 记号 | 含义 | 形状 |
| --- | --- | --- |
| `x = (x₁, x₂, …)` | 一个样本的 feature vector | 长度 d |
| `y` | 真实 target | 一个数 |
| `ŷ` | 预测值（hat = estimate） | 一个数 |
| `ŷ = f(x)` | 模型 | — |
| `X` | data matrix，**一行一个样本，一列一个特征** | `N × d` |
| `x_{i,j}` | 第 i 个样本的第 j 个特征（先人后科目） | 一个数 |
| `xᵢ`（粗体） | 第 i 个样本 = `X` 的第 i 行 | 长度 d |
| `y`, `ŷ`（粗体） | 所有样本的真实值 / 预测值 | 长度 N |
| `N` / `d` | 样本数 / 特征数 | — |

约定：**大写 = 矩阵，粗体小写 = 向量，普通小写 = 标量。**

MSE（p13）：

$$L = \frac{1}{N}\sum_{i=1}^{N}\left(y_i - \hat{y}_i\right)^2$$

常数模型 `ŷ = w₀` 下，让 MSE 最小的 `w₀` 就是训练集 `y` 的平均数：

$$w_0 = \frac{1}{N}\sum_{i=1}^{N} y_i$$

NumPy 对应：`X.shape == (N, d)`；`X[i]` 或 `X[i, :]` 取一行（一个样本）；`X[:, j]` 取一列（一个特征）。**数学从 1 数，NumPy 从 0 数：数学编号 − 1 = NumPy 下标。**

## ⚠️ 易错点汇总

1. **判断是不是 ML 看参数从哪来，不看公式长相**：同一个 `w₁x₁ + w₂x₂ + w₃x₃`，权重人定 → rule-based；从数据学 → 线性回归（ML）。
2. **「用了数据」≠ ML**：1964 手写识别看了 3000 个样本，但规则是人写的 → rule-based。关键是**算法**从数据学，而不是**人**看数据后写规则。
3. **regression vs classification 看 `y` 的含义**，不看是不是数字、不看 `x`：数字 0–9 识别是 classification。
4. **输出概率 ≠ regression**：「下雨概率 70%」仍是 classification；Topic 5 的 logistic regression 是分类模型。
5. **clustering vs classification**：前者无标签、组是模型自己找的；后者有标签、类别事先定好。
6. **data drift vs concept drift**：前者 `x` 的分布变了；后者 `x → y` 的关系变了。
7. **「bias」一词多义**：数据/社会 bias（不公平）、inductive bias（模型假设，中性）、automation bias（人过度信任机器）、Topic 3 的 bias–variance。
8. **loss ≠ model**：model 决定怎么预测，loss 决定怎么打分；同一个 MSE 可衡量不同模型。
9. **training 数据 ≠ evaluation 数据**：generalization 必须在没见过的数据上评估。
10. **NumPy 0-indexing**：数学「学生 3」= `X[2]`，不是 `X[3]`。（我本人 2026-09-23 踩过）

## 🧠 我曾卡住的地方

- **p12 矩阵形式**：第一次没看懂 `X ∈ ℝ^{N×d}`、`x_{i,j}`。用「4 个学生 × 3 门课的 Excel 表」重讲后理解：去掉表头，特征那几列就是 `X`，最右那列是 `y`。详见 [M3-知识点](M3-知识点.md) p12。
- 检查题 `x_{4,2}` 答对（65）；「取学生 3」写成 `X[3, :]` → 写法对，下标差一位，应为 `X[2]` / `X[2, :]`。

## 🗂️ Reference sheet 候选（考试可带 4 面）

- 六步 recipe：data/representation → model `f` → loss `L` → training → inference → evaluation (generalization)
- 每个模型的 4 问：能表示什么关系 / training & inference 代价 / insight / 如何控制 generalization error
- 适合 vs 不适合 ML 两张清单（见 M2）
- 5 种 data bias：selection bias、data drift、feedback loop、concept drift、human bias
- Barak 四格：World ← Benchmark ← `𝓛` on data ← OPT；三处漏：OOD/shift/fairness、generalization、optimization

## 与后续课程的连接

| 本讲出现 | 正式讲解 |
| --- | --- |
| 例 2 加权和 / MSE / 常数模型 | Topic 2 Linear regression |
| generalization、「3 个人选几个」 | Topic 3 bias–variance、Topic 4 model selection |
| 「下雨概率」、logistic regression 名字陷阱 | Topic 5 Logistic regression |
| 例 4 = KNN（K=3） | Topic 6 KNN |
| unsupervised（clustering / dim. reduction） | Topic 11 |
| reinforcement learning | Topic 12 |

## 未解决 / 待办

- 世博会阅读末尾 Q2–Q4 未逐题讨论（Q1「是不是 ML」已在 p6 讨论）。
- 下一讲：L1.2 Working with Data（18 页），与 HW1 的 Python + NumPy 更相关。
- HW1 截止 2026-09-27（周日）23:59，完成状态未记录。
