# PO — Requirement — cuc-van-hanh

| | |
|---|---|
| feature | `cuc-van-hanh` |
| title | [Mobile] Vận hành (theo khu) |
| role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native) · web `CucOpsPage` live · **cấm** typed CRUD |
| lane | mobile · iOS + Android |
| demo | **N/A** (hash skip · **cấm** re-scan) |
| status | **confirmed** |
| taskId | `task_dce2bca9` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` — **không** chạy e2e ở role này) |
| prior | data_analy **confirmed** · hash skip · contentHash `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` |
| at | `2026-11-19T09:17:30.000Z` |

**Cấm:** invent API ngoài `cuc/zones/{code}/dashboard` · typed CRUD · ERP.* · mfeStdUrl · WebView · hardcode counts khi BFF OK · gộp list body sibling (`giam-sat` / `cuc-phien` / `van-de` / `cong-viec`) · toolbar/export · re-scan demo · auto-start sibling `pending_confirm`.

## 1. Goal / DoD

**Goal:** Native dual (iOS + Android) ship hub `/cuc/:khuKey/van-hanh` parity web `CucOpsPage` — GET dashboard thật → 7 KPI tiles + filter kỳ · tap card → sibling list với query · dual empty/error/retry.

**DoD (PASS khi):**
1. Signed-in: mở `/cuc/{khu}/van-hanh` = NavTitle (`detail.name` / «Vận hành») + filter meta + 7 counts từ `GET cuc/zones/{code}/dashboard?from&to` (default from=to=`ictToday()` ICT).
2. Filter sheet: Từ/Đến · Hôm nay · Áp dụng → set from/to · close · re-GET · meta `dd/MM – dd/MM`.
3. Lead 3: Tuần đường / Tuần kiểm / Sự cố bind `patrolCount` / `inspectCount` / `incidentCount` · `toLocaleString('vi-VN')` · tap → push sibling với `group|zone` + from/to.
4. Work ×4: Tạo mới / Đang TH / HT / Trễ hạn bind `work*Count` · section «Công việc» ẩn khi work empty · tap → `cong-viec` + `status|overdue`.
5. No token → blank · **không** GET · **không** mock counts.
6. Catch/network → «Không tải được số liệu.» + «Thử lại» → re-GET · **cấm** fake 200.
7. Back → pop `cuc-khu` · zones `#sc-cuc-van-hanh` · `data-testid=cuc-ops` · dual iOS≡Android.
8. **OUT** PASS: không invent API/CRUD/ERP/mfeStdUrl/map/toolbar/export · không bind sibling list GET trên owner.

## 2. changeScope & pack

| Field | Value |
|-------|-------|
| changeScope | `new_page` |
| packKind | `hub` |
| formPattern | N/A (hub KPI + date filter · no submit) |
| mfe / be | web `/cuc/:khuKey/van-hanh` · BFF/BE `GET cuc/zones/{code}/dashboard?from&to` · MobileApiProxy → CucBoardController · **cấm ERP.*** |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| zones | `#sc-cuc-van-hanh` · `data-testid=cuc-ops` |
| thisAction | **Hub ops KPI + filter kỳ only** · 7 cards enqueue sibling `pending_confirm` · **cấm** gộp list body |
| entry | `cuc-khu` OpsCriterion → `cucPaths.ops(zone)` |

## 3. Screens (1 surface)

| Screen | Route / id | Zones | Notes |
|--------|------------|-------|-------|
| Ops hub | `/cuc/:khuKey/van-hanh` · `#sc-cuc-van-hanh` | hub KPI | `tabs: none` · entry `cuc-khu` OpsCriterion |

### Inventory (copy analy · controlHint)

| id | label | controlHint | Required | Source |
|----|-------|-------------|----------|--------|
| navBack | (chrome) | BackButton | * | pop `cuc-khu` |
| title | (detail.name) | NavTitle | * | GET `name` · fallback LOOKUP `infra.ops` / «Vận hành» |
| filterBtn | Lọc thời gian | FilterRow | * | LOOKUP `dash.filter` · meta from/to |
| filterSheet | Bộ lọc | BottomSheet | * | LOOKUP `dash.filterTitle` |
| draftFrom | Từ ngày | DateField | * | ISO `YYYY-MM-DD` |
| draftTo | Đến ngày | DateField | * | ISO `YYYY-MM-DD` |
| btnToday | Hôm nay | SecondaryButton | * | `ictToday()` ICT |
| btnApply | Áp dụng | PrimaryButton | * | set from/to · close · re-GET |
| cardPatrol | Tuần đường | HubTile | * | GET `patrolCount` · `#245a86` · → `giam-sat` |
| cardInspect | Tuần kiểm | HubTile | * | GET `inspectCount` · `#3a6b93` · → `cuc-phien` |
| cardIncident | Sự cố | HubTile | * | GET `incidentCount` · `#d5765d` · → `van-de` |
| secWork | Công việc | SectionLabel | * | LOOKUP `dash.work` · ẩn khi work empty |
| cardWorkNew | Tạo mới | HubTile | * | `workNewCount` · status=new · `#4b8962` |
| cardWorkProg | Đang thực hiện | HubTile | * | `workInProgressCount` · status=in_progress · `#d19d4d` |
| cardWorkDone | Hoàn thành | HubTile | * | `workDoneCount` · status=done · `#3b958b` |
| cardWorkOver | Trễ hạn | HubTile | * | `workOverdueCount` · overdue=1 · `#b3261e` |
| glyph | (circle) | Icon | * | web Glyph circle · **cấm** invent icon set |
| skel | (loading) | Skeleton | * | skelBar ×4 · aria-busy |
| errLoad | Không tải được số liệu. | Text | * | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | * | Secondary · re-GET · LOOKUP `retry` |

**Filter / toolbar / export:** filter kỳ only · **cấm** invent toolbar/export.

**Entry (parent — không control riêng):** `khuOpsTile` OpsCriterion trên `cuc-khu` · `onOpenOps` → `cucPaths.ops(zone)`.

## 4. Action tree (1 action = 1 feature)

```
cuc-khu                              ← parent khu hub
└── cuc-van-hanh                     ← kind=hub · owner · this feature · auth · GET dashboard
    ├── giam-sat                     ← cardPatrol · enqueue pending_confirm
    ├── cuc-phien                    ← cardInspect · enqueue pending_confirm
    ├── van-de                       ← cardIncident · enqueue pending_confirm
    └── cong-viec                    ← work×4 status · enqueue pending_confirm (1 feature · query khác)
```

| feature | action | enqueue |
|---------|--------|---------|
| `cuc-van-hanh` | Ops hub KPI + filter | **this turn** PO |
| `giam-sat` | Tuần đường list | **pending_confirm** · cấm auto start |
| `cuc-phien` | Tuần kiểm list | **pending_confirm** · cấm auto start |
| `van-de` | Sự cố list | **pending_confirm** · cấm auto start |
| `cong-viec` | Công việc ×4 qs | **pending_confirm** · cấm auto start |
| filter / skeleton / error / retry / back / title | same-slug chrome | **không** enqueue (GAP-MOB-ACT-07) |
| `cuc-ha-tang` | infra peer | **không** trên ops hub |

## 5. real-data bind (§A+§B)

| uiField | catalogKind | GET / write | note |
|---------|-------------|-------------|------|
| title | LOOKUP `infra.ops` | GET `name` | NavTitle |
| filterBtn / draft* / btnToday / btnApply | LOOKUP `dash.*` | local → qs GET | from/to |
| cardPatrol | LOOKUP `dash.patrol` | GET `patrolCount` | → giam-sat `group&from&to` |
| cardInspect | LOOKUP `dash.inspect` | GET `inspectCount` | → cuc-phien `zone&from&to` |
| cardIncident | LOOKUP `dash.incident` | GET `incidentCount` | → van-de `group&from&to` |
| secWork | LOOKUP `dash.work` | local | ẩn nếu work empty |
| cardWorkNew/Prog/Done/Over | LOOKUP dash.* | GET `work*Count` | → cong-viec + status\|overdue |
| errLoad / btnRetry | LOOKUP | re-GET | catch only |
| navBack | — | local | pop parent |

DTO `CucZoneDashboardDto`: `name` · `groupKey` · `from`/`to` · `*Count` ×7.

Card href (nav only · **không** GET sibling trên owner):

| card | sibling | query |
|------|---------|-------|
| patrol | `giam-sat` | `group` `from` `to` |
| inspect | `cuc-phien` | `zone`=`groupKey` `from` `to` |
| incident | `van-de` | `group` `from` `to` |
| workNew | `cong-viec` | + `status=new` |
| workInProgress | `cong-viec` | + `status=in_progress` |
| workDone | `cong-viec` | + `status=done` |
| workOverdue | `cong-viec` | + `overdue=1` |

map: **none** · progress: **none** · **cấm** mock/demoItems/hardcode counts khi BFF OK · **cấm** bind sibling list GET trên slug này.

## 6. Tech factors (Device)

| Factor | P1 | AC |
|--------|----|----|
| token | Keychain / Encrypted | No token → empty · **không** GET |
| offline | yes | fail → error band + Retry · hub chrome vẫn mở · **cấm** fake 200 |
| Map / GPS / camera / biometric / push | n/a | **cấm** MapLibre trên slug |

## 7. Device AC (iOS · Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-CVH-01 | Signed-in · zone hợp lệ | Appear hub | Title + filter meta + 7 counts từ GET thật (default today) |
| AC-CVH-02 | On hub | Tap filter → set range → Áp dụng | Sheet close · re-GET · meta `dd/MM – dd/MM` |
| AC-CVH-03 | Filter sheet open | Tap Hôm nay | draft from=to=`ictToday()` |
| AC-CVH-04 | Dashboard loaded | Tap cardPatrol | Push `giam-sat?group&from&to` |
| AC-CVH-05 | Dashboard loaded | Tap cardInspect | Push `cuc-phien?zone&from&to` |
| AC-CVH-06 | Dashboard loaded | Tap cardIncident | Push `van-de?group&from&to` |
| AC-CVH-07 | Dashboard loaded | Tap work* | Push `cong-viec` + status\|overdue qs |
| AC-CVH-08 | Work counts all 0 / empty | Render | Ẩn secWork + work tiles |
| AC-CVH-09 | No token | Appear | Blank · **không** GET · **không** mock |
| AC-CVH-10 | Network/catch | Fail GET | «Không tải được số liệu.» + Tap Thử lại → re-GET |
| AC-CVH-11 | On hub | Back | Pop → `cuc-khu` |
| AC-CVH-12 | Dual | Same LOOKUP + zones | iOS ≡ Android `#sc-cuc-van-hanh` · `cuc-ops` |
| AC-OUT-01 | Any | — | Không invent API/CRUD/ERP/mfeStdUrl/map/toolbar/export/sibling-list-bind |

## 8. Tasks (PO → TL)

| id | page | role | deps | notes |
|----|------|------|------|-------|
| T-CVH-UI | cuc-van-hanh | design | po | dual prototype · HubTile ×7 · filter sheet · empty/error |
| T-CVH-SA | cuc-van-hanh | sa | po | giữ GET dashboard · **cấm** invent write/migration |
| T-CVH-TL | cuc-van-hanh | team_lead | design+sa | task breakdown native |
| T-CVH-DEV-IOS | cuc-van-hanh | dev | tl | iOS hub + filter + nav links |
| T-CVH-DEV-AND | cuc-van-hanh | dev | tl | Android hub + filter + nav links |
| T-CVH-QA | cuc-van-hanh | qa | dev | e2e-qa-mobile · AC-CVH-* |

## 9. Open questions

**none** — web + URL-MAP + `CucBoardController.GetDashboard` chốt path. Siblings `giam-sat` / `cuc-phien` / `van-de` / `cong-viec` = pending_confirm (GAP-MOB-ACT-06). Hash skip analy · **cấm** re-scan demo.

## 10. Handoff Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| inputs | control-hint · real-data §B · this requirement · zones `#sc-cuc-van-hanh` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios|android/index.html` |
| constraints | hub KPI · filter sheet dual · 7 HubTile · empty/error/retry · **cấm** invent toolbar/export/map/CRUD · **cấm** list body sibling |
| reviewUrl | (Design next) |
| autoApprove | ON — Design tự confirm khi tới lượt · **cấm** chain role khác trong task này (**GAP-PKT-ROLE-01**) |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T09:17:30.000Z` |
| contentHash | sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea |
| versionGate | ok |
| status | confirmed |
| taskId | `task_dce2bca9` |
| sources | data_analy-compact · cuc-van-hanh-control-hint · cuc-van-hanh-real-data · cuc-van-hanh-action-tree · CucOpsPage |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
