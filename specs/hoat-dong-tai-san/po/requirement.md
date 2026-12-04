# PO — Requirement — hoat-dong-tai-san

| | |
|---|---|
| feature | `hoat-dong-tai-san` |
| title | Quản lý tài sản kết cấu hạ tầng |
| role | `po` · `/agent-po-mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native) · web page live |
| lane | `mobile` · dual iOS + Android |
| status | **done** |
| taskId | `task_66ceb13d` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` only) |
| prior | data_analy **confirmed** · contentHash `sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec` |
| demo | **N/A** · SSOT web `AssetHubPage.tsx` zones `LAY-ASSET` · `PH-HUB` |
| at | `2026-11-20T08:09:05.000Z` |

**Cấm:** invent hub API · invent `to` 6 tile placeholder · ERP.* · Domains/Master · mfeStdUrl · typed CRUD · FilterBar/export · overwrite `cuc-tai-san` · gộp `/tai-san` AssetHub · gộp tra-cuu body · Step 4b/MIG · e2e/start:std ở role này · re-scan demo.

## 1. Goal / DoD

Màn native `/hoat-dong/tai-san` mở sau auth = LOOKUP title + 6 HubTile placeholder (no nav) + HubCTA «Tra cứu, thống kê tài sản» → sibling `hoat-dong-tai-san-tra-cuu` · **api none** · dual Design proto + Device AC PASS · **1 action = 1 feature**.

## 2. changeScope

| Field | Value |
|-------|-------|
| changeScope | `new_page` |
| formPattern | N/A (hub · no form) |
| BFF / API | **none** · URL-MAP `/hoat-dong/tai-san` api `—` |
| Offline | yes (sau auth · static LOOKUP) |
| JWT | required · guest → `dang-nhap` `next=` path+search |
| Peer | `cuc-tai-san` **done** · cite chrome only · **không** overwrite |
| Sibling | `hoat-dong-tai-san-tra-cuu` = **pending_confirm** · **cấm** auto start |
| Root HUB | **không** row trên `hoat-dong` · GAP-LAY-HUB-7 |

## 3. Screens / zones

| Screen | Zone ids | Surface |
|--------|----------|---------|
| `#sc-hoat-dong-tai-san` | `LAY-ASSET` · `PH-HUB` | Hub RO · packKind hub |
| tabs | none | Shell tab host only · **cấm** enqueue |
| filter / toolbar / export | none | **cấm** invent Kind B |

### Inventory (bind · khớp control-hint + real-data §B)

| id | VN | controlHint | Kit | Source | Behavior |
|----|-----|-------------|-----|--------|----------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | `LinmTopBar` | LOOKUP `assetTitle` | shell title |
| navBack | (chrome) | BackButton | `LinmTopBar` | — | → `hoat-dong` |
| tileRoad | Tuyến đường | HubTile display | `LinmHubTile` | LOOKUP `assetRoad` | placeholder · **no nav** |
| tileBridge | Cầu | HubTile display | `LinmHubTile` | LOOKUP `assetBridge` | placeholder |
| tileTunnel | Hầm | HubTile display | `LinmHubTile` | LOOKUP `assetTunnel` | placeholder |
| tileCulvert | Cống | HubTile display | `LinmHubTile` | LOOKUP `assetCulvert` | placeholder |
| tileAtgt | Hệ thống ATGT | HubTile display | `LinmHubTile` | LOOKUP `assetAtgt` + `assetAtgtSub` | placeholder |
| tileOther | Tài sản khác | HubTile display | `LinmHubTile` | LOOKUP `assetOther` + `assetOtherSub` | placeholder |
| tilePending | Chưa có màn hình. | Text caption | — | LOOKUP `placeholder` | mọi tile thiếu `to` |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA / NavLink | primary row | LOOKUP `assetSearch` | → `hoat-dong-tai-san-tra-cuu` |
| focusScroll | `?focus=` | Scroll | chrome | URLSearchParams | scrollIntoView · không route mới |
| guestGate | (auth) | Navigate | `dang-nhap` | JWT | guest · **không** render hub |

**Tile order (HARD):** road → bridge → tunnel → culvert → atgt → other.

## 4. Action tree (1 action = 1 feature)

```
deep-link / back → hoat-dong (chrome · không row root)
└── hoat-dong-tai-san                    ← this feature · hub · owner
    ├── 6 placeholder tiles              ← same-slug display · cấm enqueue
    ├── ?focus= scroll                   ← chrome · cấm enqueue
    ├── hoat-dong-tai-san-tra-cuu        ← btnSearch · pending_confirm
    ├── cuc-tai-san                      ← peer cite done · không enqueue
    └── dang-nhap                        ← auth reuse · không enqueue
```

| feature | action | enqueue |
|---------|--------|---------|
| `hoat-dong-tai-san` | Asset hub twin | **this turn** |
| `hoat-dong-tai-san-tra-cuu` | Search CTA | **pending_confirm** · cấm auto start |
| `hoat-dong-tai-san-tra-cuu-detail` | Detail sheet | **không** từ hub |
| Invent tile product screens | — | **cấm** |
| `/tai-san` AssetHub siblings | — | **cấm** gộp |

## 5. Device AC (iOS · Android · dual)

| # | AC | Pass |
|---|-----|------|
| AC-AUTH-01 | Guest mở deep-link → Navigate `dang-nhap` `next=` path+search · **không** partial hub | dual |
| AC-OPEN-01 | Signed-in Appear → title LOOKUP + 6 tiles placeholder + search CTA · **không** GET | dual |
| AC-TILE-01 | Tap bất kỳ HubTile → no-op display · caption «Chưa có màn hình.» | dual |
| AC-TILE-02 | Order tiles = road→…→other · ATGT/khác có sub LOOKUP | dual |
| AC-CTA-01 | Tap btnSearch → push slug `hoat-dong-tai-san-tra-cuu` (dù sibling chưa native) | dual |
| AC-FOCUS-01 | `?focus=` khớp key → scroll tile · unknown → no scroll · hub đủ | dual |
| AC-BACK-01 | Back → `hoat-dong` | dual |
| AC-OFF-01 | Offline sau auth → hub vẫn mở (static) | dual |
| AC-OUT-01 | Không FilterBar / export / FAB invent / badge count fake / ERP.* / mfeStdUrl | dual |
| AC-PEER-01 | Không overwrite artifact / route `cuc-tai-san` | pack |
| AC-HUB7-01 | Không thêm row trên `hoat-dong` root | pack |

## 6. Tech factors (PO → Design/SA)

| Factor | Value |
|--------|-------|
| GPS / Camera / Map / Biometric / Push | no |
| Offline | **yes** (static sau auth) |
| JWT | **required** |
| BFF Step 4b | **N/A** · api none |
| Form dirty leave | N/A |

## 7. OUT / cấm

- Invent `GET …/hoat-dong/tai-san` / hub-summary / tile counts  
- Invent `to` / product screens cho 6 tile  
- Bind GET road-assets trên hub (thuộc sibling list)  
- Gộp list/detail · gộp `/tai-san` WebRmmsAssetHub · overwrite `cuc-tai-san`  
- Row trên `hoat-dong` root (GAP-LAY-HUB-7)  
- Excel / FilterBar / export / watermark «bản Gói N»  
- ERP.* · mfeStdUrl · Domains/Master  
- Re-scan demo / crawl CTX (hash skip · GAP-PO-DEMO-RESCAN-01)

## 8. Handoff → Design

| Deliverable | Path / note |
|-------------|-------------|
| design.md · ux-analy.md | control-map khớp §3 inventory · dual |
| prototype ios/android | zones `LAY-ASSET` · `PH-HUB` · reviewUrl |
| Reuse | ActivityIcon kit · TopBar · HubTile · peer chrome `cuc-tai-san` |
| DoD visual | title + 6 placeholder + search CTA · auth gate wireframe |
| autoApprove | ON → Design tự confirm gate |

## 9. Links

| Artifact | Path |
|----------|------|
| control-hint | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-control-hint.md` |
| real-data | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-real-data.md` |
| action-tree | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-tai-san-action-tree.md` |
| data_analy compact | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/handoff/data_analy-compact.md` |
| po compact | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/handoff/po-compact.md` |
| STATUS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md` |
| ctx | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong-tai-san.md` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T08:09:05.000Z` |
| versionGate | ok |
| taskId | `task_66ceb13d` |
| status | done |
| contentHash | sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
