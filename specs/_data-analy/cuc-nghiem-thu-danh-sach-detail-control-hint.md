# Control hint — cuc-nghiem-thu-danh-sach-detail (mobile · Cục · Nghiệm thu chi tiết)

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| title | Chi tiết nghiệm thu |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live · **cấm** typed CRUD |
| status | **done** |
| taskId | `task_29587222` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AcceptDetailPage.tsx` `data-testid=cuc-nghiem-thu-danh-sach-detail` zone `PH-10` |
| ctx | `docs/context/features/cuc-nghiem-thu-danh-sach-detail.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhAccept/AcceptDetailPage.tsx` |
| webRoute | `/cuc/nghiem-thu/danh-sach/:id` · twin `/hoat-dong/nghiem-thu/danh-sach/:id` |
| webCommit | `c534c6d54c9cb47ac503542bb6d2afd819be692e` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T04:29:53.000Z` |
| thisAction | **Sheet RO patrol/nghiem-thu/{id}** · hide-null fields · empty/retry · **cấm** write / scores / media / typed CRUD |

**Cấm:** invent API ngoài `GET /patrol/nghiem-thu/{id}` · ERP.* · mfeStdUrl · ship fields từ `demoItems` · watermark · typed CRUD new_page · invent export · PUT/POST/DELETE · gộp field `nghiem-thu-detail` edit chrome · invent scores/camera không có trên AcceptDetail.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-nghiem-thu-danh-sach-detail-bff-endpoints.md`](cuc-nghiem-thu-danh-sach-detail-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-nghiem-thu-danh-sach-detail-action-tree.md`](cuc-nghiem-thu-danh-sach-detail-action-tree.md) | 7 tree + share |
| [`cuc-nghiem-thu-danh-sach-detail-real-data.md`](cuc-nghiem-thu-danh-sach-detail-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AcceptDetailPage.tsx` · `data-testid=cuc-nghiem-thu-danh-sach-detail` · `data-zone=PH-10` · `data-feature=web-rmms-ph-accept` |
| Lookup | `lookupStatic.ts` · `ACCEPT_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `acceptDetailPath` / `acceptListBase` / `ACCEPT_LOGIN` |
| Entry parent | `AcceptListPage.tsx` row → `acceptDetailPath(listBase, row.id)` |
| API | `patrolNghiemThuEndpoint.getById` · `NGHIEM_THU_BASE=/patrol/nghiem-thu` |
| BE | `NghiemThuController` `[Route("api/v1/patrol/nghiem-thu")]` GET `{id:guid}` |
| BFF | Mobile.Bff catch-all → same resource · `mobile-bff/api/v1/patrol/nghiem-thu/{id}` |
| URL-MAP | `/cuc/nghiem-thu/danh-sach/:id` · slug `cuc-nghiem-thu-danh-sach-detail` · kind **sheet** · `GET /patrol/nghiem-thu/{id}` |
| BY-URL | `cuc-nghiem-thu-danh-sach-detail` · sheet · yes |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + AcceptDetailPage) | Surface |
|----|---------|----------------------------------|---------|
| GAP-MOB-CNT-SHEET-01 | slug specs draft | Native route `/cuc/nghiem-thu/danh-sach/:id` · same sheet RO | screen |
| GAP-MOB-CNT-DATA-01 | — | GET `patrol/nghiem-thu/{id}` · hide-null fields | BFF |
| GAP-MOB-CNT-CRUD-01 | — | **cấm** typed CRUD new_page (sheet RO only) | pack |
| GAP-MOB-CNT-TOOLBAR-01 | web no export/edit | **cấm** invent Sửa / Xuất / scores / media | toolbar |

**OUT:** invent path · ERP.* · mfeStdUrl · `demoItems` · list body · POST/PUT/DELETE · field create/edit chrome · scores[] / MediaIds UI.

## UI control — `#sc-cuc-nghiem-thu-danh-sach-detail` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Chi tiết nghiệm thu | Text | ≥16 | `LinmTopBar` title | LOOKUP `accept.detailTitle` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → list `acceptListBase` |
| loading | Đang tải… | Progress / HintText | ≥16 | chrome | LOOKUP `accept.loading` |
| emptyMiss | Không tìm thấy hồ sơ nghiệm thu. | EmptyChrome | ≥16 | empty | LOOKUP `accept.detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | 16 | secondary | `data-field=errorRetry` · re-GET |
| errorToast | Không tải được… | Toast | — | toast | LOOKUP `accept.loadError` (catch) |
| field.code | Mã | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `code` · **hide-null** |
| field.template | Mẫu | Text (RO) | 13 / ≥16 | `LinmDetailField` | `templateLabel \|\| templateType` · hide-null |
| field.route | Tuyến | Text (RO) | 13 / ≥16 | `LinmDetailField` | `route` · hide-null |
| field.km | KM | Text (RO) | 13 / ≥16 | `LinmDetailField` | `chainageKmOnly(chainageSpanText(kmFrom,kmTo), route)` · hide nếu empty |
| field.status | Trạng thái | Text (RO) | 13 / ≥16 | `LinmDetailField` | `status` · hide-null |
| field.result | Kết quả | Text (RO) | 13 / ≥16 | `LinmDetailField` | `resultCode` · hide-null |
| field.resultNote | Ghi chú kết quả | Text (RO) | 13 / ≥16 | `LinmDetailField` | `resultNote` · hide-null |
| field.inspectedAt | Ngày nghiệm thu | DateText (RO) | 13 / ≥16 | `LinmDetailField` | ICT display · hide empty/invalid |
| field.workStarted | Bắt đầu | DateText (RO) | 13 / ≥16 | `LinmDetailField` | `workStartedAt` |
| field.workEnded | Kết thúc | DateText (RO) | 13 / ≥16 | `LinmDetailField` | `workEndedAt` |
| field.assignee | Người nghiệm thu | Text (RO) | 13 / ≥16 | `LinmDetailField` | `assigneeName \|\| assigneeCode` |
| field.zone | Khu | Text (RO) | 13 / ≥16 | `LinmDetailField` | `zoneOrgCode \|\| vpOrgCode` |
| field.fieldInfo | Thông tin hiện trường | Text (RO) | 13 / ≥16 | `LinmDetailField` | `fieldInfo` |
| field.note | Ghi chú | Text (RO) | 13 / ≥16 | `LinmDetailField` | `note` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chi tiết nghiệm thu | Text | * | LOOKUP | |
| recordId | (path id) | PathParam | * | URL `:id` decode | thiếu → failed + empty · **không** GET |
| code | Mã | Text | | GET | hide-null |
| templateLabel / templateType | Mẫu | Text | | GET | label \|\| type |
| route | Tuyến | Text | | GET | |
| kmFrom / kmTo | KM | Text | | GET | chainage helper |
| status | Trạng thái | Text | | GET | |
| resultCode | Kết quả | Text | | GET | |
| resultNote | Ghi chú kết quả | Text | | GET | |
| inspectedAt | Ngày nghiệm thu | DateText | | GET | ICT |
| workStartedAt / workEndedAt | Bắt đầu / Kết thúc | DateText | | GET | |
| assigneeName / assigneeCode | Người nghiệm thu | Text | | GET | |
| zoneOrgCode / vpOrgCode | Khu | Text | | GET | |
| fieldInfo | Thông tin hiện trường | Text | | GET | |
| note | Ghi chú | Text | | GET | |
| empty / retry | … | EmptyChrome / Button | | null / 4xx | |
| loading | Đang tải… | Progress | | in-flight | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet detail · không segment. Entry từ list `cuc-nghiem-thu-danh-sach` row.

## § Demo dual

Cùng copy VN từ `ACCEPT_LOOKUP_STATIC` · cùng `data-testid=cuc-nghiem-thu-danh-sach-detail` / `#sc-cuc-nghiem-thu-danh-sach-detail` · cùng zone `PH-10` · cùng auth gate · cùng RO fields · hide-null. **Cấm** invent FAB Sửa / export / scores checklist / PhotoRow không có trên web AcceptDetail.

## § Filter / toolbar (sheet pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent filter bar |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Form write | **không** — page «Detail RO · cấm write» | **cấm** POST/PUT/DELETE trên slug |
| Grid Kind B | **không** | sheet fields only |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | RO · không edit vị trí trên AcceptDetail |
| Camera | n/a | media = field pack khác · **cấm** invent gallery |
| Offline | yes | fail GET → empty + toast · **cấm** fake NT-* |
| Map | n/a | `map: none` |
| Biometric | n/a | |
| Push | n/a | |
| token | **required** | guest → login `ACCEPT_LOGIN` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `ACCEPT_LOGIN` |
| Missing / empty `:id` | failed · empty `detailMiss` + retry · **không** GET |
| Appear (id đủ + token) | GET `patrol/nghiem-thu/{id}` · show fields hide-null |
| GET null / 404 | empty `detailMiss` + retry |
| 4xx/5xx / catch | toast `loadError` (hoặc message API) · empty + retry |
| Back | pop list `acceptListBase` (product hoặc twin theo pathname) |
| Twin route | cùng page body · slug `hoat-dong-nghiem-thu-danh-sach-detail` |

## UNCLEAR

**none** — AcceptDetailPage + URL-MAP + NghiemThuController GetById live · sheet RO P1 = fields trên page (không scores/media).

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-nghiem-thu-danh-sach-detail` / **sheet** |
| changeScope | `new_page` · **cấm** typed CRUD |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cuc-nghiem-thu-danh-sach-detail-bff-endpoints.md` · GET by id |
| Action tree | `cuc-nghiem-thu-danh-sach-detail-action-tree.md` |
| Real-data | `cuc-nghiem-thu-danh-sach-detail-real-data.md` |
| DoD | màn mở = GET thật theo `:id` · RO hide-null · empty/retry · auth gate |
| next | `/agent-po-mobile` · autoApprove ON · dual prototype · **cấm** start trong task này |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |
| note | Sheet RO only · twin pending_confirm · **cấm** gộp field nghiem-thu-detail edit |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:29:53.000Z |
| versionGate | ok |
| contentHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| ctxHash | sha256:313fdcda35f111bd+AcceptDetail+CTX-detail |
| demoHash | N/A |
| webCommit | c534c6d54c9cb47ac503542bb6d2afd819be692e |
| taskId | `task_29587222` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
