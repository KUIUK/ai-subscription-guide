---
title: "GPT-6.3 Astra 怎么用？ChatGPT Plus/Pro、Codex 与 API 指南"
description: "2026 年 12 月 GPT-6.3 Astra 发布，了解会员资格、新入口、音视频理解及 Persistent 模式。"
lang: zh-CN
last_reviewed: 2026-12-15
tags: [GPT-6.3 Astra, ChatGPT Plus, Codex, Persistent]
---

# GPT-6.3 Astra 怎么用？ChatGPT Plus/Pro、Codex 与 API 指南

官方资料核对日期：2026-12-15。由 GoAIPlus 维护，非官方项目；未进行第三方付款测试。

## 发布背景

OpenAI 于 2026 年 12 月 11 日发布 GPT-6.3 Astra，重点面向复杂软件开发、视觉设计和分析。本文依据 [官方发布](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra) 与 [模型文档](https://learn.chatgpt.com/docs/models) 整理。

## 与 GPT-6.2 的区别在哪里？

对需要反复修改和验证的任务，Astra 可以结合项目规则完成代码、测试及后续调整。音视频理解让模型直接分析录音和画面，可用于定位演示中的操作问题。输出依然需要人工核验，不等于保证正确。

| 场景 | 推荐核对事项 |
| --- | --- |
| 前端改版 | 手机、桌面视图是否正常，功能回归是否通过 |
| 音频分析 | 发言、背景噪声与关键时间点是否准确 |
| 视频复核 | 画面与旁白是否一致，原始素材是否合适上传 |
| 大型工程任务 | 修改范围、运行成本、测试和回滚方案 |

## Plus、Pro 用户怎么找到模型？

官方已开始向符合条件的 Plus、Pro、Business、Enterprise、Edu 账号分批开放。进入自己的账号并确认计划状态。12 月 14 日前后的界面不同：旧版可在 Work 的模型选择器查找，新统一界面可检查输入框附近的高级模型设置；Codex 仍使用独立入口。CLI 可使用 /model 查看支持模型。

如果没有看到 Astra，先确认客户端版本、账号资格和开放进度，不要重复付款。

## Persistent 模式是什么？

在支持的 Codex 桌面界面选择 Astra 后，使用推理滑杆旁的无穷符号打开 Persistent（也可能需要先在设置中启用）。该模式适合边运行边检验的长任务，会消耗更多用量。建议先定义目标、允许操作的范围和停止条件，避免直接对生产环境执行未经验证的操作。API 中的对应模式仍为 beta，具体限制以 [官方长任务文档](https://learn.chatgpt.com/docs/long-running-work) 为准。

## ChatGPT 会员和 API 是两种购买路径

| 使用方式 | 入口 | 费用 |
| --- | --- | --- |
| ChatGPT | 自己的会员账号 | 套餐及可用额度 |
| Codex | 支持的客户端或 CLI | ChatGPT 登录用量或独立 API 计费 |
| Responses API | 合规的 API 组织与密钥 | 按 API 定价计费 |

API 模型 ID 为 gpt-6.3-astra。已有会员不代表 API 费用全部包含。详见 [Codex 指南](../codex-guide.md)。

## 常见问题

**Plus 能用吗？** 官方面向符合条件的 Plus 用户逐步开放，具体可用状态以账号为准。

**一定要升级 Pro 吗？** 不一定。高频长任务更可能消耗较多用量，先检查现有会员实际使用情况。

**中国大陆充值后能否使用？** 当前官方支持地区列表未列中国大陆。订阅不能改变服务地区或账号资格；不建议绕过地区限制。[官方地区列表](https://help.openai.com/en/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)。

**模型名称是不是会员商品？** 不是，模型开放和会员购买是两个不同概念。

[查看官方套餐](https://learn.chatgpt.com/docs/pricing) · [Chat 与 Work 合并说明](chat-work-unified.md)

---

[返回最新动态](README.md) · [ChatGPT 订阅指南](../chatgpt-subscription-guide.md) · [GoAIPlus 网站](https://goaiplus.shop/)

