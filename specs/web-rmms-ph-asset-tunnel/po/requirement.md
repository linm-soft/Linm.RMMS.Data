# PO — requirement — web-rmms-ph-asset-tunnel

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-tunnel` |
| title | Hầm (hub placeholder) |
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
| contentHash | `sha256:fd468497e5a6e25afa78b3fb9dff4bb12055d07e5a482130b016da49c52f8450` |
| demo | **N/A** |
| sourceFormReady | `no` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout · **không** Kind B filter bar |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-asset-tunnel` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-tunnel` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Asset + Integration · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| productRoute | hub `/cuc/tai-san` · twin `/hoat-dong/tai-san` · list `/cuc/tai-san/ham` **deferred** |
| taskId | `task_aa9273ef` |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |
| writtenAt | `2026-11-14T06:10:00.000Z` |

> Analy hash-skip · **cấm** re-scan demo. Inventory + controlHint + real-data §A+§B = SSOT. Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP / mã loại khi sẵn.

## 1. Goal (1 nút)

Giữ đúng **một** tile hub «Hầm» (`tunnel` / LOOKUP `assetTunnel`) trên Activity `AssetHubPage` — **giữ** `data-placeholder="1"` + dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» vì **chưa** mã `asset-types` khớp tờ (`sourceFormReady=no`).

| In | Out |
|----|-----|
| Phone frame ≤430 · edit_page · 1 nút Hầm | Sibling tiles (road/bridge/culvert/atgt/other/search) |
| Giữ nhãn LOOKUP · giữ placeholder · không Nav list | Mở `/cuc/tai-san/ham` · mock list · gán mã loại |
| Auth `next=` · public `/cuc` + hotline | invent PhAssetTunnel* · ERP.* · Web BFF · native |
| Alias review `/web-rmms-ph-asset-tunnel` hub-focus | POST/PUT/DELETE · nhầm `road-routes` (ph-net) |
| packet `new_page`/MFE Asset | **bác** → `edit_page` Mobile Activity |

## 2. Screens / zones

| id | route | AC surface |
|----|-------|------------|
| PH-00 | phone | `max-width: 430px` |
| PH-HUB | `/cuc/tai-san` | tile `tunnel`/`assetTunnel` · placeholder giữ |
| PH-HUB-TWIN | `/hoat-dong/tai-san` | cùng 1 nút · cùng rule |
| PH-LIST | `/cuc/tai-san/ham` | **deferred P1** — không mount |
| PH-LIST-TWIN | `/hoat-dong/tai-san/ham` | **deferred P1** |
| PH-STD | `/web-rmms-ph-asset-tunnel` | Design review / hub stub |
| PH-AUTH | `/dang-nhap?next=` | khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

## 3. Control inventory (PO confirm)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.assetTunnel | Placeholder card | LOOKUP `assetTunnel` · `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` giữ trên đúng nút |
| list.* | — | **N/A P1** |
| auth.gate | Navigate | login `next=` |
| public.keep | — | không đổi gate |

**Nhãn:** `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.  
**Empty/error (khi có Live sau):** toast · **cấm** `window.alert`.

## 4. Acceptance — packKind `list`

### 4.1 Placeholder DoD (P1 — thay Grid Live)

| # | Criterion | Pass |
|---|-----------|------|
| AC-P1 | Đúng 1 nút Hầm trên PH-HUB + TWIN · không đụng sibling | phải |
| AC-P2 | Nhãn `assetTunnel` + dòng `placeholder` từ LOOKUP | phải |
| AC-P3 | `data-placeholder="1"` giữ · **không** Nav → list | phải |
| AC-P4 | Không mount PH-LIST / twin list | phải |
| AC-P5 | Không Live GET bind · không mock list SSOT | phải |
| AC-P6 | Phone ≤430 · không desktop filterBar Kind B trên hub | phải |
| AC-P7 | Auth next= khi cần · PUBLIC `/cuc`+hotline giữ | phải |
| AC-P8 | **cấm** ERP.* · Web BFF client · native · write APIs | phải |

### 4.2 Grid / filter AC (DES-GRID / Kind B)

| | |
|--|--|
| LinErpListFilterBar · DES-GRID-* · `{feature}-filter-bar.md` | **N/A** — phone hub · không Kind B · list deferred |
| Live list columns / sort / page | **Out P1** — chờ GAP-PH-ASSET-TYPE-CODE |

### 4.3 Leave (Out)

- Sibling placeholders · invent type code «Hầm» · invent controller  
- Bind `GET …/asset/road-assets?type=<invented>` · `integration/road-routes`  
- Route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`  
- Fake list trên prototype · demo HTML / JPEG nền  
- Card/dashboard clutter ngoài 1 tile focus Design

## 5. API / data (cite only — no Live P1)

| Surface | Path | PO rule |
|---------|------|---------|
| Catalog near | `GET mobile-bff/api/v1/integration/asset-types` | cite · **cấm** gán mã |
| List near | `GET mobile-bff/api/v1/asset/road-assets` | cite peer · **cấm** bind P1 |
| Write | — | **Out** |
| Live path P1 | **none** | `sourceFormReady=no` |

## 6. Open → SA/BE (không block PO DoR)

| id | Issue | Owner |
|----|-------|-------|
| GAP-PH-ASSET-TYPE-CODE | chưa mã asset-types khớp «Hầm» | SA/BE |
| GAP-PH-LIST-API | list `/ham` deferred | SA/BE · **cấm** invent |
| GAP-PH-DOMAIN-MAP | chưa row DOMAIN-MAP slug | SA khi Live sẵn |
| NOTE-≠-PH-NET · NOTE-SIBLING · NOTE-SCOPE · NOTE-RAG-KEY | doc only | Design/Dev respect |

## 7. Handoff Design

| Need | Value |
|------|-------|
| changeScope | `edit_page` |
| zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · (PH-LIST deferred) |
| focus | 1 hub card Hầm + placeholder · phone 430 |
| reviewUrl | Design deliver · mfeStdUrl cite |
| **cấm** | fake list data · sibling tiles · Kind B bar · desktop master |
| next role | `/agent-design` · autoApprove ON |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:fd468497e5a6e25afa78b3fb9dff4bb12055d07e5a482130b016da49c52f8450` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T06:10:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
