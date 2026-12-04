# Data-analy — cuc-tuan-tuan-kiem (controlHint · mobile Cục Tuần kiểm `/cuc/tuan/tuan-kiem`)

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem` |
| title | [Mobile] Tuần kiểm (Cục) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_5c7886be` |
| demo | **N/A** |
| ctx | `docs/context/features/cuc-tuan-tuan-kiem.md` · BY-URL `/cuc/tuan/tuan-kiem` → `PatrolInspectListPage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhPatrolInspect/PatrolInspectListPage.tsx` |
| twin | `/hoat-dong/tuan/tuan-kiem` · `hoat-dong-tuan-tuan-kiem` · **same** component |
| generatedAt | `2026-11-19T02:05:54.000Z` |

**Cấm:** invent `api/v1/cuc-tuan-tuan-kiem` · findings-without-session · typed CRUD · ERP.* · mfeStdUrl · WebView · mock list rows · export toolbar P1 · fork twin DTO · write (POST/PUT/DELETE) trên slug.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`cuc-tuan-tuan-kiem-bff-endpoints.md`](cuc-tuan-tuan-kiem-bff-endpoints.md) | 6 BFF |
| [`cuc-tuan-tuan-kiem-action-tree.md`](cuc-tuan-tuan-kiem-action-tree.md) | 7 tree |
| [`cuc-tuan-tuan-kiem-real-data.md`](cuc-tuan-tuan-kiem-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + PatrolInspectListPage + Patrol) | Surface |
|----|---------|-----------------------------------------------|---------|
| GAP-MOB-CTTK-NAV-01 | slug specs draft · CTX thiếu | Native route `/cuc/tuan/tuan-kiem` · RO list | screen |
| GAP-MOB-CTTK-DATA-01 | — | GET sessions `patrolType=Tuần kiểm` → findings + reviewed-journal-lines | BFF |
| GAP-MOB-CTTK-TWIN-01 | twin hoat-dong | **reuse** same list · **không** fork | share |
| GAP-MOB-CTTK-CRUD-01 | — | **cấm** typed CRUD · list RO only | pack |
| GAP-MOB-CTTK-SESS-01 | — | **cấm** findings GET thiếu `sessionId` | bind |

**OUT:** POST/PUT findings · invent path · ERP · export · filter sheet phức tạp P1 · mở đợt / ký sổ trên slug này.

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

demo **N/A**. Dual chrome theo web `PatrolInspectListPage` / LOOKUP_STATIC:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | hub Cục tuần | **same** | → `/cuc/tuan` (twin `/hoat-dong/tuan`) |
| Title | Tuần kiểm | **same** | |
| Picker | Phiên tuần kiểm | **same** | PH-01 |
| Search ph | Tìm mã / hạng mục / loại | **same** | PH-02 |
| Search btn | Tìm | **same** | |
| Findings title | Phát hiện | **same** | |
| Journal title | Nhật ký đã duyệt | **same** | PH-03 |
| Need session | Chọn phiên tuần kiểm để xem phát hiện. | **same** | PH-04 |
| Empty | Không có phát hiện phù hợp. | **same** | PH-04 |
| Journal empty | Chưa có dòng nhật ký đã duyệt. | **same** | |
| Error | Không tải được dữ liệu tuần kiểm. | **same** | + Thử lại |
| Row fields | Mã · Hạng mục · Loại · Status · KM · Hạn xử lý | **same** | PH-02 |
| Journal fields | Loại · Nội dung · Review · Thời điểm · KM | **same** | PH-03 static |
| Pager | Trước · Trang {page}/{total} · Sau | **same** | PH-05 · size 20 |

## controlHint — CTTK-* (`packKind=list`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (hub) | BackButton | 13/16 | TopBar leading | pop `cuc-tuan` / twin hub |
| title | Tuần kiểm | NavTitle | 17 | TopBar | fixed |
| sessionPicker | Phiên tuần kiểm | Select / Picker | 16 | FilterBar | PH-01 · GET sessions · change → page=1 · clear search |
| searchInput | Tìm mã / hạng mục / loại | SearchField | 16 | FilterBar | PH-02 · client filter haystack · submit → page=1 |
| searchBtn | Tìm | TextButton | 13 | FilterBar | submit |
| findingsTitle | Phát hiện | SectionTitle | 16 | List | PH-02 |
| listHost | Danh sách phát hiện | List | full | List | PH-02 · pageSize 20 |
| rowCode | (mã) | Text | 13 | ListRow | `code` |
| rowHangMuc | (hạng mục) | Text | 16 | ListRow | `hangMuc` / fallback kind/code |
| rowKind | (loại) | Chip | 13 | ListRow | `findingKind` |
| rowStatus | (status) | Chip | 13 | ListRow | `status` |
| rowKm | KM | Text | 13 | ListRow | kmFrom–kmTo / sessionRoute |
| rowDue | Hạn xử lý | Text | 13 | ListRow | `dueAt` ICT |
| journalTitle | Nhật ký đã duyệt | SectionTitle | 16 | List | PH-03 |
| journalHost | Danh sách nhật ký | List | full | List | static cards · **không** nav detail P1 |
| journalKind | (loại) | Text | 13 | JournalRow | `kind` |
| journalNarrative | (nội dung) | Text | 16 | JournalRow | `narrative` |
| journalReview | (review) | Chip | 13 | JournalRow | `review` |
| journalAt | Thời điểm | Text | 13 | JournalRow | `at` ICT |
| journalKm | KM | Text | 13 | JournalRow | `kmText` |
| needSession | Chọn phiên… | EmptyState | 16 | Empty | PH-04 · chưa chọn session |
| emptyState | Không có phát hiện… | EmptyState | 16 | Empty | PH-04 |
| journalEmpty | Chưa có dòng… | EmptyState | 16 | Empty | PH-03 |
| errorState | Không tải được… | EmptyState | 16 | Empty | toast + copy |
| retryBtn | Thử lại | SecondaryButton | 16 | Empty | reload sessions hoặc findings |
| pagerPrev | Trước | IconButton | — | Pager | PH-05 |
| pagerLabel | Trang {page}/{total} | Text | 13 | Pager | |
| pagerNext | Sau | IconButton | — | Pager | |
| loading | Đang tải… | Text | 13 | Hint | aria-busy |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| hubTile | Tuần kiểm | HubTile / ListRow | → `cuc-tuan-tuan-kiem` |
| twinHub | Tuần kiểm | HubTile | twin `hoat-dong-tuan-tuan-kiem` · shared_action |

## Filter bar (HARD · list)

| Rule | Apply |
|------|-------|
| Layout | 1 picker row + 1 search row · **không** multi-chip filter P1 |
| Export | **none** — pack RO · **cấm** invent export CTA |
| Submit | Enter / Tìm → local filter haystack · reset page=1 |
| Session gate | search + findings + journal chỉ hiện khi `sessionId` set |

## UNCLEAR

**none** trên path live `GET patrol/sessions` + `patrolType=Tuần kiểm` + `GET patrol/findings?sessionId=` + `reviewed-journal-lines`. Twin alias ownership · detail sibling enqueue — PO/TL · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/cuc/tuan/tuan-kiem` mở = picker phiên · list phát hiện thật · journal RO · search · pager · dual chrome · tap finding → detail |
| Gaps | TWIN/DETAIL/SESSION/EMPTY · CTX-01 closed |
| OUT | invent path · findings-without-session · CRUD · ERP · mfeStdUrl · export · WebView |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:05:54.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-kiem-control-hint-20261119 |
| taskId | `task_5c7886be` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
