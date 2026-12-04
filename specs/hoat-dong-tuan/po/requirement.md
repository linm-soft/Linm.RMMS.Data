# PO — Requirement — hoat-dong-tuan

| | |
|---|---|
| feature | `hoat-dong-tuan` |
| title | Hoạt động Tuần đường và Tuần kiểm đường bộ |
| lane | `mobile` · native dual (iOS + Android) |
| role | `po` · `/agent-po-mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native) · web live `PatrolActivityPage` · twin share |
| prior | data_analy **confirmed** · hash skip `sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4` |
| taskId | `task_7590680a` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` only) |
| demo | **N/A** |
| peerStdUrl / mfeStdUrl | **—** · **cấm** |
| status | **done** |
| at | `2026-11-20T10:05:00.000Z` |

**thisAction:** Native hub `/hoat-dong/tuan` · `#sc-hoat-dong-tuan` · zones `LAY-PAT` · `PH-HUB` · auth + title + **2** live tiles nav · **1 action = 1 feature** · **cấm** invent API / tile 3+ / typed CRUD / gộp list · **cấm** overwrite twin `cuc-tuan`.

## § changeScope

| | |
|---|---|
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no submit) |
| api | **—** (URL-MAP · BY-URL hub) |
| BFF | none trên slug · Step 4b **skip** |
| BE | N/A trên slug · DOMAIN-MAP RMMS · **cấm ERP.*** |
| twins | cite `cuc-tuan` (done · share `PatrolActivityPage`) · **không** overwrite |

## § Screens (Device AC · P1)

### SC-01 — Hub tuần (`#sc-hoat-dong-tuan`)

| Zone | Control | VN | controlHint | AC |
|------|---------|----|-------------|----|
| shell | pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text · LOOKUP `patrolTitle` · icon `tools` | Signed-in: title ≥16 visible |
| shell | navBack | Back | BackButton · `LinmTopBar` | Tap → pop `hoat-dong` (`/hoat-dong`) |
| PH-HUB | tileRoad | Tuần đường | HubTile / NavLink · `LinmHubTile` · pic `a` | Tap → push `hoat-dong-tuan-tuan-duong` (`/hoat-dong/tuan/tuan-duong`) |
| PH-HUB | tileRoadSub | Ghi nhận, quản lý kết quả tuần đường, xử lý hư hỏng, đảm bảo giao thông | Text · LOOKUP `patrolRoadSub` | Caption visible under tileRoad |
| PH-HUB | tileInspect | Tuần kiểm | HubTile / NavLink · `LinmHubTile` · pic `b` | Tap → push `hoat-dong-tuan-tuan-kiem` (`/hoat-dong/tuan/tuan-kiem`) |
| PH-HUB | tileInspectSub | Kiểm tra, đánh giá hiện trạng, chất lượng công tác quản lý, bảo trì đường bộ | Text · LOOKUP `patrolInspectSub` | Caption visible under tileInspect |

**Layout:** 1 surface hub · `tabs: none` · `filter/toolbar/export: none` · ShotList parity = **2** tiles · media decorative bg-patrol-a/b OK · **cấm** FAB / export / filter Kind B / tile thứ 3.

### Guest / offline

| Case | Expected |
|------|----------|
| Guest (no token) | Navigate login · `next=/hoat-dong/tuan` |
| Appear signed-in | Title + 2 tiles · **không** GET hub |
| Offline (sau auth) | Hub vẫn mở (static LOOKUP) |
| Sibling list chưa native | Tile vẫn route đúng slug · blocker thuộc feature con |

## § Action tree (1 action = 1 feature)

```
hoat-dong / deep-link
└── hoat-dong-tuan                    ← this feature · hub · LAY-PAT · auth
    ├── hoat-dong-tuan-tuan-duong    ← tileRoad · pending_confirm (STATUS draft · cấm auto start)
    ├── hoat-dong-tuan-tuan-kiem      ← tileInspect · pending_confirm (STATUS draft · cấm auto start)
    └── cuc-tuan                      ← twin cite done · không overwrite / re-enqueue
```

| CTA P1 | Target | Enqueue |
|--------|--------|---------|
| tileRoad | `hoat-dong-tuan-tuan-duong` | **pending_confirm** only · **cấm** auto start |
| tileInspect | `hoat-dong-tuan-tuan-kiem` | **pending_confirm** only · **cấm** auto start |
| twin route | `cuc-tuan` | cite done · **không** enqueue |
| navBack / title / captions | chrome | **không** enqueue (GAP-MOB-ACT-07) |
| guest → login | `dang-nhap` | auth reuse · **không** enqueue form |

## § Device AC (DoD)

| ID | Criterion | Pass |
|----|-----------|------|
| AC-HUB-01 | Màn mở = auth gate + title LOOKUP + đúng 2 live tiles | |
| AC-HUB-02 | tileRoad → `hoat-dong-tuan-tuan-duong` · tileInspect → `hoat-dong-tuan-tuan-kiem` | |
| AC-HUB-03 | Back → parent `hoat-dong` | |
| AC-HUB-04 | api none · không invent GET hub / summary · không bind GET patrol/* trên hub | |
| AC-HUB-05 | Dual iOS + Android cùng zones / copy VN · cite twin `cuc-tuan` không overwrite | |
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
- Typed CRUD trên hub · gộp field hubs `/tuan-duong` `/tuan-kiem` · bind GET patrol/* trên hub
- ERP.* · mfeStdUrl · yarn e2e / start:std / Step 4b ở role PO
- Auto-start sibling `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem`
- Overwrite twin `cuc-tuan` artifacts
- Re-scan demo / crawl CTX (hash skip · GAP-PO-DEMO-RESCAN-01)

## § Handoff Design

| Input | Path |
|-------|------|
| control-hint | `specs/_data-analy/hoat-dong-tuan-control-hint.md` |
| real-data §A+§B | `specs/_data-analy/hoat-dong-tuan-real-data.md` |
| action-tree | `specs/_data-analy/hoat-dong-tuan-action-tree.md` |
| this req | `specs/hoat-dong-tuan/po/requirement.md` |
| compact | `specs/hoat-dong-tuan/handoff/po-compact.md` |

Design: dual prototype iOS/Android · control-map khớp §B · reuse HubTile/ShotList media · zones `LAY-PAT`/`PH-HUB`/`#sc-hoat-dong-tuan` · **cấm** invent controls ngoài inventory · cite twin `cuc-tuan` layout parity.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T10:05:00.000Z` |
| contentHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| priorHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| versionGate | ok |
| taskId | `task_7590680a` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
