---
title: 'MATLAB 2025a + MCP: Notes on Claude Code and Codex Setup'
description: 'A practical note on connecting MATLAB R2025a to Claude Code and Codex with matlab-mcp-core-server, and using an Agent to help build a Simulink model.'
pubDate: 2026-04-25
tags: ['MATLAB', 'MCP', 'Claude Code', 'Codex', 'EN', 'Engineering']
heroImage: 'https://img.danarnoux.com/misc/home-2rd1yuubn4hc1.webp'
---

# MATLAB 2025a + MCP: Notes on Claude Code and Codex Setup

This note captures a reproducible setup for connecting MATLAB R2025a with coding agents through MCP.

## Focus

- Wiring local tools into Claude Code and Codex
- Keeping model-editing operations auditable
- Using agent assistance without losing engineering control

## Notes

The setup favors explicit commands, narrow permissions, and small reversible edits.
