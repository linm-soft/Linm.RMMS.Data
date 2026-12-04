# Dev — Implement iOS — luu-tru

> Status: **done** · 2026-11-19 · task `task_034ba7fb` · `/agent-dev-ios`

| | |
|--|--|
| Feature | `luu-tru` |
| Title | Dữ liệu lưu trữ (offline queue) |
| Role | `dev` · iOS |
| changeScope | new_page · peer reuse `PatrolOffline*` + `OfflineQueue*` |
| Screen | `#sc-luu-tru` · DES-MOB-PAT-OFFLINE |
| Route | `/luu-tru` · alias `/offline` |
| Step 4b | **N/A** · BFF proxy live · **cấm** invent GET queue · **cấm** ERP.* · **cấm** mfeStdUrl |

## Decisions

- Reuse peer store `linm.offline.queue.v1` + sync DoD (2xx-only clear · incident P2 body keep).
- Retarget accessibility id `sc-luu-tru` · guestGate + sync disable when guest.
- Entry: homeTile · meOffline · patrolQuick · BY-URL deep link.
- Toast only · **cấm** alert · **cấm** FilterBar/Export.

## Files touched

- `App/FeatureDeepLink.swift` — `HomeAction.luuTru` · `isLuuTru`
- `App/AppRouter.swift` — `openLuuTru` · onOpenURL · loginNext · TrangChu wire
- `Presentation/Features/PatrolOffline/*` — guestGate · `#sc-luu-tru`
- `Presentation/Features/TrangChu/TrangChuViewModel.swift` — `setOpenLuuTru`
- `Presentation/Shared/LinmCopy.swift` — guest + syncing keys

## APIs (reuse)

| Action | Path |
|--------|------|
| apply | POST `patrol/sessions/{sessionId}/check-ins` |
| incident P2 | POST `incident/incidents` |
| receipt | POST `integration/sync/offline-batch` |
| list | local store only |

## VERIFY

- `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` → **PASS**

## Debt

- none
