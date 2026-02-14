# 🔧 Tool Registry

> **Agent tool registry** — Define tools with JSON schema, invoke by name. OpenAI function-calling style. Built for 2035-style agent tool use.

[![Tools](https://img.shields.io/badge/AI-Tool%20Use-0B3D91?style=flat-square)](https://github.com)
[![Schema](https://img.shields.io/badge/Schema-JSON%20Schema-61DAFB?style=flat-square)](https://github.com)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Quick Start](#-quick-start)
- [API Reference](#-api-reference)
- [Extending](#-extending)

---

## 🌟 Overview

This project implements a **tool registry** for agents:

| Feature | Description |
|---------|-------------|
| **Tool Definition** | Name, description, parameters (JSON Schema) |
| **Invocation** | Call by name with arguments |
| **Built-in Tools** | search, calculate, fetch, format |
| **Extensible** | Register custom tools at runtime |

### Key Features

- **OpenAI-compatible** — Schema format matches function calling
- **Validation** — Args validated against schema before execution
- **Async** — Tools can be async
- **History** — Invocation log

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     TOOL REGISTRY API                            │
│  • POST /invoke — Call tool by name with args                    │
│  • GET /tools — List registered tools                           │
│  • POST /register — Add custom tool                             │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     REGISTRY                                     │
│  • Validate args against schema                                  │
│  • Execute handler                                               │
│  • Return result                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+

### Install & Run

```bash
cd 08-tool-registry
npm run install:all
npm run backend   # :4015
npm run frontend  # :4016
```

Open **http://localhost:4016**

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/tools/invoke` | Invoke tool (body: `{ name, arguments }`) |
| `GET` | `/api/tools` | List tools with schemas |
| `POST` | `/api/tools/register` | Register custom tool |
| `GET` | `/api/tools/history` | Invocation history |

---

## ⚙️ Extending

See `ARCHITECTURE.md` for custom tool format and LLM integration.

---

## 📜 License

MIT
