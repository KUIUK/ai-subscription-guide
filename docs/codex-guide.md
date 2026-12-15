---
title: "OpenAI Codex 使用与订阅指南"
description: "Codex 会员、Codex 订阅：OpenAI Codex 使用与订阅指南，GoAIPlus 中文资料整理。"
lang: zh-CN
last_reviewed: 2026-12-15
tags: [Codex, GPT-6.3 Astra, Persistent, ChatGPT]
---

# OpenAI Codex 使用与订阅指南

更新日期：2026-12-15

## Codex 能做什么
Codex 可帮助阅读代码、修改项目、执行检查及解释变更。开始之前应确认任务目标、验收标准和当前客户端可用能力。
## 订阅与计费
通过 ChatGPT 登录使用 Codex 和通过 API 调用可能采用不同额度及计费规则。先核对当前账号的权益，不把会员费等同于 API 余额。
## 当前用量规则

官方文档说明，以 ChatGPT 账号登录的 Codex 与 ChatGPT Work 共享用量、积分与计费限制；使用 API Key 登录时按 API 计费。购买前检查是否需要额外积分，不要将二者混淆。详见[官方认证方式](https://learn.chatgpt.com/docs/auth)。

## 推荐工作流程
为任务创建独立分支，说明预期修改范围，审查 diff 并运行测试，再决定是否合并。不要上传密钥、生产配置或未经授权的客户资料。身份验证使用官方流程。
官方：[Codex 文档](https://learn.chatgpt.com/docs/pricing) · [套餐](https://chatgpt.com/pricing/)。
相关：[Pro 选购](chatgpt-pro-guide.md) · [安全](account-security.md)


## Codex 2026 年 12 月新变化

GPT-6.3 Astra 于 12 月 11 日发布，支持更复杂的代码与视觉任务。在支持的桌面 Codex 中选择 Astra，按官方说明启用 Persistent 长任务模式。它适合有明确验收目标的迭代任务，但可能消耗更多额度。

12 月 14 日起符合条件的 Plus、Pro、Business 账号逐步采用 ChatGPT 与 Codex 共享用量。原文中仅描述 Work/Codex 共享的旧规则适用于更新前体验，新规则见 [统一体验专题](news/chat-work-unified.md)。

## 开发任务实用清单

从隔离分支开始，先定义测试场景和不可修改范围；要求解释变更，运行回归测试，检查数据库及部署操作。若使用 Persistent，必须明确终止条件。通过 API Key 登录和使用 ChatGPT 账号登录的计费不同，不要把 API token 价格误认为会员固定任务数。

[官方发布](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra) · [官方用量](https://learn.chatgpt.com/docs/pricing) · [Astra 详细教程](news/gpt-6-3-astra-guide.md)

---

[返回首页](../README.md) · [GoAIPlus 品牌网站](https://goaiplus.shop/)

由 GoAIPlus 维护，非官方授权或独立测评。具体权益、价格及地区限制以官方为准。
