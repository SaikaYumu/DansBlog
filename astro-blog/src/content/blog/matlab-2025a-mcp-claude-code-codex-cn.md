---
title: 'MATLAB 2025a + MCP：Claude Code 与 Codex 配置笔记'
description: '以 MATLAB R2025a 为例，记录 matlab-mcp-core-server 在 Claude Code 和 Codex 中的配置方式，并讨论如何用 Agent 辅助搭建光伏停车场微电网 Simulink 模型。'
pubDate: 2026-04-25
updatedDate: 2026-04-25
tags: ['MATLAB', 'MCP', 'Claude Code', 'Codex', 'CN']
heroImage: 'https://img.danarnoux.com/misc/home-2rd1yuubn4hc1.webp'
---

# MATLAB 2025a + MCP：Claude Code 与 Codex 配置笔记

## 前言

我最近在尝试把 MATLAB R2025a 接入 AI Coding 工作流，让 Claude Code / Codex 这类工具不只是生成 MATLAB 代码，而是能够通过 MCP 调用 MATLAB、创建脚本、检查模型，甚至辅助搭建 Simulink 工程。

我的导师总是热衷于 AI 接入专业软件提升效率这件事，所以从去年 5 月起其实就一直在让我探索。我那个时候借用了我兄弟 Nix 的 Claude，看看能不能用 Claude 生成一个用于光伏停车场 EMS 系统的 Simulink 模型。不过那个时候 AI 的强度远不如现在，生成出来的模型问题很大，不怎么使用 Simscape 模块，大量使用 MATLAB Function 去组合。说实话效果一般，我做了好久优化，优化方案本身倒是有一点，最难受的是后期人工维护和修改困难。

这篇文章还是以配置为主线：先讲 Claude Code 和 Codex / VS Code Codex 怎么接 MATLAB MCP，再讲我更推荐的使用方式，直接让它参与 Simulink 建模。但前提是你要把需求描述清楚，尤其是你要对 Simulink 的一些库、模型边界、信号接口有基本理解。

## 准备工作

需要准备：

- 连接 matlab-mcp-core-server 到 Claude Code 与 Codex
- 安装 MATLAB R2025a，并确认命令行可以启动
- 本地 Node.js / Python 环境
- 一个可以编辑 MCP 配置的 Agent 客户端
- 一个明确的测试脚本，而不是上来就改复杂模型

我建议先把下面这段发给 Claude Code 或 Codex，让它先进入“只计划、不修改”的状态：

```text
阶段 0：启用计划模式，先让 Agent 整理实施方案

阶段 1：列明系统边界和建模假设

阶段 2：让 Agent 生成 Simulink 建模脚本

阶段 3：运行脚本创建第一版模型

阶段 4：检查模块库、连接关系、信号命名和参数

阶段 5：逐步加入 BESS 控制、PCC 功率统计和 MPC 接口
```

这是非常关键的一步。很多模型做坏不是因为 AI 不会写脚本，而是因为需求一开始就没讲清楚。你要让它先把问题问出来，把建模边界列出来，再进入实现。

## matlab-mcp-core-server 是什么

简单说，它是一个 MCP Server，让支持 MCP 的客户端可以通过协议调用 MATLAB。它不是让 Agent 直接在编辑器里猜命令，而是把“打开 MATLAB、执行脚本、读取输出、检查错误”变成一组可控工具。

配置完成后，Agent 可以做的事情大概是：

```text
1. 读取当前工程目录和 MATLAB 路径
2. 生成并运行 .m 脚本
3. 捕获 MATLAB 命令窗口输出
4. 检查脚本报错
5. 反复修正脚本直到模型可以构建
```

我的经验是，不要一开始就让它“帮我做一个微电网”。这句话太大了。更好的说法是：先让它为一个 PV + BESS + Grid 的最小模型建立骨架，并且每一步都要能被脚本复现。

## Claude Code 配置

Claude Code 的配置思路比较直接：让 MCP server 作为一个本地进程启动，然后把它登记到 Claude Code 的 MCP 配置里。

示意配置大概长这样：

```json
{
  "mcpServers": {
    "matlab": {
      "command": "node",
      "args": [
        "D:/Tools/matlab-mcp-core-server/dist/index.js"
      ],
      "env": {
        "MATLAB_ROOT": "C:/Program Files/MATLAB/R2025a"
      }
    }
  }
}
```

真实路径按你自己的安装位置来。配置完以后，不要急着建模。先让 Claude Code 做一轮最小测试：

```matlab
disp(version)
which simulink
bdclose all
new_system('mcp_smoke_test')
open_system('mcp_smoke_test')
save_system('mcp_smoke_test')
```

如果这一步都不稳定，后面的复杂建模就不用继续了。先把权限、路径、工作目录、MATLAB 启动方式修好。

## Codex / VS Code Codex 配置思路

Codex 这边我更倾向于把 MCP 配置写得保守一点，尤其是不要一上来就允许它在工程目录里大范围写文件。可以先让它只读项目结构、生成计划，再把具体脚本落到一个临时目录里。

我会给它这样的约束：

```text
请先不要修改现有模型。
请先输出一个 build_model.m 的计划版本。
所有新增模块必须写出库路径。
所有信号命名必须可读。
每次运行脚本后，先汇报 MATLAB 报错和模型结构，再决定下一步。
```

这样做的好处是，Agent 不会把 Simulink 当成一块可以随意涂抹的画布。它会更像一个工程助理，先列假设，再写脚本，再检查结果。

## 让 Codex 检查本地 MCP 配置

配置好以后，我通常会让 Codex 做下面几类检查：

```text
1. MCP server 是否能启动
2. MATLAB 命令是否能被调用
3. 当前工作目录是否正确
4. Simulink 是否可用
5. 生成脚本是否能写入预期目录
```

如果它报告“找不到 MATLAB”或者“权限不足”，不要急着换模型。先把环境变量和启动命令修掉。大多数问题不是 Agent 的推理问题，而是本地工程环境没有被稳定暴露出来。

## 第一次测试

第一次测试我建议做一个特别小的系统。比如只创建一个空模型，加两个常量源、一个 Sum、一个 Scope，然后保存。

```matlab
model = 'mcp_first_test';
bdclose('all');
new_system(model);
open_system(model);

add_block('simulink/Sources/Constant', [model '/PV']);
add_block('simulink/Sources/Constant', [model '/Load']);
add_block('simulink/Math Operations/Sum', [model '/Balance']);
add_block('simulink/Sinks/Scope', [model '/Scope']);

add_line(model, 'PV/1', 'Balance/1');
add_line(model, 'Load/1', 'Balance/2');
add_line(model, 'Balance/1', 'Scope/1');

save_system(model);
```

这个模型没有工程意义，但它能验证 MCP 的调用链是不是完整：脚本生成、MATLAB 执行、Simulink 建模、模型保存，任何一环坏了都会暴露。

## 基础连通性测试

完成最小测试后，再开始验证 Simscape、Specialized Power Systems 或你真正要用的库。比如：

```matlab
libs = {
  'simulink/Sources/Constant'
  'simulink/Math Operations/Sum'
  'simscape/Electrical/Specialized Power Systems/Sources/Controlled Voltage Source'
};

for i = 1:numel(libs)
    try
        load_system(libs{i});
        fprintf('OK: %s\n', libs{i});
    catch ME
        fprintf('MISS: %s\n%s\n', libs{i}, ME.message);
    end
end
```

这里的重点不是先写一个完美脚本，而是验证 MCP 能不能让 Agent 直接参与 Simulink 建模。

## 让 Agent 直接参与 Simulink 建模

不过要提前说清楚：用 Agent 搭 Simulink 模型不是一句“帮我做个微电网”就能结束的。过程通常会比较长，你要不断描述需求、检查模型、指出问题、让它修改。

我会把这个过程拆成几步：

```text
阶段 0：启用计划模式，先让 Agent 整理实施方案
阶段 1：明确系统边界和建模假设
阶段 2：让 Agent 生成 Simulink 建模脚本
阶段 3：运行脚本创建第一版模型
阶段 4：检查模块库、连接关系、信号命名和参数
阶段 5：逐步加入 BESS 控制、PCC 功率统计和 MPC 接口
```

这里要特别注意，BESS、停车场综合负荷、PCC 和外部电网，这里的重点不是先写一个能跑平衡脚本然后结束，而是验证 MCP 能不能让 Agent 直接参与 Simulink 建模。

## 我的建议

我的建议是：不要让 Agent 直接改你最重要的模型。先用脚本生成一个可重复的最小工程，然后把每一次修改都写进脚本。这样你可以随时回滚，也可以让另一个 Agent 或同事复现。

同时，任何“看起来生成成功”的模型都要人工检查。尤其是：

- 模块库路径是否真的正确
- 信号方向是否符合物理意义
- Scope 和 To Workspace 是否足够
- 参数单位是否一致
- 模型能否从空目录重建

如果这些都做不到，它只是画了一个看起来像模型的图，不是一个工程模型。

## 小结

总之，我还在，只是最近真的很忙。博客会继续更新，只是频率可能没法保证每周一篇。

这套 MCP + MATLAB 的方案，我目前最看重的不是“一键生成完整模型”，而是让 Agent 参与工程过程：先计划、再脚本化、再验证、再迭代。只要这个闭环稳定下来，它就能帮你省掉很多机械但容易出错的工作。
