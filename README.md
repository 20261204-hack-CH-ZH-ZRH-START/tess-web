# tess-web — Tess Pharmacy Web Platform

`tess-web` is the Next.js 16 + React 19 Progressive Web Application for **Tess — The Trusted Vaccine Navigator**. It delivers sub-30-second Swiss pharmacy vaccination checks across all 26 cantons, BAG Impfplan 2026 schedule arithmetic, KLV Art. 12a (01.01.2027) basic-insurance evaluation, Booklet Reader & Booklet Relay (`B1`–`B5`), brand-neutral Patient Explainer handouts with scannable SVG QR codes, Generative UI AI Chat with live tool traces and `nvidia/Nemotron-3-Diarization` voice turns, Rule Workflow Canvas, and an interactive 12-slide Pitch Deck in 5 languages (`EN`, `ES`, `DE`, `FR`, `IT`).

## Prerequisites

- **Apple `container` CLI** (macOS 26 Tahoe+) or **Docker Engine / Docker Compose v2**
- **Bun `1.4.5`** and **Node.js `>=22`** (for host type-checking and linting)

## Configuration

Copy `.env.example` to `.env` before starting local containers:

```bash
cp .env.example .env
```

| Variable | Scope | Description |
|---|---|---|
| `PORT` / `WEB_PORT` | Runtime | HTTP listener port (`3000`) |
| `NEXT_PUBLIC_APP_URL` | Build-time | Public browser base URL |
| `NEXT_PUBLIC_API_BASE_URL` | Build-time | Public `tess-back` REST gateway URL |
| `NEXT_PUBLIC_WS_URL` | Build-time | Bidirectional WebSocket URL (`/v1/ws/realtime`) |
| `NEXT_PUBLIC_VIMEO_EMBED_URL` | Build-time | Pitch deck Vimeo player URL |
| `NEXT_PUBLIC_VIMEO_WATCH_URL` | Build-time | Pitch deck external Vimeo link |
| `TESS_BACK_INTERNAL_URL` | Runtime | Internal `tess-back` service endpoint |
| `TESS_AI_CORE_URL` | Runtime | Internal `tess-ai-core` service endpoint |
| `TESS_AI_COVENANT_URL` | Runtime | Internal `tess-ai-covenant` verifier endpoint |
| `TESS_DIARIZATION_URL` | Runtime | Internal `tess-ai-model-diarization` endpoint |
| `OPENAI_API_BASE_URL`, `AZURE_OPENAI_DEPLOYMENT` | Server runtime | Azure Foundry endpoint and private deployment used for booklet OCR and questions |
| `AZURE_OPENAI_API_KEY` | Runtime secret | Foundry credential supplied to the web container |
| `DIARIZATION_MODEL_ID` | Runtime | Speaker diarization model (`nvidia/Nemotron-3-Diarization`) |

## Build & Run

> `docker-compose.yml` is for **local development orchestration only**; production deploys standalone containers to Azure Container Apps.

### Option A — Apple `container` CLI (macOS Native Linux VM)

```bash
container build --tag tess-web:0.1.0-dev --file Dockerfile .
container run --rm --name tess-web \
  --publish 3000:3000 \
  --env-file .env \
  tess-web:0.1.0-dev
```

### Option B — Docker Compose (Local Development)

```bash
docker compose up --build -d
curl -fsS http://127.0.0.1:3000/api/healthz
```

## Development Workflow & Styling Standard

- **Styling approach**: Scoped **CSS Modules** (`*.module.css`) consuming `rem`-based CSS custom properties from `src/styles/globals.css` (`[data-theme="dark"]` default + `[data-theme="light"]` Swiss Porcelain parity).
- **Clean Architecture**: `src/config` -> `src/domain` -> `src/i18n` -> `src/application` -> `src/infrastructure` -> `src/components/ui` -> `src/components` -> `src/app`.
- **Lint & Type-Check**:

```bash
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/biome check
```
