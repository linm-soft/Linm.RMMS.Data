# PO — Requirement — cuc-tuan

| | |
|---|---|
| feature | `cuc-tuan` |
| title | Hoạt động Tuần đường và Tuần kiểm đường bộ |
| lane | `mobile` · native dual (iOS + Android) |
| role | `po` · `/agent-po-mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native) · web live `PatrolActivityPage` |
| prior | data_analy **confirmed** · hash skip `sha256:9bf5f868…da414fa` |
| taskId | `task_087b1ef3` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` only) |
| demo | **N/A** |
| peerStdUrl / mfeStdUrl | **—** · **cấm** |
| status | **done** |
| at | `2026-11-19T03:13:16.000Z` |

**thisAction:** Native hub `/cuc/tuan` · `#sc-cuc-tuan` · zones `LAY-PAT` · `PH-HUB` · auth + title + **2** live tiles nav · **1 action = 1 feature** · **cấm** invent API / tile 3+ / typed CRUD / gộp list.

## § changeScope

| | |
|---|---|
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no submit) |
| api | **—** (URL-MAP · BY-URL hub) |
| BFF | none trên slug |
| BE | N/A trên slug · DOMAIN-MAP RMMS · **cấm ERP.*** |
| twins | `/hoat-dong/tuan` → `hoat-dong-tuan` **pending_confirm** (cấm auto start) |

## § Screens (Device AC · P1)

### SC-01 — Hub tuần (`#sc-cuc-tuan`)

| Zone | Control | VN | controlHint | AC |
|------|---------|----|-------------|----|
| shell | pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text · LOOKUP `patrolTitle` | Signed-in: title ≥16 visible |
| shell | navBack | Back | BackButton · `LinmTopBar` | Tap → pop `cuc-dbvn` (path `/cuc/…`) · twin → `/hoat-dong` |
| PH-HUB | tileRoad | Tuần đường | HubTile / NavLink · `LinmHubTile` | Tap → push `cuc-tuan-tuan-duong` |
| PH-HUB | tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text · LOOKUP `patrolRoadSub` | Caption visible under tileRoad |
| PH-HUB | tileInspect | Tuần kiểm | HubTile / NavLink · `LinmHubTile` | Tap → push `cuc-tuan-tuan-kiem` |
| PH-HUB | tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text · LOOKUP `patrolInspectSub` | Caption visible under tileInspect |

**Layout:** 1 surface hub · `tabs: none` · ShotList parity = **2** tiles · media decorative bg-patrol-a/b OK · **cấm** FAB / export / filter Kind B / tile thứ 3.

### Guest / offline

| Case | Expected |
|------|----------|
| Guest (no token) | Navigate login · `next=` current `/cuc/tuan…` (twin path-aware) |
| Appear signed-in | Title + 2 tiles · **không** GET hub |
| Offline (sau auth) | Hub vẫn mở (static LOOKUP) |
| Sibling list chưa native | Tile vẫn route đúng slug · blocker thuộc feature con |

## § Action tree (1 action = 1 feature)

```
cuc-dbvn / deep-link
└── cuc-tuan                         ← this feature · hub · LAY-PAT · auth
    ├── cuc-tuan-tuan-duong          ← tileRoad · **done** (cite · không re-enqueue)
    ├── cuc-tuan-tuan-kiem            ← tileInspect · **done** (cite · không re-enqueue)
    └── hoat-dong-tuan               ← twin · **pending_confirm** · cấm auto start
```

| CTA P1 | Target | Enqueue |
|--------|--------|---------|
| tileRoad | `cuc-tuan-tuan-duong` | **không** (done) |
| tileInspect | `cuc-tuan-tuan-kiem` | **không** (done) |
| twin route | `hoat-dong-tuan` | pending_confirm only |
| navBack / title / captions | chrome | **không** enqueue (GAP-MOB-ACT-07) |

## § Device AC (DoD)

| ID | Criterion | Pass |
|----|-----------|------|
| AC-HUB-01 | Màn mở = auth gate + title LOOKUP + đúng 2 live tiles | |
| AC-HUB-02 | tileRoad → `cuc-tuan-tuan-duong` · tileInspect → `cuc-tuan-tuan-kiem` | |
| AC-HUB-03 | Back → parent `cuc-dbvn` / twin `/hoat-dong` | |
| AC-HUB-04 | api none · không invent GET hub / summary | |
| AC-HUB-05 | Dual iOS + Android cùng zones / copy VN | |
| AC-HUB-06 | Offline sau auth vẫn mở hub static | |
| AC-HUB-07 | **Cấm** mfeStdUrl · ERP.* · tile 3+ · typed CRUD · gộp list/detail vào slug | |

## § Tech factors (P1)

| Factor | P1 |
|--------|----|
| GPS / camera / map / biometric / push | no |
| offline | **yes** (sau auth · static) |
| token | **required** |

## § Out of scope (OUT)

- Invent hub API / tile thứ 3+ / FAB / export / filter
- Typed CRUD trên hub · gộp field hubs `/tuan-duong` `/tuan-kiem`
- ERP.* · mfeStdUrl · yarn e2e / start:std ở role PO
- Auto-start twin `hoat-dong-tuan`
- Re-scan demo / crawl CTX (hash skip · GAP-PO-DEMO-RESCAN-01)

## § Handoff Design

| Input | Path |
|-------|------|
| control-hint | `specs/_data-analy/cuc-tuan-control-hint.md` |
| real-data §A+§B | `specs/_data-analy/cuc-tuan-real-data.md` |
| action-tree | `specs/_data-analy/cuc-tuan-action-tree.md` |
| this req | `specs/cuc-tuan/po/requirement.md` |
| compact | `specs/cuc-tuan/handoff/po-compact.md` |

Design: dual prototype iOS/Android · control-map khớp §B · reuse HubTile/ShotList media · zones `LAY-PAT`/`PH-HUB`/`#sc-cuc-tuan` · **cấm** invent controls ngoài inventory.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:13:16.000Z |
| analyContentHash | sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa |
| versionGate | ok |
| taskId | `task_087b1ef3` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
