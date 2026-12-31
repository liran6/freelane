# FreeLane (`com.freelane.app`)

**FreeLane** is a zero-cost, privacy-first, real-time driving assistant for Israel that informs drivers whether they are currently permitted to drive in a Public Transit Lane (Natatz / נת"צ) or High-Occupancy Vehicle (HOV 2+/3+) lane.

## Core Architecture Principles

- **Zero-Cost & Local-First:** All GPS matching and schedule evaluation run 100% on-device with zero paid APIs or backend compute servers.
- **Privacy by Design:** Zero background location storage or telemetry transmission. Crowdsourced road reports are explicit, one-tap, anonymous, and written via `INSERT`-only Supabase RLS.
- **Fail-Safe Golden Rule (No False Greens):** FreeLane never displays Green unless schedule certainty exists. Missing or unparseable schedule hours always trigger a Yellow warning.
- **Real-Time Performance (< 5ms/tick):** RBush R-Tree spatial index (300m bounding box) + zero-allocation pure TypeScript math (no `Turf.js` inside the hot GPS loop) + 35° bearing filter + 2–3 tick hysteresis.
- **Israeli Calendar Precision:** Hardcoded `Asia/Jerusalem` timezone with daily cached `hebcal` day-type calculation (`holiday_eve` = Friday rules, `holiday` = Saturday rules).

## Mission Control & Local Kanban Dashboard

Start the zero-dependency bilingual (`עברית` / `English`, full `RTL <-> LTR`) Mission Control Dashboard locally:

```bash
node dashboard/server.js
```

Or via npm:

```bash
npm run dashboard
```

Then open `http://127.0.0.1:4173` in your browser. The dashboard reads live state from `.project/board.json`.

## Repository Layout

```text
.project/
  board.json                # Single Source of Truth (Sprints 0-3, Agents, Gates)
dashboard/
  index.html                # Bilingual dark-mode Kanban & Mission Control UI
  server.js                 # Zero-dependency local HTTP server
docs/
  SECURITY_CHECKLIST.md     # Privacy-by-Design & Security Gate baseline
src/
  types/                    # Core TypeScript domain types
  engine/                   # [Sprint 1] RBush spatial index, pure math, rules & hebcal
  data/                     # [Sprint 1] Minified GeoJSON, overrides.json & OTA loader
  i18n/                     # [Sprint 1] 4-language (he, en, ru, ar) UI & TTS catalogs
  ui/                       # [Sprint 1] 4-state UI, Night Mode, Clickwrap & Simulator
  services/                 # [Sprint 2] TTS anti-spam & Supabase one-tap reporting
modules/                    # [Sprints 2-3] Native Kotlin Foreground, Overlay & Android Auto
__tests__/                  # Jest unit & smoke tests
```

## Sprint Roadmap

- **Sprint 0:** Git/GitHub setup, `.project/board.json`, bilingual Mission Control Dashboard, Expo Prebuild (CNG) TypeScript skeleton.
- **Sprint 1:** OSM Overpass pipeline + `<300KB` minifier + OTA, `<5ms` RBush/pure-math engine, `hebcal` rules & Fail-Safe logic, 4-language UI, Night Mode, Clickwrap, Dev Simulator & Jest test suite.
- **Sprint 2:** Kotlin Foreground Service, Floating Overlay Pill over Waze, Onboarding Wizard, 4-language TTS, Supabase `INSERT`-only reporting & GitHub Actions Report Manager.
- **Sprint 3:** Android Auto `CarAppService` (Coolwalk split-screen) + Headless JS bridge for locked screens & final UAT/Security hardening.
