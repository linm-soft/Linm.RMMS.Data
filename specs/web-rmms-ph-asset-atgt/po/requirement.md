# PO — requirement — web-rmms-ph-asset-atgt

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-atgt` |
| title | Hệ thống ATGT (hub placeholder) |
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
| contentHash | `sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` |
| sourceFormReady | `no` |
| demo | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-asset-atgt` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-atgt` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Asset + Integration · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| prior | data_analy `confirmed` · control-hint + real-data §A+§B PASS (GAP documented) |
| writtenAt | `2026-11-14T07:00:00.000Z` |
| taskId | `task_36e010dd` |

## 1. Goal

Một nút trên hub Tài sản (phone Activity): giữ nhãn tờ «Hệ thống ATGT» + sub «(biển báo, hộ lan, ...)» + dòng «Chưa có màn hình.» và `data-placeholder="1"`. **Không** mở list Live P1 (thiếu mã `asset-types`). **Không** đụng sibling tiles.

## 2. changeScope / packKind

| | |
|--|--|
| changeScope | `edit_page` — bác packet `new_page` / MFE Asset desktop; đích = Mobile Activity hub |
| packKind | `list` (hub-only stub P1; list route deferred) |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout · **không** Kind B filter bar |
| phoneFrame | `max-width: 430px` · **cấm** native iOS/Android · **cấm** nhét phone vào MFE desktop |

## 3. Screens / zones

| id | route | AC |
|----|-------|-----|
| PH-00 | phone frame | ≤430px |
| PH-HUB | `/cuc/tai-san` | Tile `atgt` / LOOKUP `assetAtgt` · **giữ** `data-placeholder="1"` · **cấm** Nav/InAppLink P1 |
| PH-HUB-TWIN | `/hoat-dong/tai-san` | Cùng `AssetHubPage` · cùng 1 nút · cùng placeholder |
| PH-LIST | `/cuc/tai-san/he-thong-atgt` | **Out P1** deferred — chờ mã loại |
| PH-LIST-TWIN | `/hoat-dong/tai-san/he-thong-atgt` | **Out P1** deferred |
| PH-STD | `/web-rmms-ph-asset-atgt` | Alias review / Design prototype hub-focus |
| PH-AUTH | `/dang-nhap?next=` | Khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **Giữ mở** |

**Out (HARD):** road/bridge/tunnel/culvert/other/search siblings · invent PhAssetAtgt* · ERP filter bar · Web BFF · mock list · gán mã asset-types · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · nhầm `integration/road-routes` (ph-net) · nhầm Safety hub `/cuc/atgt`.

## 4. Inventory → AC (from data_analy)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.assetAtgt | Placeholder | LOOKUP `assetAtgt` · tile `atgt` · giữ `data-placeholder="1"` · không Nav |
| hub.assetAtgtSub | Text RO | LOOKUP `assetAtgtSub` giữ trên đúng nút |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» giữ |
| list.* | — | **N/A P1** — không mount / không bind |
| auth.gate | Navigate | `/dang-nhap?next=` khi cần |
| public.keep | — | không đổi gate `/cuc` + hotline |

**Catalog:** `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.

## 5. Grid / filter AC

| Rule | Status |
|------|--------|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone hub |
| filterBar Kind B | **N/A** |
| `{feature}-filter-bar.md` | **skip** |
| List Grid AC | **N/A P1** — no live list |
| Report AC | **N/A** |

## 6. API / data (PO scope)

| Item | Decision |
|------|----------|
| Live bind P1 | **none** · `sourceFormReady=no` |
| Cite only (no bind) | `GET …/integration/asset-types` · `GET …/asset/road-assets` |
| Write | **Out** — cấm POST/PUT/DELETE |
| Map | **none** |
| Mock / demo SSOT | **cấm** |
| Empty/error UX | toast · **cấm** `window.alert` (khi có surface lỗi sau này) |

## 7. Leave / DoD PO

| Check | Pass |
|-------|------|
| changeScope=`edit_page` · packKind=`list` confirmed | ✓ |
| 1 nút · giữ placeholder + LOOKUP keys | ✓ |
| Copy inventory + controlHint + real-data §A+§B | ✓ |
| No re-scan demo / crawl CTX (hash skip) | ✓ |
| Grid/filter N/A documented | ✓ |
| GAP type/list/DOMAIN-MAP → SA/BE (không block PO) | ✓ |
| Handoff Design zones PH-* · **cấm** fake list | ✓ |
| **Cấm** implement / e2e / start:std ở role này | ✓ |

## 8. Open → SA/BE (không AskQuestion PO)

| id | Issue |
|----|-------|
| GAP-PH-ASSET-TYPE-CODE | Chưa mã `asset-types` khớp «Hệ thống ATGT» · **cấm** gán P1 |
| GAP-PH-LIST-API | List `/he-thong-atgt` deferred · **cấm** invent controller |
| GAP-PH-DOMAIN-MAP | Chưa row DOMAIN-MAP slug · SA khi Live sẵn |
| NOTE-≠-PH-NET · NOTE-≠-SAFETY-HUB · NOTE-SIBLING | Giữ scope 1 nút |

## 9. Handoff Design

- Phone 430 · zones PH-HUB / TWIN / STD · prototype + `reviewUrl` hub card placeholder
- **Cấm** fake list data / mock rows trên PH-LIST
- Nhãn từ LOOKUP keys · không hardcode VN
- Twin hub cùng visual 1 nút
- filterBar Kind B: N/A

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T07:00:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
