<!--
  Copyright (c) 2025-2026 Nathan Lambert.
  Licensed under CC BY-NC-SA 4.0:
  https://creativecommons.org/licenses/by-nc-sa/4.0/
  Full license: https://github.com/natolambert/rlhf-book/blob/main/LICENSE-CHAPTERS
-->
---
prev-chapter: "Definitions"
prev-url: "appendix-a-definitions"
page-title: "附录 B：超越"只是风格""
search-title: "附录 B：超越"只是风格""
meta-description: "RLHF 和后训练在语言模型中塑造的风格、校准和信息呈现问题。"
next-chapter: "Practical Issues"
next-url: "appendix-c-practical"
---

# 附录 B　超越"只是风格"

RLHF 的早期发展使其获得了"只是风格迁移"的名声;其他严厉的批评集中在 RLHF 如何操纵输出中信息的呈现方式。
本附录解释了为什么风格是理解 RLHF 所提供的价值的核心——以及为什么它对模型能力和用户体验都有积极影响。

RLHF 仅与风格迁移相关的想法在两个方面阻碍了 RLHF 的叙述。
第一个是 RLHF 如何与模型的小而不重要的更改相关联。
当人们讨论风格迁移时,他们不会将其描述为重要或令人兴奋的——他们认为这是表面的。
然而,风格是人类价值的无穷无尽的源泉;这就是为什么重述故事可以产生新的畅销书(例如 [Sapiens](https://en.wikipedia.org/wiki/Sapiens:_A_Brief_History_of_Humankind)),并且它是继续推进我们的知识生态系统的基本部分。
风格与信息是什么是交织在一起的。

第二个原因是许多人错过了这样一个事实:做得好的 RLHF 可以提高流行 LLM 评估的分数。
我们已经看到不同的风格实际上可以通过 Llama 3 [@dubey2024llama] 有意义地改善评估。
Llama 3 Instruct 模型在 Arena 上得分极高,这被接受是因为它们具有更有趣的个性——它们比同时代的其他模型更简洁、更聪明。
不管许多 LLM 用户痴迷的基准分数如何,如果 RLHF 将使语言模型变得更有趣,那就是已交付的价值。

在本附录中,术语"chattiness"用于涵盖使用 RLHF 训练的模型响应长度的不断增长,但它也涵盖了诸如大量使用 markdown、表情符号以及以项目符号列表格式化答案之类的技术。
为了将本附录中的讨论置于具体背景中,下面显示了同一 Tülu 3 系列中两个模型对同一示例补全的响应——一个仅进行指令微调,第二个应用通过长度控制 DPO 进行偏好调整。
首先,对提示 `What is reinforcement learning from human feedback?` 的指令调整补全(确切模型是 [Llama 3.1 Tulu 3 70B SFT](https://huggingface.co/allenai/Llama-3.1-Tulu-3-70B-SFT)) [@lambert2024t]:

```text
Reinforcement learning from human feedback, also known as human-in-the-loop reinforcement learning, is a subfield of machine learning where the primary goal is to train reinforcement learning agents to perform tasks by incorporating feedback from humans. This feedback can come in various forms, such as binary rewards (e.g., right or wrong), scalar rewards, preferences between actions, demonstrations, natural language instructions, or corrections to the agent's behavior.

The idea behind reinforcement learning from human feedback is to leverage human intuition and decision-making abilities to guide the learning process of the agent. In traditional reinforcement learning, an agent learns to make decisions by interacting with an environment and receiving rewards or punishments based on the outcomes of those interactions. However, defining a suitable reward function can be challenging and time-consuming, often leading to reward shaping or reward hacking, where the agent finds unexpected and often unintended ways to maximize the reward.

By using human feedback, reinforcement learning can address some of these issues by allowing humans to directly influence the learning process. Human trainers can provide real-time feedback, scale their feedback to match the complexity of the task, and update their feedback based on the agent's progress. This approach can lead to more robust and generalized agents, as they are guided not by handcrafted reward functions but by the nuanced understanding and experience of human trainers.

However, reinforcement learning from human feedback faces several challenges, such as the high cost of obtaining human feedback, subjective and inconsistent feedback, scaling issues, and methods for efficient and effective integration of human feedback into learning algorithms. Despite these challenges, the research in this area has shown promising results in various applications, including robotics, video games, prosthetics control, natural language processing, and many more.
```

以及来自 [Llama 3.1 Tulu 3 70B DPO](https://huggingface.co/allenai/Llama-3.1-Tulu-3-70B-DPO) 的 RLHF 后补全:
```text
Reinforcement learning from human feedback (RLHF) is a subset of reinforcement learning (RL) where the rewards that guide the learning process are provided by humans, rather than a pre-specified numerical reward function. This is particularly useful in situations where it is hard or infeasible to design a suitable reward function, or where the desired performance involves subjective judgments that humans are uniquely equipped to provide.

In traditional reinforcement learning, an agent interacts with an environment. With each interaction, the agent performs an action, receives an observation, and gets a numerical reward that tells it how well it performed in that situation. Through many such interactions, the agent learns to maximize the cumulative reward.

In contrast, in reinforcement learning from human feedback:

1. **Human Input:** Instead of a predefined reward function, the feedback comes from human evaluators, who provide qualitative, subjective judgments about the agent's performance. This feedback can be in various forms, such as numerical ratings, binary preference signals, natural language feedback, or even demonstrations showing how to improve.

2. **Feedback Loop:** Human evaluators observe the agent's actions or outcomes and provide feedback in real-time (or close to real-time). The agent learns through this iterative feedback loop, gradually adapting its behavior to align more closely with human preferences.

3. **Reward Shaping:** Because raw human feedback is not always directly usable in learning algorithms due to variability and potential bias, a reward shaping process may be involved, whereby human feedback is converted into a more stable signal that guides learning.

4. **Preference-based RL:** One common approach within RLHF is preference-based reinforcement learning, where the agent is trained by comparing pairs of actions (or outcomes) and receiving human feedback on which one is better. From these pairwise comparisons, the agent infers a reward function that it can use to guide its actions.

5. **Inverse Reinforcement Learning (IRL):** Another technique used in RLHF is IRL, which aims to infer the underlying reward function that could explain human actions or decisions, and then use that reward function to train the agent.

**Applications:**

Reinforcement Learning from human feedback has found applications in:

- **Robotics:** Teaching robots to perform tasks that are difficult to specify with predefined reward functions.
- **Game playing:** Human feedback can guide AI agents to better emulate human-like strategies or behaviors.
- **Language and content generation:** For example, suggestively guiding AI models to generate more coherent, creative, or helpful content.
- **Recommendation systems:** Human feedback can help adjust and refine the recommendations provided to users.

**Challenges:**

Using human feedback introduces some specific challenges:

1. **Scalability:** Human feedback is time-consuming and expensive to collect, and it's hard to scale to complex or high-dimensional tasks.
2. **Bias and Noise:** Human feedback can be noisy, inconsistent, and biased, leading to suboptimal learning outcomes.
3. **Alignment:** Ensuring that the reinforcement learning agent aligns with the true preferences of the human evaluator(s) and not just the superficial feedback is difficult.
4. **Safety and Misuse:** There can be concerns about the safety and ethical implications of using potentially flawed human feedback, especially if the feedback process is corrupted or gamed.

Researchers are actively working on techniques to mitigate these challenges and improve RLHF approaches. One such approach is leveraging machine learning models to amplify the efficacy of the human feedback, for example, by learning to generalize from sparse human input or by synthesizing plausible feedback in situations where direct human input is not available.
```

DPO 模型的响应具有相似的信息,因为两个模型都在相同的预训练基础模型上进行训练,但偏好微调添加了更多结构、格式,当然还有长度,这些已被反复证明与语言模型的一般人类偏好概念相关。
有关更多此类示例,请参阅本书附带的补全库 [https://www.rlhfbook.com/library](https://rlhfbook.com/library)。

## 聊天性平衡

RLHF 或偏好微调方法正被无数人用于提升 AlpacaEval 和其他自动聊天排行榜的分数(这些排行榜使用 LLM 作为评判者来近似代理在简单对话任务中的有用性、无害性和诚实性),但 RLHF 在这里带来的巨大收益并未在更难博弈的评估(如 Arena)上按比例转移分数。
矛盾在于,虽然 RLHF 方法对这些模型提供了可衡量的改进,但这种训练并不总是转化为人们关心的性能。
通过 RLHF 文献的建立,大量模型已使用相关方法发布以提升模型的"对齐",但他们经常走得太远,并发布的评估分数从误导到毫无意义。

这些由对齐驱动的 RLHF 方法,如果做得正确,会使模型更易于使用且更有趣。
这通常伴随着 MT Bench 或 AlpacaEval 等评估工具的明显改进。

在 2023 年秋季,关于直接偏好优化 (DPO) 及其相对于近端策略优化 (PPO) 和其他基于 RL 的偏好微调方法的角色的争论达到顶峰——聊天评估与现实世界性能的平衡是争论的核心(有关权衡的更多技术讨论,请参阅第 8 章、Ivison et al. 2024 [@ivison2024unpacking],或[此演讲](https://youtu.be/YJMCSVLRUNs))。
问题在于,您也可以在反馈循环中使用 DPO 和 PPO 等技术或使用大量数据,以在数学或编码等其他任务上严重损害模型,以此换取聊天性能。

在 DPO 与 PPO 辩论的扩散期间,有许多论文发表,具有令人难以置信的基准,但没有有意义的采用。
如果这些论文发布了模型权重,它们在公共使用中并不流行,因为这些模型在一般使用中不够稳健。
在 2023 年秋季或之后不久应用 RLHF 时,没有办法使 70 亿参数模型的对齐版本实际上在综合基准上击败 GPT-4(这种比较将成立,当时的小模型无法稳健地击败最好的、大型前沿模型)。
这似乎很明显,但总有论文声称这些结果。
@fig:DNO 来自一篇称为 Direct Nash Optimization (DNO) 的论文,该论文认为其模型在 2024 年 4 月针对 7B 模型的 AlpacaEval 上是或类似的最新技术 [@rosset2024direct]。
作为背景,DNO 是一种批量的、on-policy *迭代* 替代方案,用于奖励模型+PPO(经典 RLHF)或单次 DPO,通过将对齐定位为针对偏好 oracle 寻找纳什均衡,直接优化成对偏好(胜率差距)。
当学术激励与引起整个社会极端兴趣的技术相互作用时,就会出现这些挑战。

![Results from the paper on Direct Nash Optimization (DNO) highlighting their small model outperforming the likes of GPT-4. Rosset et al. 2024. License CC-BY.](images/dno-figure.png){#fig:DNO width=550px}

即使是 2024 年 1 月的开创性论文 Self Rewarding Language Models [@yuan2025selfrewardinglanguagemodels] 也披露了在 Llama 2 70B 上的不切实际的强分数。
当然,当时,70B 模型可以比 7B 模型更接近 GPT-4(正如我们在 2024 年令人印象深刻的 Llama 3 发布中看到的那样),但将模型的现实与现代 RLHF 论文中的主张分开是很重要的。
这些模型针对狭窄的测试集进行调整,在实际使用中不能很好地坚持,无法与它们声称击败的更大模型相提并论。
更多类似的方法来来去去,分享有价值的见解和过度销售的结果,这使得 RLHF 更难理解。

应用了"古怪 RLHF"的模型的一个症状通常是长度偏差。
这变得如此常见,以至于 AlpacaEval 和 WildBench 等多个评估系统在它们中都具有线性长度校正机制。
这修补了在使用聊天性上"击败 GPT-4"或当天领先前沿模型的激励,并创建了一个更少博弈化的动态,在此动态中,更短、有用的模型实际上可以获胜。

无论如何,仅为聊天性对齐聊天模型现在在文献中带有一声誉税,其中承认这些狭义的方法可能以其他方式损害模型。
2023 年原始 Alibaba Qwen 模型中的这一注释是早期对齐实验中多次观察到的,夸大了聊天性和性能之间的权衡 [@qwen]。

> We pretrained the models with a large amount of data, and we post-trained the models with both supervised fine-tuning and direct preference optimization. However, DPO leads to improvements in human preference evaluation but degradation in benchmark evaluation.

正确完成此权衡的一个早期好例子是 2024 年 3 月的 Starling Beta 模型 [@zhu2024starling]。
这是一个从另一个聊天模型 OpenChat [@wang2023openchat](实际上由整个其他组织训练)微调而来的模型。
其训练完全专注于 k 维奖励模型训练和 PPO 优化,并在 Arena 中将其提升 10 位。
该模型的平均响应长度增加,但以一种足以实际帮助人工评分者的方式增加。
后面的示例(例如 Olmo 3)被记录为经历了大量的聊天训练,但作者更喜欢具有更高数学、编码和推理分数的最终模型检查点,而不是可能在基于 LLM 作为评判者的聊天基准上得分最高的潜在检查点 [@teamolmo2025olmo3]。

一个自然的问题是:为什么 RLHF 使模型响应更长?
从根本上说,Arena 等评估已经表明,与简洁响应相比,模型的一般用户通常更喜欢更长、更完整的答案。
更长的答案在快速评估它们的用户看来可能感觉更彻底、有帮助,甚至更值得信赖。
这并不代表*每个*用户的偏好,但这些模型经过训练以匹配许多数据标注者的平均偏好,因此 RLHF 倾向于使模型更冗长。