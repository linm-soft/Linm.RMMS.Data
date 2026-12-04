# Dev — Implement iOS — web-rmms-role-gate

> Status: **done** · writtenAt `2026-11-18T13:25:00.000Z` · task `task_766d7bb2`  
> skillVersion: `2026.11.15.2` · packKind: **shell** · changeScope: `edit_page`  
> slash: `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`

| | |
|--|--|
| Feature | `web-rmms-role-gate` |
| Repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| BFF | Mobile.Bff `GET auth/profile` enrich |
| Dest | **iPhone 17 Pro Max** (OS 26.2) · family `1` |

## Decisions

- Bind BFF `jobTitleCode` / `packageCode` / `roleCaps` · **cấm** invent RoleGateController / mock caps
- TrangChu tiles từ `RoleCaps` (không ViewRole local matrix)
- CTA Giao việc iff `roleCaps.qlHat` · Incident list/detail + Estimate
- Estimate `dueAt` TT41 editable · **cấm** SLA 24h default · LeaveConfirmModal dirty
- Offline = `RoleGateStore` last profile RO
- Seed packageHint on-device = N/A (admin web) · BE seed cite Step 4b prior

## Surfaces

| Zone | Files |
|------|-------|
| RG-01 | `MeView` chips/flags · `UserProfile` + `AuthDto` |
| RG-03a | `TrangChu*` roleCaps bind |
| RG-03c | `IncidentList` · `IncidentDetail` · `Estimate*` |
| Cache | `RoleGateStore` · `FetchProfileUseCase` |

## Build

| Gate | Result |
|------|--------|
| `xcodegen generate` | **PASS** |
| `xcodebuild` iPhone 17 Pro Max | **PASS** |
| Mobile.Bff `dotnet build` | **PASS** |
| WebService.Api `dotnet build` | **PASS** |

## Debt

- E2E AC-RG-* queued `/agent-qa*` · **cấm** e2e Dev
- Findings Pass/Fail native surface = peer cite (tile gate `tuanKiem`) · no invent finding form
