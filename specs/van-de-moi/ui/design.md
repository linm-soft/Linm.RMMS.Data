# Design — van-de-moi

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| title | [Mobile] Ghi sự cố |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON) |
| packKind | **`sheet`** (BY-URL · surface full `#INC-N` · `DES-MOB-INC-FORM` · **cấm** bottom-sheet chrome / `#sheet-*`) |
| changeScope | `new_page` · native owner slug `/van-de/moi` · **≠** overwrite peer `incident-create` / `phan-anh` |
| taskId | `task_4eee0edd` |
| priorPo | `po/requirement.md` **confirmed** · compact `handoff/po-compact.md` |
| priorDa | `_data-analy/van-de-moi-control-hint.md` + `van-de-moi-real-data.md` **confirmed** · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHash | `sha256:van-de-moi-control-hint-20261120` |
| realDataHash | `sha256:van-de-moi-real-data-20261120` |
| updatedAt | `2026-11-20T07:55:00.000Z` |

## § Delta Current vs New (`new_page`)

| ID | Current | New (Design DoD) | Surface |
|----|---------|------------------|---------|
| **GAP-MOB-VDM-NAV-01** | Web `/van-de/moi` · peer `incident-create` | Native owner `van-de-moi` · dual + reviewUrl · chrome **Ghi sự cố** | `#INC-N` |
| **GAP-MOB-VDM-PICK-01** | Web pick known/unknown + asset-types | Dual pick · Radio Đã/Chưa · search · AssetTypeGrid · unidentified continue | `#sc-pick` |
| **GAP-MOB-VDM-FORM-01** | Web form kind/chk/photos/chainage/session/GPS | Same inventory · lookup keys · **cấm** hardcode VN ngoài SSOT | `#sc-form` |
| **GAP-MOB-VDM-SESS-01** | live session stamp | GET sessions live-only · empty/fail → empty stamp + toast · query `?empty=1`/`?fail=1` · **cấm** itemsOrDemo | `#sessionStamp` |
| **GAP-MOB-VDM-GIS-01** | `gis/streets/search` | Assist RouteName · fail giữ chainage/GPS | `#chainage` |
| **GAP-MOB-VDM-CAP-01** | IncidentCaptureSheet / photo-geo | PhotoRow → `#INC-CAP` / `anh-vi-tri` · MediaIds + pins · max 10 | `#photos` · `#INC-CAP` |
| **GAP-MOB-VDM-CREATE-01** | POST incidents + image-marks | Primary **Tạo vấn đề** · HasGps · offline queue on fail | `#btnCreate` |
| **GAP-MOB-VDM-DUAL-01** | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| Keep OUT | `incident-create` · `phan-anh` · `chup-hien-truong` · list `van-de` | **không** overwrite / gộp | — |

## reviewUrl (dual — REQUIRED · đóng GAP-MOB-VDM-DUAL-01)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html` |
| iOS form | same + `?screen=form` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html?screen=form` |
| iOS GPS deny | same + `?screen=form&deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html?screen=form&deny=1` |
| iOS empty session | same + `?screen=form&empty=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html?screen=form&empty=1` |
| iOS sessions fail | same + `?screen=form&fail=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html?screen=form&fail=1` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html` |
| Android form | same + `?screen=form` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html?screen=form` |
| Android GPS deny | same + `?screen=form&deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html?screen=form&deny=1` |
| Android empty session | same + `?screen=form&empty=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html?screen=form&empty=1` |
| Android sessions fail | same + `?screen=form&fail=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html?screen=form&fail=1` |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301. · **peerStdUrl:** N/A · **real_view_parity:** `v1`

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | `#i-chevron-left` + label **Vấn đề** | icon-btn chevron only (parity OK) |
| Title pick | **Chọn loại tài sản** 17 | TopAppBar ~20 |
| Title form | **Ghi sự cố** 17 | TopAppBar ~20 |
| Shell | Tab 5 · tab **`incident`** (Vấn đề) active | NavigationBar 5 · cùng index |
| pack tabs | **none** — **cấm** invent segment (`GAP-TAB-01`) | same |
| Surface | **full screen** `#INC-N` · `DES-MOB-INC-FORM` — packKind sheet → screen · **cấm** bottom-sheet | same |
| filter / export / toolbar | **none** | same |

## Flow (1 action)

1. Entry `van-de` FAB/banner · `trang-chu` quick → `/van-de/moi` · `#INC-N`
2. **pick** · Radio Đã/Chưa xác định · search · AssetTypeGrid · hoặc **Tiếp tục** (UNIDENTIFIED)
3. **form** · kind · checklist · PhotoRow · chainage · session · assignee · GPS · severity · mô tả · resolvedOnSite · **Tạo vấn đề**
4. PhotoRow add → `#INC-CAP` / peer `anh-vi-tri` · return MediaIds
5. GPS deny → `DES-MOB-GPS-DENY` · chặn Create · dirty leave → leaveConfirm

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-INC-FORM` | Owner `#INC-N` | push from van-de | same | `data-feature=van-de-moi` · `data-tab=incident` |
| Pick | `#sc-pick` | Radio + grid | same | GET asset-types · title Chọn loại tài sản |
| Form | `#sc-form` | scroll form | same | after pick · title Ghi sự cố |
| `DES-MOB-INC-KIND` | `#kindPills` | PillSelect | same | by asset · lookup |
| TunnelCheck | `#checklist` | chk-row | same | GET checklist · empty → mô tả * |
| PhotoRow | `#photos` + `#i-camera` | slots + add | same | → INC-CAP / anh-vi-tri · max 10 |
| `INC-CAP` | `#INC-CAP` | sheet modal | same | Chụp + pin · Hủy/Lưu |
| RouteChainage | `#chainage` | Tuyến / Km | same | + GIS assist |
| sessionStamp | `#sessionStamp` | ListRow RO | same | live-only · empty `—` |
| assignee | `#assignee` | Text RO | same | actor profile |
| GpsBar | `#gpsLock` | Acc + Retry | same | * · Acc warn >30 m |
| severity | `#severity` | Select | same | low…critical · default medium |
| description | `#description` | Textarea | same | * if no chk / unknown |
| resolvedOnSite | `#resolvedOnSite` | Checkbox + onSiteResult | same | |
| Pattern B | `#validationBanner` | Banner 13 | same | `DES-MOB-INC-VALIDATION` |
| Create | `#btnCreate` | Primary | same | POST incidents · offline queue |
| Toast OK | Đã tạo vấn đề | `LinmToast` | same | **cấm** system alert |
| toastSessionsFail | Không tải được ca tuần / Không có ca đang tuần | `LinmToast` | same | fail / empty |
| `DES-MOB-GPS-DENY` | `#gpsDeny` | in-app modal | Material dialog | deny · chặn Create |
| leaveConfirm | `#leaveConfirm` | modal | same | dirty form |

## SF ↔ Material icon

| `#i-*` | Motif (SSOT mobile-p1) | SF Symbol | Material |
|--------|------------------------|-----------|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | `chevron.left` | `ArrowBack` |
| `#i-camera` | body + circle r=3.5 | `camera` | `PhotoCamera` |
| `#i-mappin` | pin + circle r=2.2 | `mappin` | `Place` |
| `#i-search` | circle + handle | `magnifyingglass` | `Search` |
| `#i-home` | house path | `house` | `Home` |
| `#i-warning` | triangle | `exclamationmark.triangle` | `Warning` |
| `#i-wrench` | wrench path | `wrench` | `Build` |
| `#i-person` | person | `person` | `Person` |

**Cấm** invent `#i-*` · **cấm** lệch `d=` dual (`GAP-MOB-ICON-*`).

## Copy VN (SSOT — parity dual)

| Key | Copy |
|-----|------|
| Title pick | **Chọn loại tài sản** |
| Title form | **Ghi sự cố** |
| Back (iOS) | **Vấn đề** |
| identifyKnown | **Đã xác định** |
| identifyUnknown | **Chưa xác định** |
| assetSearch | **Tìm loại tài sản…** |
| btnContinueUnk | **Tiếp tục** |
| typesError | **Không tải được loại tài sản** |
| typesEmpty | **Không có loại tài sản** |
| assetCard | **TÀI SẢN ĐÃ CHỌN** / **Đổi** |
| kindLabel | **Loại ghi nhận** |
| kindPills | **Hư/Hỏng** · **Mất** · **Hỏng** (lookup by asset · Design SSOT sample) |
| chkLabel | **Hạng mục kiểm tra** |
| photoLabel | **Ảnh hiện trường** |
| addPhoto | **Thêm** |
| captureSheet | **Chụp + pin** / **Hủy** / **Lưu** |
| chainage | **Tuyến / Km** |
| sessionStamp (loaded) | **Ca / tuyến** / **QL.1 · Tuần đường** — Design SSOT only |
| sessionStamp (empty/fail) | **Ca / tuyến** / **—** |
| assignee | **Nhân viên** |
| gpsLock | **Định vị** / **Đã chốt · ±n m** |
| severity | **Mức độ** / default **Trung bình** |
| description | **Mô tả** |
| resolvedOnSite | **Đã giải quyết / xử lý tại chỗ** |
| onSiteResult | **Kết quả** |
| Primary | **Tạo vấn đề** |
| toastOk | **Đã tạo vấn đề** |
| toastPhoto | **Đã gắn ảnh** |
| toastSessionsFail | **Không tải được ca tuần** |
| toastSessionsEmpty | **Không có ca đang tuần** |
| gpsDeny title/body | reuse `DES-MOB-GPS-DENY` · copy sự cố |
| leaveConfirm | **Rời form?** / mất thay đổi chưa lưu |

## Device AC (Design proto)

| Factor | Proto |
|--------|-------|
| GPS | GpsBar · `?deny=1` modal · **cấm** fake lat/lng |
| Camera | PhotoRow · INC-CAP → anh-vi-tri |
| Offline | toast nháp khi Create fail (sim) |
| Sessions | live-only · `?empty=1` / `?fail=1` · **cấm** itemsOrDemo |
| JWT | note only (BFF) |
| Dual | ios + android reviewUrl |

## kit_missing / design_confirm

| Item | Decision |
|------|----------|
| AssetTypeGrid · TunnelCheck · RouteChainage · GpsBar | **approve** (reuse IncidentCreate kit) |
| PhotoRow · PillSelect · INC-CAP | **approve** |
| design_confirm | **approve** (autoApprove=ON) |

## Cấm

- invent `api/v1/van-de*` · ERP.* · mfeStdUrl · `itemsOrDemo` sessions
- overwrite `incident-create` / `phan-anh` · gộp `chup-hien-truong` / `camera-tuan` / list `van-de`
- Excel / export / filter toolbar · fake GPS · re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T07:55:00.000Z |
| contentHash | sha256:van-de-moi-control-hint-20261120 |
| realDataHash | sha256:van-de-moi-real-data-20261120 |
| demoHash | sha256:van-de-moi-demo-NA |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
