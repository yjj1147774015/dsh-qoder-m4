<div align="center">

  <img src="./assets/icon-180.png" alt="dsh-qoder-m4" width="140" />

  <h1>dsh-qoder-m4</h1>

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![DSH Plugin](https://img.shields.io/badge/DSH-Plugin-6f42c1.svg)](https://github.com/yjj1147774015/dsh-qoder-m4)

English | [简体中文](./README_CN.md)

Interactive **Qoder subscription & MiniMax-M4 (`mmodel_latest`)** plugin for **DeepSeek Harness (DSH)**.

</div>

## Highlights

- **Composer M4 Quick Hub** (`conversation.input.left`):
  - One-click switch to **MiniMax-M4 (`mmodel_latest`, x0.16)** or set it as your default model for new sessions.
  - Instant **Reasoning Effort** pills (`low`, `medium`, `high`, `xhigh`, `max`).
  - Instant **Context Tier** pills (`200K`, `400K`, `1M`) synced with your active session.
  - Live **credits progress bar**, add-on quota badge, and searchable full Qoder model switcher.
  - Built-in **Global / China** region toggle, **Browser OAuth** (with copy-link & cancel), and **Direct `dt-` / PAT verifier**.
- **Direct `dt-` Device Token Support**: Uses Qoder CLI `dt-...` device tokens directly against COSY/OpenAPI without hitting `HTTP 400` on `/api/v1/jobToken/exchange`, while preserving standard PAT exchange and Browser OAuth.
- **Slash Commands**:
  - `/m4 [low|medium|high|xhigh|max] [200k|400k|1m] | default | help`
  - `/qoder [status|quota|refresh|models|default-m4|region global|china]`
- **Auto-Synced Live Catalog**: Fetches all 19 Qoder models with real multipliers, reasoning efforts, and context tiers on startup, pinning `MiniMax-M4` at the top.

## Installation

### 1. From GitHub (CLI)

```sh
dsh plugin --profile desktop add github:yjj1147774015/dsh-qoder-m4
```

### 2. Via DSH Plugin Market (Custom Index)

In DSH **Plugins → Discover → Index sources**, add:

```text
https://raw.githubusercontent.com/yjj1147774015/dsh-qoder-m4/main/market-index.json
```

Then click **Install** on `dsh-qoder-m4`, and restart DeepSeek Harness.

## Configuration

See [config.example.yml](./config.example.yml) for ready-to-paste `cordis.patch.yml` entries:

```yaml
- id: provider-qoder
  config:
    region: global        # or china
    modelTransport: legacy
    showModelRates: true
    showContextSelect: true
  disabled: false
```

> [!TIP]
> After installing or upgrading, completely quit (`⌘Q`) and reopen DeepSeek Harness so the web client loads the updated composer UI bundle.

## Credits & Disclaimer

- Built on [mo-n/dsh-provider-qoder](https://github.com/mo-n/dsh-provider-qoder) (MIT) and protocol references from [pi-provider-qoder](https://github.com/simonsmh/pi-provider-qoder).
- Community plugin; not affiliated with Qoder or DeepSeek. Use in accordance with Qoder's Terms of Service.
