# Dev — Implement — ban-do (Android)

| | |
|--|--|
| Feature | `ban-do` |
| Title | [Mobile] Bản đồ tài sản (`/ban-do`) |
| Role | `dev` · `/agent-dev-android` · `/agent-dev-oms-map` · `/dev-android-compose` · `/dev-ui-review` |
| status | **confirmed** |
| taskId | `task_1c2dd1a1` |
| packKind | **map** |
| changeScope | `new_page` (specs) · native = **reuse** peer `gismap` · **cấm** fork BanDo |
| route_confirm | **route_a** |
| updatedAt | `2026-11-18T16:48:24.000Z` |

## Shipped (DELTA · VN owner)

| Area | Path / note |
|------|-------------|
| Screen id | `testTag("sc-ban-do")` · peer `sc-gis-map` wrapper |
| Feature | **reuse** `presentation/feature/gismap/*` — Screen · VM · ClipMap |
| Nav | VN route `ban-do` / `ban-do/{assetId}` · peer alias `gis-map*` giữ |
| Deep link | `FeatureDeepLink` `AppDeepLinkTarget.BanDo` · MainActivity → MainTab → push map |
| Dual chrome | trailing **Danh sách** · **không** search · **không** corridor legend chip P1 |
| APIs | reuse Gis geojson ×3 · tiles · focus GetById · **cấm** invent ban-do |

## OMS R1–R11 (summary)

| # | Result |
|---|--------|
| R1 live MapLibre clip | PASS |
| R2 basemap clip BFF | PASS |
| R4 full fill | PASS |
| R7b corridor underlay (no chip) | PASS |
| R11 fit VN clip | PASS |
| Dual PO Android | PASS |

## Verify

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff && dotnet build Linm.RMMS.Mobile.Bff.slnx
```

| Gate | Result |
|------|--------|
| assembleDebug | **PASS** |
| BFF `dotnet build` | **PASS** (0 warn/err · no BFF Write) |
| Step 4b | **N/A** |
| e2e / start:std / mfeStdUrl | **skipped** (queued QA) |
| ERP.* | **none** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev-android · agent-dev-oms-map |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T16:48:24.000Z |
| versionGate | rechecked |
| taskId | `task_1c2dd1a1` |

---
<!-- Version meta: skillId=agent-dev-android skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=rechecked -->
