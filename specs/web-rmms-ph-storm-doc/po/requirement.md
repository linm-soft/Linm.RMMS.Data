# PO requirement — web-rmms-ph-storm-doc

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-doc` |
| title | Văn bản chỉ đạo — hub giữ placeholder (GAP API) |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` |
| writtenAt | `2026-11-14T17:53:17.782Z` |
| taskId | `task_844e1b13` |
| demo | **N/A** |
| sourceFormReady | `no` |
| formPattern | Mobile hub placeholder card · **không** ERP Kind B · **không** write · **không** list mount P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · phone `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/official-docs` (≠ storm-doc) · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` |
| mfeStdRoute | `/web-rmms-ph-storm-doc` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/van-ban` **deferred** |
| hubRoute | `/cuc/thien-tai` |
| twinHub | `/hoat-dong/thien-tai` · list twin **deferred** |
| prior | data_analy `confirmed` · control-hint + real-data §A+§B · hash skip · **cấm** re-scan demo |

## 1. Goal

Giữ **1 nút** Văn bản chỉ đạo trên hub `/cuc/thien-tai` (LOOKUP `stormDoc` + `stormDocSub`) ở trạng thái placeholder: `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **không** Nav · **không** mount `/cuc/thien-tai/van-ban` P1. Twin `/hoat-dong/thien-tai` cùng pattern nếu hàng có. **Cấm** đụng sibling `forecast` / `work` / `result`. **Cấm** bind `GET report/official-docs` như VB chỉ đạo thiên tai. **Cấm** invent StormDoc* · POST/PUT/DELETE.

## 2. changeScope / packKind (confirm)

| | |
|--|--|
| changeScope | **`edit_page`** — packet `new_page` + Asset cwd = sai · Delta+CTX+STATUS+analy = Mobile edit |
| packKind | **`list`** — Grid AC hub-placeholder (list Live **deferred**) · filterBar Kind B = **N/A** |
| master | no demo · **cấm** demo-json / mock SSOT / JPEG nền · `sourceFormReady=no` |

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame | `max-width: 430px` · **cấm** native · **cấm** desktop MFE layout |
| PH-HUB | `/cuc/thien-tai` | `StormHubPage` · row `doc` · giữ `stormDoc`/`stormDocSub` · giữ placeholder + `data-placeholder="1"` · **không** `to` / Nav |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | cùng `StormHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/thien-tai/van-ban` | **deferred** · **cấm** mount P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/van-ban` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-doc` | alias review · hub-focus / Design prototype stub |
| PH-AUTH | `/dang-nhap?next=<path>` | chưa token → replace khi surface cần auth |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `forecast`/`work`/`result` · invent StormDoc* · ERP filter bar · GPS · mock list · bind official-docs as storm-doc · bare `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` từ hub · Web BFF client · POST/PUT/DELETE · mở PH-LIST trước API.

## 4. Grid AC (list · phone · hub-placeholder)

| AC | Given | When | Then |
|----|-------|------|------|
| G1 | Auth (hoặc public hub) | mở `/cuc/thien-tai` | row `doc` hiện · LOOKUP `stormDoc` + `stormDocSub` |
| G2 | hub loaded | quan sát hàng `doc` | `data-placeholder="1"` · dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» **giữ** |
| G3 | hub | tap `doc` | **không** Nav · **không** đổi route sang `/van-ban` |
| G4 | twin hub (nếu có hàng) | cùng assert | giữ placeholder · **không** Nav |
| G5 | chưa token · surface cần auth | vào route cần gate | replace `/dang-nhap?next=` path |
| G6 | labels | render | `useFormOptions('web-rmms-activity')` · **cấm** hardcode VN mới |
| G7 | P1 | Dev implement | **không** mount PH-LIST / PH-LIST-TWIN |
| G8 | nearest API cite | bất kỳ | **cấm** Live bind `GET …/report/official-docs` as storm-doc |
| G9 | sibling | hàng `forecast`/`work`/`result` | **không đụng** (peer storm-* tasks) |
| G10 | public | `/cuc` + hotline | gate **không** đổi |

**Report AC:** N/A — packKind `list`.  
**filterBar / DES-GRID-*:** N/A — phone hub · **không** Kind B · `{feature}-filter-bar.md` skip.

## 5. Live bind (cite analy §B)

| uiField | controlHint | Live |
|---------|-------------|------|
| hub.doc | Placeholder | **giữ** `data-placeholder="1"` · **không** route · LOOKUP `stormDoc`/`stormDocSub` |
| hub.placeholder | Text RO | **giữ** «Chưa có màn hình.» LOOKUP `placeholder` |
| hub.forecast / work / result | — | **OUT** · sibling |
| list.* | — | **none P1** · deferred |
| auth.gate | Navigate | `/dang-nhap?next=` khi cần |

**Live path (HARD):** **none** trên slug này P1 · `sourceFormReady=no`.  
**Nearest (cite only — không bind):** `GET api/v1/report/official-docs` · Mobile proxy `GET mobile-bff/api/v1/report/official-docs` · Web BFF cite only (**cấm** client MFE Mobile).

## 6. Labels / catalog

- `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — keys `stormDoc` · `stormDocSub` · `placeholder`
- **Cấm** hardcode VN mới trên JSX
- Empty/error toast khi có surface Live sau này · **cấm** `window.alert` (P1 không có list)

## 7. Auth / public

| Rule | DoD |
|------|-----|
| Auth gate | chưa token → replace login `next=<product path>` khi surface cần auth |
| Public keep | `/cuc` + `/cuc/duong-day-nong` không đổi gate |
| Session | cite Auth profile opt · **cấm** invent user API |

## 8. Leave / out of scope (P1)

| Leave | Owner |
|-------|-------|
| GAP-PH-STORM-DOC-API — không API văn bản chỉ đạo thiên tai · giữ placeholder | SA/BE khi có surface đúng |
| GAP-PH-DOMAIN-MAP — chưa row slug `web-rmms-ph-storm-doc` | SA khi có API · **cấm** map official-docs=storm-doc |
| GAP-PH-ROUTE-ALIAS — product list deferred vs alias `/web-rmms-ph-storm-doc` | Design hub-focus · Dev **không** mount list P1 |
| NOTE-SCOPE — packet `new_page` + Asset cwd | **bác** · giữ `edit_page` Mobile |
| NOTE-PEER-SIBLING — hàng `forecast`/`work`/`result` | **out** · peer tasks |
| NOTE-NEAR-OFFICIAL — `GET report/official-docs` | cite only · công văn chung ≠ VB chỉ đạo TT · **cấm** Live bind |
| NOTE-OLD-ROUTE — bare legacy activity routes từ hub | **cấm** |
| Map / Gis / Web BFF / native / write / mock list | **out** |

## 9. DoD PO → Design

- [x] packKind=`list` · changeScope=`edit_page` confirm
- [x] Screens PH-* + Grid AC G1–G10 (hub-placeholder · list deferred)
- [x] Report AC N/A · filterBar Kind B N/A · GPS out
- [x] Live bind none P1 · cite nearest official-docs ≠ storm-doc · `sourceFormReady=no`
- [x] Leave GAP + sibling out · 1 nút only
- [x] Labels LOOKUP `stormDoc`/`stormDocSub`/`placeholder`
- [x] Auth `next=` · public `/cuc`+hotline keep
- [x] Handoff Design: phone 430 · zones PH-* · prototype+reviewUrl hub-focus · **cấm** list mock · sheet path cite only

## 10. Handoff Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` + prototype + reviewUrl |
| zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-STD · PH-AUTH · PH-PUBLIC |
| sheet cite | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only · **cấm** JPEG nền app) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| HARD | hub placeholder only · **không** wire Nav · **không** mount `/van-ban` · **không** đụng sibling |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T17:53:17.782Z` · `changeScope=edit_page` · `sourceFormReady=no` · `taskId=task_844e1b13`
