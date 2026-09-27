# Lecture 1.2 笔记｜Working with Data

> **ECE-GY 6143 · Fall 2026 · Fraida Fund** · 课件：*Working with Data*（18 页）<br>
> 学习日期：2026-09-27 · 按页逐讲完成 p2–p18<br>
> 飞书版：[ECE-GY 6143 Lecture 1.2 笔记｜Working with Data](https://my.feishu.cn/docx/HpePdly6Po5qemx3kRacyoXPnCg) ｜ 课程索引：[notes/index.md](../index.md)

**用法**：按 `M1-知识点 → M1-自测 → … → M5-自测` 学习。自测题是根据课件自编的 retrieval practice，不是作业或考试原题。

## 目录

| 模块 | 知识点 | 自测 | 页码 | 核心问题 |
| --- | --- | --- | --- | --- |
| ① 生命周期与适当性 | [M1-知识点](M1-知识点.md) | [M1-自测](M1-自测.md) | p2–4 | 训练、评估和部署为什么不能混在一起？ |
| ② 代表性与真实信号 | [M2-知识点](M2-知识点.md) | [M2-自测](M2-自测.md) | p5–8 | 模型学到的是目标规律还是数据伪特征？ |
| ③ 划分、特征、目标与缺失 | [M3-知识点](M3-知识点.md) | [M3-自测](M3-自测.md) | p9–13 | 怎样让测试任务真正模拟部署？ |
| ④ 数值化与特征工程 | [M4-知识点](M4-知识点.md) | [M4-自测](M4-自测.md) | p13–16 | 如何把类别、文本、图像和音频变成模型输入？ |
| ⑤ Data leakage ⭐ | [M5-知识点](M5-知识点.md) | [M5-自测](M5-自测.md) | p16–18 | 为什么离线分数可能严重高估部署表现？ |

## 全讲主线

**数据驱动模型依赖数据 → 训练、评估、部署是三个阶段 → 先判断数据是否适合，再准备数据 → split 和 preprocessing 必须模拟部署 → 防止 data leakage 导致 overly optimistic evaluation。**

## 术语速查

| 术语 | 准确理解 |
| --- | --- |
| `overfitting` | 模型过度适配训练数据，泛化到新数据较差 |
| `overly optimistic evaluation` | 评估分数高估真实部署表现；过拟合只是可能原因之一 |
| `data leakage` | 训练或评估使用了真实部署时不可获得的信息 |
| `spurious correlation` | 当前数据中存在、但不能稳定支持部署预测的虚假相关性 |
| `shortcut learning` | 模型利用容易但偏离任务本意的线索完成预测 |
| `proxy target` | 用可测量变量代替真正目标；代理关系可能带偏差 |
| `inference time` | 模型实际做出预测的时刻 |

## 易错点汇总

1. 部署表现差不一定就是 overfitting；还应检查 leakage、representativeness 和 distribution shift。
2. 有测试集不等于评估可靠；测试集必须独立并模拟部署。
3. 随机划分不是默认正确答案；group 或 time structure 会改变正确方法。
4. ID 可用于连接表，但通常不应作为 feature。
5. MAR 不是“完全随机”；它表示缺失可由已观察变量解释。
6. 无序类别不能随便编码成 `0,1,2`；这会制造不存在的顺序和距离。
7. 先用全部数据做 imputation、scaling、vocabulary 或 target encoding，再划分，会污染测试集。
8. 模型准确预测 proxy，不等于准确预测真正关心的目标。

## 我曾卡住或需要纠正的地方

- 看到 `train=.95, test=.93, deployment=.51` 时，最初判断“很可能过拟合”。更准确的结论是 **overly optimistic evaluation**；仅凭三组数字不能确定根因。
- `prediction by mean` 的理解检查：若所有 target 相同，均值预测与每个真实值一致，因此 MSE = 0。
- P3 下半部分强调数据有两种用途：训练模型和独立评估；评估的最终目标是估计 deployment performance。

## 完成状态

- L1.2 p2–p18 已逐页讲解并整理。
- 自测题尚未记录为独立完成。
- 视频、Notebook 与 HW1 完成状态仍未验证。

## 下一步

优先读取并核实 HW1 当前全部题目、截止时间和提交要求，再按题目逐项完成。个人答案与提交文件继续保留在课程仓库之外。
