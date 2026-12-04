# Dev — Implement — ban-do (iOS)

| | |
|--|--|
| Feature | `ban-do` |
| Title | [Mobile] Bản đồ tài sản (`/ban-do`) |
| Role | `dev` · `/agent-dev-ios` · `/agent-dev-oms-map` · `/dev-ios-swiftui` · `/dev-ui-review` |
| status | **confirmed** |
| taskId | `task_1c2dd1a1` |
| packKind | **map** |
| changeScope | `new_page` (specs) · native = **reuse** peer `gis-map` · **cấm** fork `BanDo/` |
| route_confirm | **route_a** |
| updatedAt | `2026-11-18T16:48:24.000Z` |

## Shipped (DELTA · VN owner)

| Area | Path / note |
|------|-------------|
| Screen id | `#sc-ban-do` primary · peer `#sc-gis-map` compat (hidden) |
| Feature | **reuse** `Presentation/Features/GisMap/*` — View · VM · ClipMap · **cấm** fork |
| Deep link | `FeatureDeepLink` `/ban-do` → home + `showGisMap` · `AppRouter.onOpenURL` |
| Dual chrome | trailing **Lớp** · SearchField · legend **Hành lang** · basemap Tiêu chuẩn·Vệ tinh·Fit |
| APIs | reuse `GET gis/geojson/{all\|incidents\|tuyen-duong}` · tiles · clusters · `asset/road-assets/{id}` |
| Wire | hub / detail Ghim / incident CTA → cùng GisMap surface (prior peer) |

## OMS R1–R11 (summary)

| # | Result |
|---|--------|
| R1 live MapLibre clip | PASS |
| R2 basemap clip BFF · **0** OSM.org/Esri/Google | PASS |
| R4/R4b full fill | PASS |
| R7b corridor underlay | PASS (legend Hành lang iOS) |
| R7c map click popup-only | PASS (peer) |
| R11 fit VN clip | PASS |
| R-UX dual chrome PO | PASS |

## Verify

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPad Pro 13-inch (M5)' build
```

| Gate | Result |
|------|--------|
| xcodegen + iPhone 17 Pro Max | **PASS** |
| iPhone 17 Pro | **PASS** |
| iPad Pro 13-inch (M5) | **PASS** |
| Step 4b / invent ban-do API | **N/A** · **none** |
| e2e / start:std / mfeStdUrl | **skipped** (queued QA) |
| ERP.* | **none** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev-ios · agent-dev-oms-map |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T16:48:24.000Z |
| versionGate | rechecked |
| taskId | `task_1c2dd1a1` |

---
<!-- Version meta: skillId=agent-dev-ios skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=rechecked -->
