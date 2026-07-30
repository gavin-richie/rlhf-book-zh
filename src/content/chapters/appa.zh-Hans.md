<!--
  Copyright (c) 2025-2026 Nathan Lambert.
  Licensed under CC BY-NC-SA 4.0:
  https://creativecommons.org/licenses/by-nc-sa/4.0/
  Full license: https://github.com/natolambert/rlhf-book/blob/main/LICENSE-CHAPTERS
-->
---
prev-chapter: "Crafting Model Character and Products"
prev-url: "17-product"
page-title: "附录 A：定义"
search-title: "附录 A：定义"
meta-description: "RLHF、强化学习、语言模型和后训练术语的定义和背景。"
next-chapter: "Beyond \"Just Style\""
next-url: "appendix-b-style"
---

# 附录 A　定义

本附录包括 RLHF 过程中经常使用的所有定义、符号和操作,以及对语言模型的快速概述,这是本书的主导应用。

## 语言建模概述

大多数现代语言模型以自回归方式训练来学习 token(单词、子词或字符)序列的联合概率分布。
自回归只是意味着每个下一个预测取决于序列中的前一个实体。
给定一个 token 序列 $x = (x_1, x_2, \ldots, x_T)$,模型将整个序列的概率分解为条件分布的乘积:

$$P_{\theta}(x) = \prod_{t=1}^{T} P_{\theta}(x_{t} \mid x_{1}, \ldots, x_{t-1}).$$ {#eq:llming}

为了拟合一个准确预测此内容的模型,目标通常是最大化当前模型预测的训练数据的似然。
为此,我们可以最小化负对数似然 (NLL) 损失:

$$\mathcal{L}_{\text{LM}}(\theta)=-\,\mathbb{E}_{x \sim \mathcal{D}}\left[\sum_{t=1}^{T}\log P_{\theta}\left(x_t \mid x_{<t}\right)\right]. $$ {#eq:nll}

实际上,使用关于每个下一 token 预测的交叉熵损失,通过将序列中的真实 token 与模型预测的内容进行比较来计算。

语言模型具有许多架构,在知识、速度和其他性能特征方面具有不同的权衡。
现代 LM,包括 ChatGPT、Claude、Gemini 等,最常使用**仅解码器 Transformer** [@Vaswani2017AttentionIA]。
Transformer 的核心创新是大量利用**自注意力** [@Bahdanau2014NeuralMT] 机制,以允许模型直接关注上下文中的概念并学习复杂的映射。
在本书中,特别是在第 5 章讨论奖励模型时,我们将讨论添加新头或修改 Transformer 的语言建模 (LM) 头。
LM 头是将模型从内部嵌入空间映射到 tokenizer 空间(也称为词汇表)的最终线性投影层。
我们将在本书中看到,语言模型的不同"头"可以应用于将模型微调到不同目的——在 RLHF 中,这最常在训练奖励模型时完成,这在第 5 章中重点介绍。

## 机器学习

- **Kullback-Leibler (KL) 散度 ($\mathcal{D}_{\text{KL}}(P || Q)$)**,也称为 KL 散度,是两个概率分布之间差异的度量。
对于定义在同一概率空间 $\mathcal{X}$ 上的离散概率分布 $P$ 和 $Q$,从 $Q$ 到 $P$ 的 KL 距离定义为:

$$ \mathcal{D}_{\text{KL}}(P || Q) = \sum_{x \in \mathcal{X}} P(x) \log \left(\frac{P(x)}{Q(x)}\right) $$ {#eq:def_kl}


## 自然语言处理

- **选中补全 ($y_c$)**:在备选项中被选中或优选的补全,通常表示为 $y_{chosen}$。

- **补全 ($y$)**:语言模型响应提示而生成的输出文本。通常补全表示为 $y\mid x$。奖励和其他值通常计算为 $r(y\mid x)$ 或 $P(y\mid x)$。

- **策略 ($\pi$)**:可能补全上的概率分布,由 $\theta$ 参数化:$\pi_\theta(y\mid x)$。

- **偏好关系 ($\succ$)**:表示一个补全优于另一个补全的符号,例如 $y_{chosen} \succ y_{rejected}$。例如,奖励模型预测偏好关系的概率,$P(y_c \succ y_r \mid x)$。

- **提示 ($x$)**:提供给语言模型以生成响应或补全的输入文本。

- **拒绝补全 ($y_r$)**:成对设置中不受青睐的补全。

## 强化学习

- **动作 ($a$)**:智能体在环境中做出的决策或移动,通常表示为 $a \in A$,其中 $A$ 是可能动作的集合。

- **优势函数 ($A$)**:优势函数 $A(s,a)$ 量化了在状态 $s$ 中采取动作 $a$ 相对于平均动作的相对益处。它定义为 $A(s,a) = Q(s,a) - V(s)$。优势函数(和价值函数)可以依赖于特定策略,$A^\pi(s,a)$。

- **折扣因子 ($\gamma$)**:一个标量 $0 \le \gamma < 1$,在回报中指数地降低未来奖励的权重,权衡即时性与长期收益,并保证无限时间范围和的收敛。有时不使用折扣,这等价于 $\gamma=1$。

- **奖励优化的期望**:RL 中的主要目标,涉及最大化预期累积奖励:

  $$\max_{\theta} \mathbb{E}_{s \sim \rho_\pi, a \sim \pi_\theta}\left[\sum_{t=0}^{\infty} \gamma^t r_t\right]$$ {#eq:expect_reward_opt}

  其中 $\rho_\pi$ 是策略 $\pi$ 下的状态分布,$\gamma$ 是折扣因子。

- **有限时间范围奖励 ($J(\pi_\theta)$)**:由 $\theta$ 参数化的策略 $\pi_\theta$ 的预期有限时间范围折扣回报定义为:

  $$J(\pi_\theta) = \mathbb{E}_{\tau \sim \pi_\theta} \left[ \sum_{t=0}^T \gamma^t r_t \right]$$ {#eq:finite_horizon_return}

  其中 $\tau \sim \pi_\theta$ 表示通过遵循策略 $\pi_\theta$ 采样的轨迹,$T$ 是有限时间范围。

- **On-policy**:在 RLHF 中,特别是在 RL 和直接对齐算法的争论中,**on-policy** 数据的讨论很常见。在 RL 文献中,on-policy 意味着数据是*精确地*由智能体的当前形式生成的,但在一般的偏好调整文献中,on-policy 扩展为意味着来自该模型版本的生成——例如,在运行任何偏好微调之前的指令调整检查点。在此上下文中,off-policy 可以是在后训练中使用的任何其他语言模型生成的数据。

- **策略 ($\pi$)**,在 RLHF 中也称为**策略模型**:在 RL 中,策略是智能体遵循以决定在给定状态下采取哪个动作的策略或规则:$\pi(a\mid s)$。

- **策略条件值 ($[]^{\pi(\cdot)}$)**:在 RL 推导和实现中,理论和实践的一个关键组成部分是收集以特定策略为条件的数据或值。在本书中,我们将在值函数的简单符号($V,A,Q,G$)及其特定策略条件值($V^\pi,A^\pi,Q^\pi$)之间切换。在期望值计算中同样关键的是从数据 $d$ 采样,这以特定策略为条件,$d_\pi$(例如,在估计 $\mathbb{E}_{s\sim d_\pi,\,a\sim\pi(\cdot\mid s)}\!\left[A^\pi(s,a)\right]$ 时,$s \sim d_\pi$ 和 $a \sim \pi(\cdot\mid s)$)。

- **Q 函数 ($Q$)**:估计在给定状态下采取特定动作的预期累积奖励的函数:$Q(s,a) = \mathbb{E}\left[\sum_{t=0}^{\infty} \gamma^t r_t \mid s_0 = s, a_0 = a\right]$。

- **奖励 ($r$)**:表示动作或状态可取性的标量值,通常表示为 $r$。

- **状态 ($s$)**:环境的当前配置或情况,通常表示为 $s \in S$,其中 $S$ 是状态空间。

- **轨迹 ($\tau$)**:轨迹 $\tau$ 是智能体经历的状态、动作和奖励序列:$\tau = (s_0, a_0, r_0, s_1, a_1, r_1, ..., s_T, a_T, r_T)$。

- **轨迹分布 ($(\tau\mid\pi)$)**:策略 $\pi$ 下轨迹的概率是 $P(\tau\mid\pi) = p(s_0)\prod_{t=0}^T \pi(a_t\mid s_t)p(s_{t+1}\mid s_t,a_t)$,其中 $p(s_0)$ 是先验状态分布,$p(s_{t+1}\mid s_t,a_t)$ 是转移概率。

- **价值函数 ($V$)**:估计从给定状态开始的预期累积奖励的函数:$V(s) = \mathbb{E}\left[\sum_{t=0}^{\infty} \gamma^t r_t \mid s_0 = s\right]$。

## 仅 RLHF

- **参考模型 ($\pi_{\text{ref}}$)**:RLHF 中保存的一组参数,其输出用于正则化优化。

## 扩展术语表

- **思维链 (Chain-of-Thought, CoT)**:思维链是语言模型的一种特定行为,其中它们被引导向以逐步形式分解问题的行为。这最初通过提示"Let's think step-by-step" [@wei2022chain] 完成。

- **蒸馏 (Distillation)**:蒸馏是训练 AI 模型的一组通用实践,其中模型在更强模型的输出上进行训练。这是一种已知能使强大、更小的模型的合成数据。大多数模型通过许可(对于开源权重模型)或服务条款(对于仅通过 API 访问的模型)明确蒸馏规则。"蒸馏"一词现在与来自 ML 文献的特定技术定义重叠。

- **上下文学习 (In-context Learning, ICL)**:此处的上下文指语言模型上下文窗口内的任何信息。通常,这是添加到提示的信息。最简单的上下文学习形式是在提示之前添加类似形式的示例。高级版本可以学习针对特定用例包含哪些信息。

- **(教师-学生)知识蒸馏**:从特定教师到学生模型的知识蒸馏是上述蒸馏的一种特定类型,是该术语的起源。这是一种特定的深度学习方法,其中修改神经网络损失以从教师模型在多个潜在 token/logits 上的对数概率中学习,而不是直接从选定的输出中学习 [@hinton2015distilling]。使用知识蒸馏训练的现代模型系列的示例是 Gemma 2 [@team2024gemma] 或 Gemma 3。对于语言建模设置,下一 token 损失函数可以修改如下 [@agarwal2024policy],其中学生模型 $P_\theta$ 从教师分布 $P_\phi$ 中学习:

$$\mathcal{L}_{\text{KD}}(\theta) = -\,\mathbb{E}_{x \sim \mathcal{D}}\left[\sum_{t=1}^{T} P_{\phi}(x_t \mid x_{<t}) \log P_{\theta}(x_t \mid x_{<t})\right]. $$ {#eq:knowledge_distillation}

- **合成数据 (Synthetic Data)**:这是 AI 模型的任何训练数据,是另一个 AI 系统的输出。这可以是从模型的开放式提示生成的文本到模型重写现有内容的任何内容。