# PO — Requirement — cuc-tuan-tuan-kiem-detail

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem-detail` |
| title | [Mobile] Chi tiết phát hiện (Cục Tuần kiểm) |
| role | `po` · `/agent-po-mobile` |
| packKind | **`sheet`** |
| changeScope | `new_page` (native) · web PatrolInspectDetailPage live RO |
| lane | `mobile` · native iOS + Android |
| route | `/cuc/tuan/tuan-kiem/:id` |
| webCite | `PatrolInspectDetailPage.tsx` · `data-testid=cuc-tuan-tuan-kiem-detail` · zone `PH-10` · BY-URL sheet (**cấm** mfeStdUrl) |
| twin | `hoat-dong-tuan-tuan-kiem-detail` · **same** page · share · **pending_confirm** (cấm auto-start) |
| parent | `cuc-tuan-tuan-kiem` (list row → `patrolInspectDetailPath`) |
| status | **done** |
| taskId | `task_1de4bf04` |
| prior | data_analy `confirmed` · hash skip `sha256:cttkd-detail-analy-20261119-024147` · control-hint + real-data |
| demo | **N/A** |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| generatedAt | `2026-11-19T02:45:30.000Z` |

**Cấm:** invent path ngoài `GET patrol/findings/{id}` · typed CRUD / POST/PUT/DELETE / recheck trên slug · ERP.* · mfeStdUrl · WebView · mock detail · export/FAB/edit · invent `—` filler · re-scan demo (GAP-PO-DEMO-RESCAN-01).

## 1. Goal / DoD

Người dùng Cục mở **chi tiết phát hiện** từ list Tuần kiểm → xem **1 finding thật** theo `:id` · fields RO hide-null · dual chrome iOS=Android · empty/miss/error+retry · back về list · twin route reuse cùng page.

**DoD (PASS khi):**
1. Route native `/cuc/tuan/tuan-kiem/:id` mở từ list row `cuc-tuan-tuan-kiem`.
2. Guest → login `PATROL_INSPECT_LOGIN` · **không** GET.
3. Missing/empty id → `detailMiss` + retry · **không** GET.
4. Appear: GET `patrol/findings/{id}` → render **chỉ** field non-empty (hide-null).
5. null/404 → `detailMiss` + retry · network/4xx → toast `loadError` + retry · **cấm** mock detail.
6. Twin `hoat-dong-tuan-tuan-kiem-detail` share cùng surface · **không** fork DTO.
7. **OUT** write / export / filter / map embed / ERP / invent path.

## 2. changeScope

| Field | Value |
|-------|-------|
| changeScope | `new_page` |
| formPattern | N/A (sheet detail · no submit · hide-null) |
| packKind | `sheet` |
| write | **none** trên slug |
| toolbar/export | **none** |

## 3. Screens / zones (ids)

| Zone | Name | Controls (controlHint) | Notes |
|------|------|------------------------|-------|
| PH-10 | Sheet detail | TopBar title · Back · `LinmDetailField` ×11 · EmptyChrome · Button retry · Toast · Progress | `#sc-cuc-tuan-tuan-kiem-detail` · `data-testid=cuc-tuan-tuan-kiem-detail` |

**tabs:** none — 1 surface sheet.  
**reviewUrl:** — (Design next · prototype ios/android).  
**peerStdUrl:** — (native · **cấm** mfeStdUrl).

### Dual chrome (HARD · iOS = Android)

| # | Label | iOS | Android |
|---|-------|-----|---------|
| Title | Chi tiết phát hiện | same | same |
| Back | → list `patrolInspectListBase` | same | same |
| Loading | Đang tải… | same | same |
| Empty miss | Không tìm thấy phát hiện. | same | same |
| Retry | Thử lại | same | same |
| Error toast | Không tải được dữ liệu tuần kiểm. | same | same |
| code | Mã | same | same |
| findingKind | Loại | same | same |
| status | Trạng thái | same | same |
| hangMuc | Hạng mục | same | same |
| km | KM | same | same |
| side | Phía | same | same |
| scope | Phạm vi | same | same |
| source | Nguồn | same | same |
| sessionRoute | Tuyến | same | same |
| dueAt | Hạn xử lý | same | same |
| description | Mô tả | same | same |

### Filter / toolbar (sheet pack HARD)

- Filter Zone C: **không** · **cấm** invent filter bar.
- Toolbar export: **không** · **cấm** invent export / FAB / edit.
- Form write: **không** · **cấm** POST/PUT/DELETE / recheck trên slug.

## 4. Action tree (1 action = 1 feature)

```
cuc-tuan-tuan-kiem
└── cuc-tuan-tuan-kiem-detail     ← **this** · row → detail · sheet owner
    ├── (auth gate / login)      ← cùng slug chrome · cấm enqueue
    ├── (GET PH-10 / fields RO hide-null / empty / retry)  ← cấm enqueue
    ├── (back → list)            ← pop parent · cấm enqueue
    └── hoat-dong-tuan-tuan-kiem-detail  ← twin share · pending_confirm · cấm auto-start
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cuc-tuan-tuan-kiem-detail` | Chi tiết phát hiện | sheet | **this** |
| `cuc-tuan-tuan-kiem` | Back list | list | **không** (reuse parent) |
| `hoat-dong-tuan-tuan-kiem-detail` | Twin detail | sheet | **pending_confirm** (share · cấm auto-start) |
| `dang-nhap` | Auth gate | auth | **không** enqueue |
| invent Edit/Save/Recheck/export | — | — | **không** P1 |

## 5. Real-data bind (PO cite · §A+§B)

| uiField | controlHint | API / bind |
|---------|-------------|------------|
| findingId | PathParam | URL `:id` decode → GET `{id}` · empty → miss · **không** GET |
| code | Text (RO) | GET → `code` · hide-null |
| findingKind | Text (RO) | → `findingKind` |
| status | Text (RO) | → `status` raw · display-only |
| hangMuc | Text (RO) | → `hangMuc` |
| km | Text (RO) | → `kmFrom`/`kmTo` + `sessionRoute` derived |
| side | Text (RO) | → `side` |
| scope | Text (RO) | → `scope` |
| source | Text (RO) | → `source` |
| sessionRoute | Text (RO) | → `sessionRoute` |
| dueAt | DateText (RO) | → `dueAt` ICT · display-only |
| description | Text (RO) | → `description` |
| emptyMiss / btnRetry | EmptyChrome / Button | null/404 / miss · re-GET |
| errorToast | Toast | 4xx/network · LOOKUP `loadError` |
| loading | Progress | in-flight |

Prefix: `mobile-bff/api/v1` · BFF proxy → `PatrolFindingsController` · BE `Linm.RMMS.WebService` Patrol · **cấm ERP.***  
Write = **OUT** · §D map none · §E status/dueAt display-only.

## 6. Device AC (iOS · Android)

| ID | AC | Pass |
|----|-----|------|
| AC-CTTKD-01 | List row → `/cuc/tuan/tuan-kiem/:id` · title Chi tiết phát hiện · back về list | dual |
| AC-CTTKD-02 | Guest → navigate login · **không** GET | dual |
| AC-CTTKD-03 | Missing/empty id → detailMiss + retry · **không** GET | dual |
| AC-CTTKD-04 | Appear GET `patrol/findings/{id}` · fields RO khớp §B | dual |
| AC-CTTKD-05 | hide-null: empty string → field không render (không `—` filler) | dual |
| AC-CTTKD-06 | null/404 → detailMiss + Thử lại | dual |
| AC-CTTKD-07 | Network/4xx → toast loadError + Thử lại · **cấm** mock detail | dual |
| AC-CTTKD-08 | km derived từ kmFrom–kmTo + sessionRoute · dueAt ICT | dual |
| AC-CTTKD-09 | Twin route reuse same sheet chrome/bind · **không** fork | dual |
| AC-CTTKD-10 | **OUT** visible: không FAB/edit/export/filter/map · không write CTA | dual |

## 7. Gaps / OUT / Decisions

| ID | Decision |
|----|----------|
| GAP-MOB-CTTKD-NAV-01 | Native route + TopBar · zone PH-10 · `#sc-cuc-tuan-tuan-kiem-detail` |
| GAP-MOB-CTTKD-DATA-01 | Bind GET `patrol/findings/{id}` only |
| GAP-MOB-CTTKD-TWIN-01 | **Owner** = this pack · twin share page · enqueue **pending_confirm** · cấm auto-start |
| GAP-MOB-CTTKD-CRUD-01 | sheet RO only · hide-null · **cấm** typed CRUD |

**OUT:** invent path · POST/PUT/DELETE / recheck · export · filter · map/GPS · ERP.* · mfeStdUrl · WebView · mock detail · `—` filler · re-scan demo.

**Open → closed (PO):**
- Twin → share same detail page; sibling `pending_confirm` only (cấm auto-start).
- Write/recheck → other owners · **không** trên slug detail.
- Analy hash skip → reuse inventory · **không** crawl demo.

## 8. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` · `ui/design.md` · `ui/ux-analy.md` · prototype ios/android |
| zones | PH-10 · dual chrome table · `#sc-cuc-tuan-tuan-kiem-detail` |
| controlHint | CTTKD fields từ control-hint · sheet · export none · hide-null |
| real-data | §A+§B bind · GET by id · empty/error |
| cấm | invent FAB/edit/export · CRUD chrome · mfeStdUrl · re-scan demo |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:45:30.000Z |
| versionGate | ok |
| contentHash | sha256:cttkd-detail-po-requirement-20261119 |
| priorHash | sha256:cttkd-detail-analy-20261119-024147 |
| taskId | `task_1de4bf04` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
