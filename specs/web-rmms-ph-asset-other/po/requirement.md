# PO — requirement — web-rmms-ph-asset-other

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-other` |
| title | Tài sản khác |
| packKind | `list` |
| changeScope | `edit_page` |
| role | `po` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` |
| demo | **N/A** |
| sourceFormReady | `no` |
| prior | data_analy `confirmed` · control-hint + real-data §A+§B |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Asset / Integration · **cấm ERP.*** |
| bff | Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-asset-other` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-other` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/khac` **deferred** |
| twinHub | `/hoat-dong/tai-san` · list twin **deferred** |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout · **không** Kind B filter |
| writtenAt | `2026-11-14T07:22:12.000Z` |
| taskId | `task_7e9b6c87` |

> PO chốt scope + AC + Leave. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP / mã loại khi sẵn. **Cấm** re-scan demo · **cấm** invent API.

## 1. Goal

Một nút hub «Tài sản khác» (`tile other` / LOOKUP `assetOther`): **giữ** nhãn tờ + `assetOtherSub` + dòng «Chưa có màn hình.» + `data-placeholder="1"`. Nguồn chưa đủ mã `asset-types` → **không** mở list · **không** Nav · **không** Live bind P1.

## 2. changeScope = `edit_page`

| | |
|--|--|
| In | Sửa hành vi/meta nút hiện có trên `AssetHubPage` (Activity) hub `/cuc/tai-san` + twin `/hoat-dong/tai-san` |
| Out packet sai | `new_page` / MFE Asset desktop — **bác** (NOTE-SCOPE) |
| 1 nút | Chỉ tile `other` · **cấm** đụng road/bridge/tunnel/culvert/atgt/search |

## 3. Screens / zones

| id | route | AC surface |
|----|-------|------------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/tai-san` | tile `other` · LOOKUP `assetOther`+`assetOtherSub`+`placeholder` · giữ `data-placeholder="1"` · **không** Nav |
| PH-HUB-TWIN | `/hoat-dong/tai-san` | cùng 1 nút / cùng hành vi |
| PH-LIST | `/cuc/tai-san/khac` | **deferred P1** — chưa mount |
| PH-LIST-TWIN | `/hoat-dong/tai-san/khac` | **deferred P1** |
| PH-STD | `/web-rmms-ph-asset-other` | alias review · hub-focus / Design prototype |
| PH-AUTH | `/dang-nhap?next=` | khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

## 4. Inventory → AC (controlHint)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.assetOther | Placeholder | Nhãn LOOKUP `assetOther` · `data-placeholder="1"` · **không** InAppLink/Nav P1 |
| hub.assetOtherSub | Text RO | Giữ «(bến, tránh, kè, ...)» trên đúng nút |
| hub.placeholder | Text RO | Giữ «Chưa có màn hình.» trên đúng nút |
| list.* | — | **N/A P1** |
| auth.gate | Navigate | `/dang-nhap?next=` khi cần |
| public.keep | — | không đổi gate `/cuc`+hotline |

**Catalog:** `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.

## 5. Grid / List AC (`packKind=list`)

| Rule | Verdict |
|------|---------|
| DES-GRID / LinErpListFilterBar Kind B | **N/A** — phone hub · không master list P1 |
| `{feature}-filter-bar.md` | **skip** |
| Live list columns / sort / page | **N/A P1** — PH-LIST deferred |
| Empty / error list | **N/A P1** |
| Placeholder DoD (hub) | PASS khi giữ placeholder + nhãn tờ + sub · không Nav · không mock list |

## 6. Data / API (PO constraints)

| Item | Rule |
|------|------|
| Live bind P1 | **none** · `sourceFormReady=no` |
| Cite only | `GET …/integration/asset-types` · `GET …/asset/road-assets` |
| Write | **Out** — cấm POST/PUT/DELETE |
| Mock / demo SSOT | **cấm** |
| ≠ ph-net | **cấm** bind `integration/road-routes` |
| BFF | Mobile only · **cấm** Web BFF client · **cấm ERP.*** |

## 7. Leave / Out (HARD)

- Sibling placeholders · Nav → `/khac` · mount PH-LIST trước mã loại
- Gán / invent mã `asset-types` · invent PhAssetOther*Controller
- ERP filter bar · native iOS/Android · phone trong MFE desktop
- Route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`
- Fake list data trên Design review · GPS bắt buộc · map surface trên slug
- Re-scan demo / crawl CTX (hash skip) — **GAP-PO-DEMO-RESCAN-01**

## 8. Open → SA/BE (không block PO DoR)

| id | Action |
|----|--------|
| GAP-PH-ASSET-TYPE-CODE | SA/BE chốt mã khớp «Tài sản khác» · **cấm** gán P1 |
| GAP-PH-LIST-API | Mở list khi có mã · **cấm** invent controller P1 |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row khi Live sẵn |
| NOTE-META | Dev meta-only `zone`/`feature`/`focus` · **không** đổi hành vi / Nav |

## 9. Handoff Design

- Phone 430 · zones PH-* · prototype + **reviewUrl** hub card (tile `other` placeholder)
- **Cấm** fake list · **cấm** Kind B filter bar trên hub
- control-map từ inventory §4 · nhãn LOOKUP keys only

## 10. packKind confirm

`packKind=list` · P1 = hub placeholder edit · list AC deferred · filterBar N/A · e2eQa queued `/agent-qa*` only.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` · `rulesVersion=2026.11.14.4` · `changeScope=edit_page` · `sourceFormReady=no` · `writtenAt=2026-11-14T07:22:12.000Z`
