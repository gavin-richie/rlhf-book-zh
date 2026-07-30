<!--
  Copyright (c) 2025-2026 Nathan Lambert.
  Licensed under CC BY-NC-SA 4.0:
  https://creativecommons.org/licenses/by-nc-sa/4.0/
  Full license: https://github.com/natolambert/rlhf-book/blob/main/LICENSE-CHAPTERS
-->
---
prev-chapter: "Beyond \"Just Style\""
prev-url: "appendix-b-style"
page-title: "附录 C：实际问题"
search-title: "附录 C：实际问题"
meta-description: "运行 RLHF 和后训练实验的实用建议,从工程约束到调试。"
next-chapter: "Home"
next-url: "https://rlhfbook.com/"
---

# 附录 C　实际问题

本附录涵盖了大规模运行后训练实验的实际考虑。
这采取了一系列教训的形式,而不是连贯的叙述。

## 后训练的计算成本

后训练运行的成本有两种不同的范围界定方式。
最大的成本在开发配方上,可能轻松是最终几次训练运行的计算的 10 倍到 100 倍。
二次成本(更容易衡量)是彻底应用配方的成本,这包括多个种子、仔细评估、潜在的工程问题等。

对于第一种成本,要开发像 Tülu 3 [@lambert2024t] 这样的后训练配方,团队在最终模型之前运行了大约 7B 规模的数千次实验/评估。

对于最终运行,Olmo 3 报告详细说明了训练最终 32B Think 模型 [@teamolmo2025olmo3] 的内容:

> Post-training follows a different operational pattern in which we run each stage multiple times, sweeping over learning rates and other hyperparameters. The theory for post-training, particularly, RL, is less developed, so we have to run multiple experiments to identify the optimal hyperparameters for a given base model. We hope to address this in future work.
>
> During post-training, checkpoint evaluation consumes a larger proportion of compute resources, in part due to long generations from reasoning models on core benchmarks. For SFT, we swept over four candidate learning rates, on 256 GPUs each, in parallel for 36 hours. Then approximately 12 hours was spent on evaluation, merging, and checkpoint confirmation, totaling approximately two days. DPO training takes less time per run (about 18 hours for a full learning-rate sweep on 64 GPUs per job) but in practice extended over multiple days due to cluster instability. The final RL runs for the initial Olmo 3 Think 32B spanned approximately 5 days with at least a day of training time lost due to stability issues. After the initial release of Olmo 3, we continued our best RL run for another 21 days on 224 GPUs to produce Olmo 3.1 Think 32B.

随着强化学习扩展变得更加标准实践,这将进一步转变 [@khatri2025art]。
延续上面的示例,原始 Olmo 3 32B Think 后训练仅花费了几周,为了发布改进的 Olmo 3.1 32B Think 模型,团队需要使用 RLVR 额外训练 3.5 周。这是*时间*上的大量成本,而不仅仅是总计算成本。

## 评估方差

后训练中一个被低估的挑战是评估方差,尤其是随着推理模型的兴起,这些模型需要使用高于 0 的温度进行采样以获得最佳评估分数。
使用模型的任何采样,输出都会变得更多变。
不同的基准具有截然不同的稳定性特征,这是由于提示难度的差异、评估集中的提示数量、正在训练的模型的脆弱性等。

在 Olmo 3 期间,团队跟踪了用于评估推理模型的不同评估的方差。
下表显示了每个评估的标准差,计算为 14 个模型的 3 次运行标准差的平均值(计算每个模型的标准差,然后按评估取平均值):

| 类别       | 基准             | 标准差 |
|------------|------------------|--------|
| 高方差     | GPQA             | 1.48   |
|            | AlpacaEval 3     | 1.24   |
|            | IFEval           | 0.88   |
| 稳定       | ZebraLogic       | 0.56   |
|            | Omega            | 0.56   |
|            | AIME 24 (Avg@32) | 0.54   |
|            | HumanEvalPlus    | 0.46   |
|            | AgiEval          | 0.43   |
|            | BigBenchHard     | 0.39   |
| 非常稳定   | LiveCodeBench (Avg@10) | 0.29   |
|            | MBPPPlus         | 0.27   |
|            | MATH             | 0.25   |
|            | MMLU             | 0.22   |
|            | PopQA            | 0.16   |

Table: 跨多次推理运行的评估基准的标准差,按稳定性分类(数据来自 Olmo 3)。 {#tbl:eval_variance}

一些评估(例如 LiveCodeBench)既嘈杂又便宜(通过集合中的少量提示),因此通过对每个模型重新运行评估 10 次,评估可以从高方差集合移动到稳定设置。这可以对每个评估执行,但它可以轻松地使成本膨胀。

我们还看到评估设置(如批量大小、vLLM 内的张量并行设置(例如,基线的 TP=2)以及跨基础设施对长生成进行采样的其他敏感数值)中的方差来源。方差在推理器中无处不在。

## 管理训练性能方差

在本书中讨论的所有后训练配方和工具中,最终模型在性能方面存在有意义的方差。
了解此方差的分布、其来源及其影响对于创建强大的模型至关重要。
训练最终模型的目标是通过改变训练参数和随机种子来对许多点进行采样,以获得尽可能强的模型。
请注意,这是模型*实际*变得更好与不仅仅是从评估噪声中重新生成的好处之间的平衡。

上一节侧重于*评估*噪声,更棘手的噪声来源是训练不确定性。
评估噪声可以通过对给定检查点运行更多测试来管理(均匀降低噪声),模型被训练一次并且可以从正面异常值中*受益*。

实际上,训练团队采取许多步骤来从其训练配方中捕获最大可能的价值:

1. 为每个最终模型运行扫描学习率、批量大小等核心优化值。例如,使用新基础模型,我建议在广泛区域内运行 10 个学习率以确保您处于最佳范围,然后在更紧密的最佳窗口中重新运行。
2. 在最佳的几个设置上运行多个种子。随机种子可以对最终模型产生有意义的效果,并且值得花费计算。
3. 模型合并被确立为用于创建强大模型的关键工具。合并可以通过多种方式完成,从合并同一数据上的不同检查点到合并特定领域的专门模型。通常,合并被视为最终配方中强大而简单的工具,但尚未明确建立准备用于稍后合并的模型的最佳实践 [@yadav2024matters]。

## 识别糟糕的训练任务

训练模型时建立的一个重要直觉是不同类型的模型问题。
您希望将大部分时间花在当前数据、算法或配方不够好的问题上。
另一方面,在设置新配方时,有时某些方法就是损坏的。

理解这一点的最佳方法是在一个基本静态的评估套件上评估许多模型。然后,您将培养一种直觉,了解哪些测试难以通过后训练干预来改变(通常是知识密集型评估,如 MMLU)。
当后训练设置中某些东西非常、非常损坏时,这些基本稳定的评估通常可以在训练任务中下降 10-20 分。
这是开发工具时最有用的信号之一!