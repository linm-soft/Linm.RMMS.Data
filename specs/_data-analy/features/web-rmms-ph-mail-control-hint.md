# Data-analy — controlHint — web-rmms-ph-mail

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-mail` |
| title | Gửi phản ánh, kiến nghị |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` |
| analyzedAt | `2026-11-14T05:43:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-mail-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Integration** (`citizen` / public incidents) · cite Incident peer · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-mail` |
| mfeStdRoute | `/web-rmms-ph-mail` |
| productRoute | `/cuc/kien-nghi` |
| taskId | `task_c0b93534` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** master form write P1 · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page`+Asset = **sai** → **`edit_page`** Mobile.  
> **Cấm** route cũ `/phan-anh` cho nút này · **≠** FieldReflect · **≠** `/kien-nghi` patrol petitions (mobile-d).

## § Delta Current vs New (edit_page HARD)

| | Current (shipped MFE) | New (this task) |
|--|----------------------|-----------------|
| changeScope | layout hub · mail CTA | `edit_page` · AutocodeTask `task_c0b93534` |
| Hub CTA | `HotlinePage` `data-field="mail"` · copy `mail` · `to={publicCucPaths.mail}` = **`/phan-anh`** | Giữ nhãn `mail` · **đổi** product → `/cuc/kien-nghi` · **cấm** giữ `/phan-anh` |
| wait | LOOKUP `wait` = «Chưa có màn hình.» · không gắn dưới CTA mail hiện tại | **Không** hiện `wait` trên hàng đã wire · **cấm** gắn lại |
| List | chưa mount `/cuc/kien-nghi` | List(+detail RO) Live · alias std `/web-rmms-ph-mail` |
| Auth | hub hotline public | chưa token → replace `/dang-nhap?next=/cuc/kien-nghi` · **giữ mở** `/cuc` + `/cuc/duong-day-nong` |
| `/hoat-dong` | không có nút mail | **no-op** · **cấm** thêm |
| Write | — | P1 **RO list** · POST cite Live · **không** ship create form nếu Design chưa zone |

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-mail.md` | this run · `0894499d…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-mail · Gửi phản ánh, kiến nghị |
| Parent | `docs/context/features/web-rmms-layout.md` | hot.mail placeholder history |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | mail → Incident + public |
| Peer | `docs/context/features/citizen.md` · `web-rmms-field-reflect.md` | citizen list/create · **cấm** reuse `/phan-anh` |
| MFE | `WebRmmsCucPublic/HotlinePage.tsx` · `paths.ts` · `lookupStatic.ts` | Current wrong `/phan-anh` |
| DOMAIN-MAP | Integration `citizen` · Incident peer | **GAP** slug `web-rmms-ph-mail` |
| BFF | Mobile.Bff `mobile-bff/api/v1` | **GAP** forward citizen/public nếu thiếu |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/duong-day-nong` | CTA `mail` · Nav → list · **không** `wait` · **cấm** `/phan-anh` |
| PH-01 | `/cuc/kien-nghi` top | back → hotline · title = copy `mail` |
| PH-02 | search | Text/Search · query `search` reload GET |
| PH-03 | list | rows TrackingCode/Type/Status/ReportedAt (+ Road) |
| PH-04 | empty/error | empty copy · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail optional |
| PH-10 | `/cuc/kien-nghi/:id` | RO detail · back → list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/kien-nghi` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** `/hoat-dong` mail row · sibling placeholders · `/phan-anh` wire · patrol `/kien-nghi` (mobile-d) · invent PhMail* · ERP filter bar · native · Web BFF client.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hubMail | PH-HUB | Button/Nav | LOOKUP `mail` · → `/cuc/kien-nghi` · **cấm** `wait` · **cấm** `/phan-anh` |
| navBack | PH-01 | Button/Nav | → `/cuc/duong-day-nong` |
| pageTitle | PH-01 | Text RO | copy `mail` |
| search | PH-02 | Text/Search | server `search` |
| listRow | PH-03 | ListRow | TrackingCode · IncidentType · Status · ReportedAt · Road |
| pager | PH-03 | Pager | `page`/`pageSize` |
| emptyState | PH-04 | Empty | LOOKUP / feature catalog key |
| errorRetry | PH-04 | Button | reload GET |
| rowTap | PH-05 | Button/Nav | → `/:id` |
| detail.* | PH-10 | Text RO | DTO RO fields (PII mask SA) |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate hotline/home |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box · **cấm** multi-field ERP filter bar |

## GPS

| Màn | Rule |
|-----|------|
| PH-* list/detail | **không** bắt GPS P1 |
| Create (P2/Design) | cite device / public Lat·Lng · **cấm** fake |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-MAIL-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-mail` | SA thêm · Integration `citizen` · cite Incident · Mobile MFE · **cấm** invent PhMail* |
| GAP-PH-MAIL-BFF | Mobile.Bff chưa thấy forward `citizen-incidents` / `public/incidents` | SA/Dev: forward Live · **cấm** Web BFF client |
| GAP-PH-MAIL-ROUTE-ALIAS | product `/cuc/kien-nghi` vs alias `/web-rmms-ph-mail` vs patrol `/kien-nghi` | Design/Dev: CucPublic product path · **không** đụng mobile-d petitions |
| NOTE-HOAT-DONG | `/hoat-dong` không có nút mail | **no-op** · cấm thêm |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+STATUS+code = `edit_page` · Mobile |
| NOTE-WRITE | CTX cấm POST đến khi real-data cite | real-data §B cite Live · **P1 ship = list RO** · create = Design zone / P2 |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · DoD list RO Live · giữ `mail` · public `/cuc`+hotline · **cấm** `/phan-anh` |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP Integration citizen · Mobile.Bff forward · **cấm** invent PhMail* · P1 RO only |
| TL/Dev | wire HotlinePage paths · new list(+detail) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T05:43:00.000Z` · `changeScope=edit_page`
