<div align="center">

  <img src="./assets/icon-180.png" alt="dsh-qoder-m4" width="140" />

  <h1>dsh-qoder-m4</h1>

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![DSH Plugin](https://img.shields.io/badge/DSH-Plugin-6f42c1.svg)](https://github.com/yjj1147774015/dsh-qoder-m4)

[English](./README.md) | 简体中文

面向 **DeepSeek Harness (DSH)** 的 **Qoder 订阅与 MiniMax-M4（`mmodel_latest`）交互式插件**。

</div>

## 核心特性

- **输入框左下角「M4 快捷控制面板」**（`conversation.input.left`）：
  - **一键切换到 MiniMax-M4（`mmodel_latest` · x0.16）**，并支持一键「设为默认」（新建会话自动默认 M4）。
  - **思考深度快切**：`low` / `medium` / `high` / `xhigh` / `max` 一点即用。
  - **上下文档位快切**：`200K` / `400K` / `1M`，与右侧档位及 `/m4` 命令双向同步。
  - **实时额度进度条 + 加油包显示 + 全量模型搜索快切**（支持 19 个 Qoder 模型检索与倍率展示）。
  - **区域切换 + 鉴权管理**：内置 **国际版 (Global) / 中国区 (China)** 切换、浏览器一键 OAuth（带复制链接与取消）、以及 `PAT` / `dt-` 令牌在线校验保存。
- **原生直连 `dt-` 设备令牌**：跳过导致 `HTTP 400` 的 `/api/v1/jobToken/exchange`，同时完整保留标准 PAT 与浏览器 OAuth。
- **斜杠命令**：
  - `/m4 [low|medium|high|xhigh|max] [200k|400k|1m] | default | help`
  - `/qoder [status|quota|refresh|models|default-m4|region global|china]`
- **自动同步实时目录**：启动后自动同步完整 Qoder 模型目录并把 `MiniMax-M4` 置顶。

## 安装方式

### 1. 通过 GitHub 安装（CLI）

```sh
dsh plugin --profile desktop add github:yjj1147774015/dsh-qoder-m4
```

### 2. 通过 DSH 插件市场（自定义索引）

在 DSH 的 **插件 → 发现 → 索引源** 中添加：

```text
https://raw.githubusercontent.com/yjj1147774015/dsh-qoder-m4/main/market-index.json
```

搜索并安装 `dsh-qoder-m4`，安装后完全退出（`⌘Q`）并重启 DSH 即可生效。

## 配置文件示例

详见 [config.example.yml](./config.example.yml)，推荐的 `cordis.patch.yml` 配置如下：

```yaml
- id: provider-qoder
  config:
    region: global        # 国际版用 global，中国区用 china
    modelTransport: legacy
    showModelRates: true
    showContextSelect: true
  disabled: false
```

## 致谢与声明

- 基于 [mo-n/dsh-provider-qoder](https://github.com/mo-n/dsh-provider-qoder)（MIT）与 [pi-provider-qoder](https://github.com/simonsmh/pi-provider-qoder) 构建。
- 本项目为社区插件，与 Qoder、DeepSeek 官方无关；请遵守 Qoder 服务条款与订阅限制。
