# PO — requirement — web-rmms-ph-asset-culvert

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-culvert` |
| title | Cống (hub placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:90887af7f8d6bca1abfb72d134d6028d71bb0783580c98efc656e699796559f1` |
| demo | **N/A** |
| sourceFormReady | `no` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` only) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-asset-culvert` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-culvert` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Asset + Integration · **cấm ERP.*** |
| bff | Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |
| writtenAt | `2026-11-14T06:30:00.000Z` |
| taskId | `task_81e50e31` |

> PO chốt DoD + AC từ control-hint + real-data (§A+§B). **Không** re-scan demo. Design chốt prototype + reviewUrl. SA chốt DOMAIN-MAP / mã loại khi sẵn.

## 1. Goal

Một nút trên hub tài sản phone (Activity): tile `culvert` / LOOKUP `assetCulvert` «Cống». Nguồn chưa đủ mã `asset-types` khớp tờ → **giữ** `data-placeholder="1"` + dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» · **cấm** Nav / mở list P1. Twin hub cùng 1 nút. Alias review `mfeStdRoute` = hub-focus stub.

## 2. changeScope = `edit_page`

| | |
|--|--|
| In | Sửa hub hiện có `AssetHubPage` · tile `culvert` · nhãn LOOKUP · giữ placeholder |
| Out / bác | Packet `new_page` · MFE Asset desktop · invent page/controller · native iOS/Android |
| formPattern | Mobile hub placeholder card · **N/A** ERP Modal/Slideout · **N/A** Kind B filter bar |

## 3. Screens / zones

| id | route | AC surface |
|----|-------|------------|
| PH-00 | phone frame | `max-width: 430px` · **cấm** nhét phone vào MFE desktop |
| PH-HUB | `/cuc/tai-san` | tile `culvert` / `assetCulvert` · **giữ** `data-placeholder="1"` · **giữ** dòng `placeholder` · **cấm** InAppLink/Nav P1 |
| PH-HUB-TWIN | `/hoat-dong/tai-san` | cùng `AssetHubPage` · cùng 1 nút · cùng rule placeholder |
| PH-LIST | `/cuc/tai-san/cong` | **deferred P1** · chưa mount |
| PH-LIST-TWIN | `/hoat-dong/tai-san/cong` | **deferred P1** |
| PH-STD | `/web-rmms-ph-asset-culvert` | alias review · hub-focus / Design prototype |
| PH-AUTH | `/dang-nhap?next=<path>` | khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** (hub `/cuc/tai-san` public cite) |

## 4. Inventory AC (từ analy)

| uiField | controlHint | DoD |
|---------|-------------|-----|
| hub.assetCulvert | Placeholder | LOOKUP `assetCulvert` · tile `culvert` · **giữ** `data-placeholder="1"` · **cấm** Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` · **giữ** trên đúng nút này · **cấm** hardcode VN mới |
| list.* | — | **N/A P1** — no Live GET bind · no mock list |
| auth.gate | Navigate | `/dang-nhap?next=` khi cần |
| public.keep | — | không đổi gate `/cuc` + hotline |

**Catalog:** `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC · **cấm** hardcode nhãn VN mới trên JSX.

## 5. Grid / List / Report AC

| Rule | Verdict |
|------|---------|
| packKind | `list` (confirm) — Live list **deferred** vì GAP mã loại |
| DES-GRID / LinErpListFilterBar Kind B | **N/A** — phone hub · không Kind B |
| `{feature}-filter-bar.md` | **skip** |
| Report AC | **N/A** — không report |
| Empty / error | toast · **cấm** `window.alert` (khi có surface Live sau này) |

## 6. API / data (PO scope)

| Item | Rule |
|------|------|
| Live bind P1 | **none** · `sourceFormReady=no` |
| Cite only (không bind) | `GET …/integration/asset-types` · `GET …/asset/road-assets` |
| Write | **Out** — cấm POST/PUT/DELETE |
| BFF | Mobile only · **cấm** Web BFF client · **cấm ERP.*** |
| ≠ ph-net | **cấm** bind `integration/road-routes` trên slug này |

## 7. Leave / Out (HARD)

- Sibling tiles: road · bridge · tunnel · atgt · other · search
- Nav / mount PH-LIST trước khi SA chốt mã `asset-types`
- Gán / invent mã loại «Cống» · invent `PhAssetCulvert*` controller
- Mock list / demo HTML / JPEG tờ làm nền SSOT
- ERP.* · Web BFF · native · browser MapService
- Route cũ: `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`
- GPS bắt buộc · map surface trên slug

## 8. GAP (handoff SA/BE — không block PO DoR)

| id | Issue | Owner |
|----|-------|-------|
| GAP-PH-ASSET-TYPE-CODE | chưa mã `asset-types` khớp «Cống» | SA/BE |
| GAP-PH-LIST-API | list `/cong` deferred · nearest road-assets khi có mã | SA/BE · **cấm** invent P1 |
| GAP-PH-DOMAIN-MAP | chưa row slug trên DOMAIN-MAP | SA khi Live sẵn |
| NOTE-≠-PH-NET · NOTE-SIBLING · NOTE-SCOPE | scope / peer / 1 nút | Design/Dev giữ |

## 9. DoD PO → Design

- [x] changeScope=`edit_page` · packKind=`list` confirm
- [x] 1 nút · giữ placeholder + LOOKUP · no Live list P1
- [x] Screens PH-* · Leave sibling/Nav/ERP/mock
- [x] Grid/filter Kind B = N/A · no demo rescan
- [x] Auth next= · public keep
- [x] GAP documented · autoApprove ON → Design pending
- [ ] Design: Phone 430 · zones PH-* · prototype + reviewUrl hub card · **cấm** fake list data

## 10. Handoff

| Role | Dùng |
|------|------|
| Design | Phone 430 · PH-HUB(+TWIN) focus · reviewUrl · **cấm** fake list · giữ placeholder visual |
| SA | không invent controller · DOMAIN-MAP khi có mã · cite Asset+Integration |
| TL/Dev | **không** wire Nav/list · **không** sibling · auth next · public keep |
| QA | scenarios placeholder hub · e2e chỉ `/agent-qa*` |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:90887af7f8d6bca1abfb72d134d6028d71bb0783580c98efc656e699796559f1` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T06:30:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
