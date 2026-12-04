# PO — Requirement — cuc-tuan-tuan-kiem

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem` |
| title | [Mobile] Tuần kiểm (Cục) |
| role | `po` · `/agent-po-mobile` |
| packKind | **`list`** |
| changeScope | `new_page` |
| lane | `mobile` · native iOS + Android |
| route | `/cuc/tuan/tuan-kiem` |
| webCite | `PatrolInspectListPage` · BY-URL (peerStd · **cấm** mfeStdUrl) |
| twin | `hoat-dong-tuan-tuan-kiem` · **same** component · shared_action reuse · **không** fork / re-enqueue |
| parent | `cuc-tuan` (`/cuc/tuan`) |
| status | **done** |
| taskId | `task_d85dab9f` |
| prior | data_analy `confirmed` · hash skip · control-hint + real-data |
| demo | **N/A** |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| generatedAt | `2026-11-19T02:10:00.000Z` |

**Cấm:** invent `api/v1/cuc-tuan-tuan-kiem` · findings GET thiếu `sessionId` · typed CRUD · ERP.* · mfeStdUrl · WebView · mock list rows · export toolbar P1 · fork twin DTO · POST/PUT/DELETE trên slug · re-scan demo.

## 1. Goal / DoD

Người dùng Cục mở **Tuần kiểm** → chọn **phiên tuần kiểm** → xem **phát hiện** thật + **nhật ký đã duyệt** RO · tìm theo mã/hạng mục/loại · phân trang · dual chrome iOS=Android · tap dòng phát hiện → sibling detail (không embed).

**DoD (PASS khi):**
1. Route native `/cuc/tuan/tuan-kiem` mở từ hub `cuc-tuan`.
2. Appear: GET `patrol/sessions?patrolType=Tuần kiểm` → picker PH-01.
3. Chọn session → GET findings (`sessionId` bắt buộc) + GET reviewed-journal-lines · list + journal thật.
4. Search client haystack + pager size 20 · empty/error/needSession/retry đúng copy.
5. Twin `hoat-dong-tuan-tuan-kiem` reuse cùng surface · **không** fork.
6. Offline/fail: empty + toast + retry · **cấm** fake 200 / mock rows.
7. **OUT** CRUD / export / ERP / invent path.

## 2. changeScope

| Field | Value |
|-------|-------|
| changeScope | `new_page` |
| formPattern | N/A (list RO · session picker + search + findings + journal + pager) |
| packKind | `list` |
| write | **none** trên slug |

## 3. Screens / zones (ids)

| Zone | Name | Controls (controlHint) | Notes |
|------|------|------------------------|-------|
| PH-00 | TopBar | BackButton · NavTitle `Tuần kiểm` | back → `cuc-tuan` (twin hub `/hoat-dong/tuan`) |
| PH-01 | Filter — session | Select `Phiên tuần kiểm` | GET sessions · change → page=1 · clear search |
| PH-02 | Filter — search + findings | SearchField · TextButton `Tìm` · SectionTitle `Phát hiện` · List · row Text/Chip | haystack · pageSize 20 · session gate |
| PH-03 | Journal | SectionTitle `Nhật ký đã duyệt` · List static | RO · **không** nav detail P1 |
| PH-04 | Empty / Error | EmptyState · SecondaryButton `Thử lại` | needSession / empty / journalEmpty / error |
| PH-05 | Pager | IconButton Trước/Sau · Text `Trang {page}/{total}` | size 20 |

**reviewUrl:** — (Design next · prototype ios/android).  
**peerStdUrl:** — (native · **cấm** mfeStdUrl).

### Dual chrome (HARD · iOS = Android)

| # | Label | iOS | Android |
|---|-------|-----|---------|
| Back | hub Cục tuần | same | same |
| Title | Tuần kiểm | same | same |
| Picker | Phiên tuần kiểm | same | same |
| Search ph | Tìm mã / hạng mục / loại | same | same |
| Search btn | Tìm | same | same |
| Findings | Phát hiện | same | same |
| Journal | Nhật ký đã duyệt | same | same |
| Need session | Chọn phiên tuần kiểm để xem phát hiện. | same | same |
| Empty | Không có phát hiện phù hợp. | same | same |
| Journal empty | Chưa có dòng nhật ký đã duyệt. | same | same |
| Error | Không tải được dữ liệu tuần kiểm. | same | same |
| Row | Mã · Hạng mục · Loại · Status · KM · Hạn xử lý | same | same |
| Journal row | Loại · Nội dung · Review · Thời điểm · KM | same | same |
| Pager | Trước · Trang {page}/{total} · Sau | same | same |

### Filter bar (HARD)

- 1 picker row + 1 search row · **không** multi-chip filter P1.
- Export **none** · **cấm** invent export CTA.
- Enter / Tìm → haystack · page=1.
- Search + findings + journal **chỉ** khi `sessionId` set.

## 4. Action tree (1 action = 1 feature)

```
cuc-tuan (/cuc/tuan)                    ← hub
├── cuc-tuan-tuan-kiem                   ← **this** · list owner
│   ├── chrome: picker/search/pager/empty/retry/GET  ← cùng slug · cấm enqueue
│   ├── cuc-tuan                         ← back reuse
│   └── cuc-tuan-tuan-kiem-detail        ← finding tap · sibling · cấm embed
├── hoat-dong-tuan-tuan-kiem            ← twin shared_action · không re-enqueue
├── cuc-tuan-tuan-duong                  ← sibling · không gộp
└── tuan-kiem                           ← field peer · cite only
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cuc-tuan-tuan-kiem` | Tuần kiểm list | list | **this** |
| `hoat-dong-tuan-tuan-kiem` | twin list | list | **không** (reuse) |
| `cuc-tuan` | Back | hub | **không** |
| `cuc-tuan-tuan-kiem-detail` | Mở chi tiết | sheet | **không** từ list pack (slug đã có · TL timing sau list land) |
| invent export/CRUD/mở đợt | — | — | **không** P1 |

## 5. Real-data bind (PO cite · §A+§B)

| uiField | controlHint | API / bind |
|---------|-------------|------------|
| sessionPicker | Select | GET `patrol/sessions?patrolType=Tuần kiểm&page&pageSize=50` |
| searchInput / searchBtn | SearchField / TextButton | client haystack · page=1 |
| listHost + rows | List / Text / Chip | GET `patrol/findings?sessionId&page&pageSize=20` |
| journalHost + rows | List / Text / Chip | GET `patrol/sessions/{sessionId}/reviewed-journal-lines` |
| pager* | IconButton / Text | page / totalPages |
| needSession / empty / error / retry | EmptyState / SecondaryButton | local + reload |
| finding row tap | ListRow | sibling GET `findings/{id}` · detail feature |

Prefix: `mobile-bff/api/v1` · BE `Linm.RMMS.WebService` Patrol · **cấm ERP.***  
Write = **OUT** list · progress refresh GET only.

## 6. Device AC (iOS · Android)

| ID | AC | Pass |
|----|-----|------|
| AC-CTTK-01 | Hub tile → `/cuc/tuan/tuan-kiem` · title Tuần kiểm · back về hub | dual |
| AC-CTTK-02 | Appear load sessions `patrolType=Tuần kiểm` · picker có option | dual |
| AC-CTTK-03 | Chưa chọn session → needSession copy · **không** gọi findings | dual |
| AC-CTTK-04 | Chọn session → findings + journal load · row fields đúng §B | dual |
| AC-CTTK-05 | Search / Tìm lọc haystack · reset page=1 | dual |
| AC-CTTK-06 | Pager Trước/Sau · label `Trang {page}/{total}` · size 20 | dual |
| AC-CTTK-07 | Empty findings / empty journal đúng copy | dual |
| AC-CTTK-08 | Network fail → errorState + toast + Thử lại · **cấm** mock rows | dual |
| AC-CTTK-09 | Tap finding → navigate sibling detail (không embed form) | dual |
| AC-CTTK-10 | Twin route reuse same list chrome/bind · **không** fork DTO | dual |
| AC-CTTK-11 | **OUT** visible: không export CTA · không CRUD · không ERP | dual |

## 7. Gaps / OUT / Decisions

| ID | Decision |
|----|----------|
| GAP-MOB-CTTK-NAV-01 | Native route + TopBar · Design zones PH-00..05 |
| GAP-MOB-CTTK-DATA-01 | Bind 3 GET Patrol · session gate HARD |
| GAP-MOB-CTTK-TWIN-01 | **Owner** = `cuc-tuan-tuan-kiem` pack · twin = shared_action reuse · **không** re-enqueue |
| GAP-MOB-CTTK-DETAIL-01 | Detail sibling **không** enqueue từ list PO · slug đã có · TL schedule sau list Dev |
| GAP-MOB-CTTK-CRUD-01 | list RO only |
| GAP-MOB-CTTK-SESS-01 | **cấm** findings without sessionId |

**OUT:** invent path · findings-without-session · POST/PUT/DELETE · export · ERP.* · mfeStdUrl · WebView · mock rows · multi-chip filter P1 · mở đợt / ký sổ trên slug.

**Open → closed (PO):**
- Twin ownership → owner this pack; twin reuse shared_action.
- Detail enqueue timing → **không** từ list turn; sibling slug cite only; TL/Dev sau list land.

## 8. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` · `ui/design.md` · `ui/ux-analy.md` · prototype ios/android |
| zones | PH-00..05 · dual chrome table |
| controlHint | CTTK-* từ control-hint · FilterBar HARD · export none |
| real-data | §B bind · session gate |
| cấm | invent export CTA · CRUD chrome · mfeStdUrl · re-scan demo |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-kiem-po-requirement-20261119 |
| priorHash | sha256:cuc-tuan-tuan-kiem-control-hint-20261119 |
| taskId | `task_d85dab9f` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
