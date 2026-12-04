# Data-analy — cuc-tuan-tuan-duong (controlHint · mobile Cục Tuần đường `/cuc/tuan/tuan-duong`)

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong` |
| title | [Mobile] Tuần đường (Cục) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_dd1d8417` |
| demo | **N/A** |
| ctx | `docs/context/features/cuc-tuan-tuan-duong.md` · BY-URL `/cuc/tuan/tuan-duong` → `PatrolRoadListPage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhPatrolRoad/PatrolRoadListPage.tsx` |
| twin | `/hoat-dong/tuan/tuan-duong` · `hoat-dong-tuan-tuan-duong` · **same** component |
| generatedAt | `2026-11-18T23:35:00.000Z` |

**Cấm:** invent `api/v1/cuc-tuan-tuan-duong` · typed CRUD · ERP.* · mfeStdUrl · WebView · mock list rows · export toolbar P1 · fork twin DTO.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`cuc-tuan-tuan-duong-bff-endpoints.md`](cuc-tuan-tuan-duong-bff-endpoints.md) | 6 BFF |
| [`cuc-tuan-tuan-duong-action-tree.md`](cuc-tuan-tuan-duong-action-tree.md) | 7 tree |
| [`cuc-tuan-tuan-duong-real-data.md`](cuc-tuan-tuan-duong-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + PatrolRoadListPage + Patrol) | Surface |
|----|---------|--------------------------------------------|---------|
| GAP-MOB-CTTD-NAV-01 | slug specs draft | Native route `/cuc/tuan/tuan-duong` · RO list | screen |
| GAP-MOB-CTTD-DATA-01 | — | GET `patrol/sessions?patrolType=Tuần đường` | BFF |
| GAP-MOB-CTTD-TWIN-01 | twin hoat-dong | **reuse** same list · **không** fork | share |
| GAP-MOB-CTTD-CRUD-01 | — | **cấm** typed CRUD · list RO only | pack |

**OUT:** POST/PUT/DELETE session · invent path · ERP · export · filter sheet phức tạp P1.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | n/a | list only |
| GPS | n/a | |
| Camera | n/a | |
| Offline | yes | GET fail → empty + toast + retry · **cấm** fake 200 |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer Patrol GET |
| toolbar/export | **none** P1 | pack list RO · search only · **cấm** invent export |

## § Tab index

`tabs: none` trên surface list. Shell Tab giữ. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome theo web `PatrolRoadListPage` / LOOKUP_STATIC:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | hub Cục tuần | **same** | → `/cuc/tuan` (twin `/hoat-dong/tuan`) |
| Title | Tuần đường | **same** | |
| Search ph | Tìm mã / tuyến / người tuần | **same** | PH-02 |
| Search btn | Tìm | **same** | |
| Empty | Không có phiên tuần đường phù hợp. | **same** | PH-04 |
| Error | Không tải được danh sách tuần đường. | **same** | + Thử lại |
| Row fields | Mã · Tuyến · Status · Ngày tuần · Người tuần · KM | **same** | PH-03 |
| Pager | Trước · Trang {page}/{total} · Sau | **same** | PH-05 · size 20 |

## controlHint — CTTD-* (`packKind=list`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (hub) | BackButton | 13/16 | TopBar leading | pop `cuc-tuan` / twin hub |
| title | Tuần đường | NavTitle | 17 | TopBar | fixed |
| searchInput | Tìm mã / tuyến / người tuần | SearchField | 16 | FilterBar | PH-02 · submit → page=1 |
| searchBtn | Tìm | TextButton | 13 | FilterBar | submit |
| listHost | Danh sách | List | full | List | PH-03 · pageSize 20 |
| rowCode | (mã) | Text | 13 | ListRow | `code` |
| rowRoute | (tuyến) | Text | 16 | ListRow | `routeName` / `route` |
| rowStatus | (status) | Chip | 13 | ListRow | `status` |
| rowDate | Ngày tuần | Text | 13 | ListRow | plannedDate / startedAt ICT |
| rowUser | Người tuần | Text | 13 | ListRow | userDisplayName / userName / assigneeCode |
| rowKm | KM | Text | 13 | ListRow | fromKm–toKm |
| emptyState | Không có phiên… | EmptyState | 16 | Empty | PH-04 |
| errorState | Không tải được… | EmptyState | 16 | Empty | toast + copy |
| retryBtn | Thử lại | SecondaryButton | 16 | Empty | reload |
| pagerPrev | Trước | IconButton | — | Pager | PH-05 |
| pagerLabel | Trang {page}/{total} | Text | 13 | Pager | |
| pagerNext | Sau | IconButton | — | Pager | |
| loading | Đang tải… | Text | 13 | Hint | aria-busy |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| hubTile | Tuần đường | HubTile / ListRow | → `cuc-tuan-tuan-duong` |
| twinHub | Tuần đường | HubTile | twin `hoat-dong-tuan-tuan-duong` · shared_action |

## Filter bar (HARD · list)

| Rule | Apply |
|------|-------|
| Layout | 1 search row · **không** multi-chip filter P1 |
| Export | **none** — pack RO · **cấm** invent export CTA |
| Submit | Enter / Tìm → `search` query · reset page=1 |

## UNCLEAR

**none** trên path live `GET patrol/sessions` + `patrolType=Tuần đường`. Twin alias ownership · detail sibling enqueue — PO/TL · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/cuc/tuan/tuan-duong` mở = list phiên tuần đường thật · search · pager · dual chrome · tap → detail |
| Gaps | TWIN/DETAIL/EMPTY · CTX-01 closed |
| OUT | invent path · CRUD · ERP · mfeStdUrl · export · WebView |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-duong-control-hint-20261118 |
| status | done |
| taskId | `task_dd1d8417` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
