# Dev — Implement Android — luu-tru

> Status: **done** · 2026-11-19 · task `task_034ba7fb` · `/agent-dev-android`

| | |
|--|--|
| Feature | `luu-tru` |
| Title | Dữ liệu lưu trữ (offline queue) |
| Role | `dev` · Android |
| changeScope | new_page · peer reuse `patroloffline` + `OfflineQueue*` |
| Screen | `#sc-luu-tru` · testTag `sc-luu-tru` |
| Route | `luu-tru` · alias `patrol-offline` · BY-URL `/luu-tru`·`/offline` |
| Step 4b | **N/A** · BFF proxy live · **cấm** invent GET · **cấm** ERP.* · **cấm** mfeStdUrl |

## Decisions

- Reuse peer store `linm.offline.queue.v2` (migrate v1) + sync DoD peer.
- `AppDeepLinkTarget.LuuTru` · HomeStack pending · TrangChu tile navigates.
- guestGate + sync disable · toast only.

## Files touched

- `presentation/navigation/FeatureDeepLink.kt` — `LuuTru`
- `app/MainActivity.kt` · `AppNavHost.kt` · `MainTabScreen.kt` — deep link + routes
- `presentation/feature/patroloffline/*` — guestGate · `#sc-luu-tru`
- `presentation/feature/trangchu/*` — `onOpenLuuTru`
- `presentation/copy/LinmCopy.kt` — guest + syncing

## APIs (reuse)

| Action | Path |
|--------|------|
| apply | POST `patrol/sessions/{sessionId}/check-ins` |
| incident P2 | POST `incident/incidents` |
| receipt | POST `integration/sync/offline-batch` |
| list | local store only |

## VERIFY

- `./gradlew assembleDebug` → **PASS**
- BFF `dotnet build` → **PASS** (proxy only · no BFF code change)

## Debt

- none
