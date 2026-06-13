---
title: 'MATLAB 2025a + MCP：Claude Code 与 Codex 配置笔记'
description: '以 MATLAB R2025a 为例，记录 matlab-mcp-core-server 在 Claude Code 和 Codex 中的配置方式，并讨论如何用 Agent 辅助搭建光伏停车场微电网 Simulink 模型。'
pubDate: 2026-04-25
tags: ['MATLAB', 'MCP', 'Claude Code', 'Codex', 'CN']
heroImage: 'https://img.danarnoux.com/misc/home-2rd1yuubn4hc1.webp'
---

# MATLAB 2025a + MCP：Claude Code 与 Codex 配置笔记

这是一篇关于 MATLAB R2025a、MCP 和 AI 编程代理工作流的配置记录。目标是让实验脚本、仿真模型和工程笔记能被统一地索引、调用和复现。

## Focus

- 连接 matlab-mcp-core-server 到 Claude Code 与 Codex
- 为 Simulink 模型建立可重复的上下文
- 让 Agent 输出可检查、可回滚、可验证的工程改动

## Notes

实际使用时，最重要的是先把路径、版本和运行命令固化下来，再逐步开放模型编辑权限。
