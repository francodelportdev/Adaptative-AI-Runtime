# Adaptive AI Runtime — Project Conventions

Open-source desktop app that runs AI models locally and adapts them to the user's hardware.
Stack: Tauri 2 (Rust), React + TypeScript, Tailwind CSS v4, i18next. Package manager: `bun`.

## Language
- All code, identifiers, commit messages and docs in English.

## Comments
- Single-line only, short, and only where the code is not self-explanatory.
- No doc blocks on obvious code. No commented-out code.

## TypeScript / React
- Strict mode. Never use `any`.
- Functional components with hooks only.
- Never hardcode user-facing text: every string goes through i18n (`src/i18n/locales/*.json`).
  Add keys to `en.json` first (it defines the key types), then to `es.json`.
- Call Rust commands through the typed wrapper in `src/lib/tauri.ts`, never `invoke` directly.

## Frontend structure
- `src/components/` reusable UI
- `src/features/<feature>/` feature-specific code
- `src/i18n/` i18n setup and locales
- `src/lib/` helpers and the Tauri `invoke` wrapper
- `src/pages/` top-level pages

## Rust
- Idiomatic Rust. Return `Result` for fallible operations.
- No `unwrap()` / `expect()` outside tests, except for the Tauri app bootstrap in `run()`.

## Git
- `main`: stable releases. `develop`: integration.
- Branch `feature/*`, `fix/*`, `chore/*` from `develop`.
- Conventional Commits: `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`. Small, logical commits.

## Verify before finishing
- `bun run build` passes.
- `cargo check` in `src-tauri` passes with no new warnings.
