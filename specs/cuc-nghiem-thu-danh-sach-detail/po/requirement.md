# PO — Requirement — cuc-nghiem-thu-danh-sach-detail

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| title | [Mobile] Chi tiết nghiệm thu (Cục) |
| role | `po` · `/agent-po-mobile` |
| packKind | **`sheet`** |
| changeScope | `new_page` (native) · web AcceptDetailPage live RO |
| lane | `mobile` · native iOS + Android |
| route | `/cuc/nghiem-thu/danh-sach/:id` |
| webCite | `AcceptDetailPage.tsx` · `data-testid=cuc-nghiem-thu-danh-sach-detail` · zone `PH-10` · BY-URL sheet (**cấm** mfeStdUrl) |
| twin | `hoat-dong-nghiem-thu-danh-sach-detail` · **same** page · share · **pending_confirm** (cấm auto-start) |
| parent | `cuc-nghiem-thu-danh-sach` (list row → `acceptDetailPath`) |
| status | **done** |
| taskId | `task_aaf283e4` |
| prior | data_analy `confirmed` · hash skip `sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea` · control-hint + real-data |
| demo | **N/A** |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| generatedAt | `2026-11-19T04:35:00.000Z` |

**Cấm:** invent path ngoài `GET patrol/nghiem-thu/{id}` · typed CRUD / POST/PUT/DELETE / Sửa trên slug · ERP.* · mfeStdUrl · WebView · mock NT-* · invent export/FAB/edit · invent scores/media UI · invent `—` filler · re-scan demo (GAP-PO-DEMO-RESCAN-01).

## 1. Goal / DoD

Người dùng Cục mở **chi tiết nghiệm thu** từ list → xem **1 hồ sơ thật** theo `:id` · fields RO hide-null · dual chrome iOS=Android · empty/miss/error+retry · back về list · twin route reuse cùng page.

**DoD (PASS khi):**
1. Route native `/cuc/nghiem-thu/danh-sach/:id` mở từ list row `cuc-nghiem-thu-danh-sach`.
2. Guest → login `ACCEPT_LOGIN` · **không** GET.
3. Missing/empty id → `detailMiss` + retry · **không** GET.
4. Appear: GET `patrol/nghiem-thu/{id}` → render **chỉ** field non-empty (hide-null).
5. null/404 → `detailMiss` + retry · network/4xx → toast `loadError` + retry · **cấm** mock detail.
6. Twin `hoat-dong-nghiem-thu-danh-sach-detail` share cùng surface · **không** fork DTO.
7. **OUT** write / export / filter / scores / media / ERP / invent path.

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
| PH-10 | Sheet detail | TopBar title · Back · `LinmDetailField` ×14 · EmptyChrome · Button retry · Toast · Progress | `#sc-cuc-nghiem-thu-danh-sach-detail` · `data-testid=cuc-nghiem-thu-danh-sach-detail` |

**tabs:** none — 1 surface sheet.  
**reviewUrl:** — (Design next · prototype ios/android).  
**peerStdUrl:** — (native · **cấm** mfeStdUrl).

### Dual chrome (HARD · iOS = Android)

| # | Label | iOS | Android |
|---|-------|-----|---------|
| Title | Chi tiết nghiệm thu | same | same |
| Back | → list `acceptListBase` | same | same |
| Loading | Đang tải… | same | same |
| Empty miss | Không tìm thấy hồ sơ nghiệm thu. | same | same |
| Retry | Thử lại | same | same |
| Error toast | Không tải được… | same | same |
| code | Mã | same | same |
| template | Mẫu | same | same |
| route | Tuyến | same | same |
| km | KM | same | same |
| status | Trạng thái | same | same |
| result | Kết quả | same | same |
| resultNote | Ghi chú kết quả | same | same |
| inspectedAt | Ngày nghiệm thu | same | same |
| workStarted | Bắt đầu | same | same |
| workEnded | Kết thúc | same | same |
| assignee | Người nghiệm thu | same | same |
| zone | Khu | same | same |
| fieldInfo | Thông tin hiện trường | same | same |
| note | Ghi chú | same | same |

### Filter / toolbar (sheet pack HARD)

- Filter Zone C: **không** · **cấm** invent filter bar.
- Toolbar export: **không** · **cấm** invent export / FAB / edit / scores / media.
- Form write: **không** · **cấm** POST/PUT/DELETE trên slug.

## 4. Action tree (1 action = 1 feature)

```
cuc-nghiem-thu-danh-sach
└── cuc-nghiem-thu-danh-sach-detail     ← **this** · row → detail · sheet owner
    ├── (auth gate / login)            ← cùng slug chrome · cấm enqueue
    ├── (GET PH-10 / fields RO hide-null / empty / retry)  ← cấm enqueue
    ├── (back → list)                  ← pop parent · cấm enqueue
    └── hoat-dong-nghiem-thu-danh-sach-detail  ← twin share · pending_confirm · cấm auto-start
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cuc-nghiem-thu-danh-sach-detail` | Chi tiết nghiệm thu | sheet | **this** |
| `cuc-nghiem-thu-danh-sach` | Back list | list | **không** (reuse parent) |
| `hoat-dong-nghiem-thu-danh-sach-detail` | Twin detail | sheet | **pending_confirm** (share · cấm auto-start) |
| `dang-nhap` | Auth gate | auth | **không** enqueue |
| invent Edit/Save/export/scores/media | — | — | **không** P1 |

## 5. Real-data bind (PO cite · §A+§B)

| uiField | controlHint | API / bind |
|---------|-------------|------------|
| recordId | PathParam | URL `:id` decode → GET `{id}` · empty → miss · **không** GET |
| code | Text (RO) | GET → `code` · hide-null |
| template | Text (RO) | → `templateLabel \|\| templateType` |
| route | Text (RO) | → `route` |
| km | Text (RO) | → `kmFrom`/`kmTo` + route · chainage helper |
| status | Text (RO) | → `status` |
| result | Text (RO) | → `resultCode` |
| resultNote | Text (RO) | → `resultNote` |
| inspectedAt | DateText (RO) | → `inspectedAt` ICT |
| workStarted | DateText (RO) | → `workStartedAt` |
| workEnded | DateText (RO) | → `workEndedAt` |
| assignee | Text (RO) | → `assigneeName \|\| assigneeCode` |
| zone | Text (RO) | → `zoneOrgCode \|\| vpOrgCode` |
| fieldInfo | Text (RO) | → `fieldInfo` |
| note | Text (RO) | → `note` |
| emptyMiss / btnRetry | EmptyChrome / Button | null/404 / miss · re-GET |
| errorToast | Toast | 4xx/network · LOOKUP `loadError` |
| loading | Progress | in-flight |

Prefix: `mobile-bff/api/v1` · BFF catch-all → `NghiemThuController` · BE `Linm.RMMS.WebService` Patrol · **cấm ERP.***  
Write = **OUT** · §D map none · §E GET refresh only · scores/media **OUT** P1 UI.

## 6. Device AC (iOS · Android)

| ID | AC | Pass |
|----|-----|------|
| AC-CNTDD-01 | List row → `/cuc/nghiem-thu/danh-sach/:id` · title Chi tiết nghiệm thu · back về list | dual |
| AC-CNTDD-02 | Guest → navigate login `ACCEPT_LOGIN` · **không** GET | dual |
| AC-CNTDD-03 | Missing/empty id → detailMiss + retry · **không** GET | dual |
| AC-CNTDD-04 | Appear GET `patrol/nghiem-thu/{id}` · fields RO khớp §B | dual |
| AC-CNTDD-05 | hide-null: empty/null → field không render (không `—` filler) | dual |
| AC-CNTDD-06 | null/404 → detailMiss + Thử lại | dual |
| AC-CNTDD-07 | Network/4xx → toast loadError + Thử lại · **cấm** mock NT-* | dual |
| AC-CNTDD-08 | km chainage từ kmFrom–kmTo + route · dates ICT | dual |
| AC-CNTDD-09 | Twin route reuse same sheet chrome/bind · **không** fork | dual |
| AC-CNTDD-10 | **OUT** visible: không FAB/edit/export/filter/scores/media · không write CTA | dual |

## 7. Gaps / OUT / Decisions

| ID | Decision |
|----|----------|
| GAP-MOB-CNTDD-NAV-01 | Native route + TopBar · zone PH-10 · `#sc-cuc-nghiem-thu-danh-sach-detail` |
| GAP-MOB-CNTDD-DATA-01 | Bind GET `patrol/nghiem-thu/{id}` only |
| GAP-MOB-CNTDD-TWIN-01 | **Owner** = this pack · twin share page · enqueue **pending_confirm** · cấm auto-start |
| GAP-MOB-CNTDD-CRUD-01 | sheet RO only · hide-null · **cấm** typed CRUD |

**OUT:** invent path · POST/PUT/DELETE · export · filter · scores/media UI · ERP.* · mfeStdUrl · WebView · mock detail · `—` filler · re-scan demo · list GET trên detail.

**Open → closed (PO):**
- Twin → share same detail page; sibling `pending_confirm` only (cấm auto-start).
- Write/scores/media → other owners · **không** trên slug detail RO.
- Analy hash skip → reuse inventory · **không** crawl demo.

## 8. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` · `ui/design.md` · `ui/ux-analy.md` · prototype ios/android |
| zones | PH-10 · dual chrome table · `#sc-cuc-nghiem-thu-danh-sach-detail` |
| controlHint | CNTDD fields từ control-hint · sheet · export none · hide-null |
| real-data | §A+§B bind · GET by id · empty/error |
| cấm | invent FAB/edit/export/scores/media · CRUD chrome · mfeStdUrl · re-scan demo |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T04:35:00.000Z` |
| versionGate | ok |
| contentHash | sha256:cntdd-detail-po-requirement-20261119 |
| priorHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| taskId | `task_aaf283e4` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
