# Dev — Implement Android — web-rmms-role-gate

> Status: **done** · writtenAt `2026-11-18T13:25:00.000Z` · task `task_766d7bb2`  
> skillVersion: `2026.11.15.2` · packKind: **shell** · changeScope: `edit_page`  
> slash: `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`

| | |
|--|--|
| Feature | `web-rmms-role-gate` |
| Repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| BFF | Mobile.Bff `GET auth/profile` enrich (same wire iOS) |
| Dest | assembleDebug · AVD Pixel_2 cite |

## Decisions

- Mirror iOS: parse enrich · `RoleGateStore` offline RO · TrangChu from BFF caps
- Me chips/flags RO · assign gated `qlHat` · Estimate TT41 due · LeaveConfirm · **cấm** SLA 24h
- Seed on-device N/A · BE seed cite

## Surfaces

| Zone | Files |
|------|-------|
| RG-01 | `MeScreen` · `UserProfile` · `AuthDto` |
| RG-03a | `TrangChu*` |
| RG-03c | `incidentlist` · `incidentdetail` · `estimate` |
| Cache | `RoleGateStore` · `FetchProfileUseCase` |

## Build

| Gate | Result |
|------|--------|
| `./gradlew :app:assembleDebug` | **PASS** |
| Mobile.Bff `dotnet build` | **PASS** |
| WebService.Api `dotnet build` | **PASS** |

## Debt

- E2E dual board queued QA · findings Pass/Fail peer cite
