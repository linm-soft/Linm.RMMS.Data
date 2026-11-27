# PO — Requirement — web-rmms-ph-mail

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-mail` |
| title | Gửi phản ánh, kiến nghị |
| role | `po` |
| status | `done` |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| demo | **N/A** |
| formPattern | Mobile List(+Detail RO) · **không** ERP Kind B · **không** master write P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-mail` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-mail` |
| productRoute | `/cuc/kien-nghi` |
| phoneFrame | `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Integration `citizen` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` · `:5202` |
| analyHash | `sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| taskId | `task_4174023a` |
| priorAnalyTask | `task_c0b93534` |
| writtenAt | `2026-11-14T05:49:22.715Z` |
| autoApprove | ON |

> Analy reuse HARD: hash skip · **cấm** re-scan demo · inventory + controlHint + real-data §A+§B từ `_data-analy`.  
> Labels: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — **cấm** hardcode VN mới.  
> **≠** FieldReflect `/phan-anh` · **≠** patrol `/kien-nghi` (mobile-d).

## 1. Goal

Wire **1 nút** hub hotline `mail` → danh sách kiến nghị Live (RO) trên phone CucPublic.

| In | Out |
|----|-----|
| Đổi `publicCucPaths.mail` → `/cuc/kien-nghi` · giữ label LOOKUP `mail` · **không** `wait` | Giữ `/phan-anh` · thêm nút placeholder khác · `/hoat-dong` invent mail |
| List(+detail RO) Live `GET …/citizen-incidents` (+ `{id}`) · alias std `/web-rmms-ph-mail` | Mock list · invent PhMail* · ERP filter bar · Web BFF client |
| Auth: chưa token → `/dang-nhap?next=/cuc/kien-nghi` · **giữ mở** `/cuc` + `/cuc/duong-day-nong` | Gate hotline/home · native iOS/Android · phone vào MFE desktop |
| Cite POST public/citizen create · P1 **ship RO only** | Ship create form P1 nếu Design chưa zone |

## 2. changeScope confirm

`changeScope=edit_page` — packet `new_page`+Asset = **sai** (NOTE-SCOPE). Delta: hub CTA path + mount list/detail RO. Master = no demo.

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame | ≤430px |
| PH-HUB | `/cuc/duong-day-nong` | CTA `data-field="mail"` · copy `mail` · Nav → `/cuc/kien-nghi` · **cấm** `wait` · **cấm** `/phan-anh` |
| PH-01 | `/cuc/kien-nghi` | back → hotline · title = copy `mail` |
| PH-02 | search | Text/Search · query `search` → reload GET |
| PH-03 | list | rows: TrackingCode · IncidentType · Status · ReportedAt · Road(+code) · pager `page`/`pageSize` |
| PH-04 | empty/error | empty LOOKUP · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → `/:id` (optional detail) |
| PH-10 | `/cuc/kien-nghi/:id` | DTO RO · back → list · PII mask per SA |
| PH-AUTH | login gate | replace `/dang-nhap?next=/cuc/kien-nghi` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** — không đổi gate |

**Out zones:** `/hoat-dong` mail · sibling placeholders · `/phan-anh` wire · patrol `/kien-nghi` · invent create UI P1 · map engine P1 · GPS bắt buộc P1.

Sheet ref (ids only): `docs/img/layout/home-support.jpg` · `layout-10-11.jpg`.

## 4. Grid / List AC (packKind=list)

| AC | Rule |
|----|------|
| AC-L1 | Phone list · **không** LinErpListFilterBar / DES-GRID-* / Kind B |
| AC-L2 | Single search box · server `search` · **cấm** multi-field ERP filter bar |
| AC-L3 | Rows bind Live DTO: TrackingCode · IncidentType · Status · ReportedAt · Road |
| AC-L4 | Pager `page`/`pageSize` · empty + error toast retry |
| AC-L5 | Detail RO optional · GET `{id}` · **cấm** invent fields |
| AC-L6 | filterBar = **N/A** (confirm) |

## 5. Auth / Public AC

| AC | Rule |
|----|------|
| AC-A1 | List/detail cần session · thiếu → replace login `next=/cuc/kien-nghi` |
| AC-A2 | `/cuc` + `/cuc/duong-day-nong` **giữ mở** |
| AC-A3 | **Cấm** silent ok khi API fail |

## 6. Data / API (cite Live — P1 ship RO)

| Method | Path | P1 |
|--------|------|-----|
| GET | `mobile-bff/api/v1/integration/citizen-incidents` | **ship** list |
| GET | `…/citizen-incidents/{id}` | **ship** detail RO |
| POST | `public/incidents` · `integration/citizen-incidents` | **cite only** — Design zone / P2 |
| GET | `public/incidents/{trackingCode}` | cite / optional |
| GET | `integration/asset-types` | cite peer · optional |

Query cite: `search` · `status` · `road` · `page` · `pageSize`.  
**Cấm** invent PhMail domain/controller · **cấm** ERP.* · **cấm** mock SSOT khi BFF GET có · **cấm** Web BFF base client.

## 7. Leave (HARD)

- **Cấm** re-scan demo / crawl CTX (hash skip).
- **Cấm** route CTA → `/phan-anh` · reuse FieldReflect page cho nút này.
- **Cấm** đụng patrol `/kien-nghi` (mobile-d petitions).
- **Cấm** thêm mail trên `/hoat-dong` (NOTE-HOAT-DONG no-op).
- **Cấm** hiện `wait` trên hàng đã wire.
- **Cấm** hardcode VN · invent PhMail* · ERP Kind B · GPS fake · browser MapService P1.
- **Cấm** ship POST create UI trước Design zone.
- Open → SA/Dev: GAP-PH-MAIL-DOMAIN-MAP · GAP-PH-MAIL-BFF · GAP-PH-MAIL-ROUTE-ALIAS.

## 8. DoD (PO → Design)

1. `changeScope=edit_page` · `packKind=list` confirmed.
2. 1 nút only · zones PH-* id đủ · Grid AC-L1…L6.
3. Live list RO DoD · auth next · public keep.
4. Analy inventory copied · hash match · no demo rescan.
5. Handoff Design: phone 430 · prototype + reviewUrl · hub→list · control-map từ controlHint.
6. Compact `handoff/po-compact.md` ≤5KB written.

## 9. Handoff Design

| Item | Value |
|------|-------|
| zones | PH-00 … PH-10 · PH-AUTH · PH-PUBLIC |
| controlHint | hubMail Button/Nav · search Text · listRow · pager · empty · detail Text RO |
| reviewUrl | Design chốt |
| prototype | phone 430 · sheet home-support / layout-10-11 |
| out | Kind B · create form P1 · `/phan-anh` · `/hoat-dong` mail |

## 10. Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `workflowVersion=2026.09.19.02` · `rulesVersion=2026.09.25.2` · `contentHash=sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` · `changeScope=edit_page` · `packKind=list` · `writtenAt=2026-11-14T05:49:22.715Z` · `versionGate=ok`
