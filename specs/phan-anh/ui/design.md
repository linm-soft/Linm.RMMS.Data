# Design — phan-anh

| Field | Value |
|-------|-------|
| feature | `phan-anh` |
| title | [Mobile] Phản ánh hiện trường |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON) |
| packKind | **`sheet`** (BY-URL · surface full `#FR-REFLECT` · `FR-00` · **cấm** bottom-sheet chrome / `#sheet-*`) |
| changeScope | `new_page` · native owner slug `/phan-anh` · **≠** overwrite peer `field-reflect` / `van-de-moi` |
| taskId | `task_4b620702` |
| priorPo | `po/requirement.md` **confirmed** · compact `handoff/po-compact.md` |
| priorDa | `_data-analy/phan-anh-control-hint.md` + `phan-anh-real-data.md` **confirmed** · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHash | `sha256:phan-anh-control-hint-20261120` |
| realDataHash | `sha256:phan-anh-real-data-20261120` |
| updatedAt | `2026-11-20T06:20:00.000Z` |

## § Delta Current vs New (`new_page`)

| ID | Current | New (Design DoD) | Surface |
|----|---------|------------------|---------|
| **GAP-MOB-PA-NAV-01** | Web `/phan-anh` · peer `field-reflect` | Native owner `phan-anh` · dual + reviewUrl · title **Phản ánh hiện trường** | `#FR-REFLECT` |
| **GAP-MOB-PA-PICK-01** | Web pick known/unknown + asset-types | Dual pick · Radio Đã/Chưa · search · AssetTypeGrid · unidentified continue | `#sc-pick` |
| **GAP-MOB-PA-FORM-01** | Web form kind/chk/photos/chainage/session/GPS | Same inventory · lookup keys · **cấm** hardcode VN ngoài SSOT | `#sc-form` |
| **GAP-MOB-PA-SESS-01** | live session stamp | GET sessions live-only · empty/fail → empty stamp + toast · query `?empty=1`/`?fail=1` · **cấm** itemsOrDemo | `#sessionStamp` |
| **GAP-MOB-PA-GIS-01** | `gis/streets/search` | Assist RouteName · fail giữ chainage/GPS | `#chainage` |
| **GAP-MOB-PA-CAP-01** | IncidentCapture / photo-geo | PhotoRow → `anh-vi-tri` · MediaIds + pins · max 10 | `#photos` |
| **GAP-MOB-PA-CREATE-01** | POST incidents + image-marks | Primary **Tạo vấn đề** · HasGps · offline queue on fail | `#btnCreate` |
| **GAP-MOB-PA-DUAL-01** | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| Keep OUT | `field-reflect` · `van-de-moi` · `chup-hien-truong` · `camera-tuan` | **không** overwrite / gộp | — |

## reviewUrl (dual — REQUIRED · đóng GAP-MOB-PA-DUAL-01)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html` |
| iOS form | same + `?screen=form` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html?screen=form` |
| iOS GPS deny | same + `?screen=form&deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html?screen=form&deny=1` |
| iOS empty session | same + `?screen=form&empty=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html?screen=form&empty=1` |
| iOS sessions fail | same + `?screen=form&fail=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html?screen=form&fail=1` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html` |
| Android form | same + `?screen=form` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html?screen=form` |
| Android GPS deny | same + `?screen=form&deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html?screen=form&deny=1` |
| Android empty session | same + `?screen=form&empty=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html?screen=form&empty=1` |
| Android sessions fail | same + `?screen=form&fail=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html?screen=form&fail=1` |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301. · **peerStdUrl:** N/A · **real_view_parity:** `v1`

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | `#i-chevron-left` + label **Hiện trường** | icon-btn chevron only (parity OK) |
| Title | inline **Phản ánh hiện trường** 17 | TopAppBar **Phản ánh hiện trường** ~20 |
| Shell | Tab 5 · tab **`field`** (Tuần đường) active | NavigationBar 5 · cùng index |
| pack tabs | **none** — **cấm** invent segment (`GAP-TAB-01`) | same |
| Surface | **full screen** `#FR-REFLECT` · `FR-00` — packKind sheet → screen · **cấm** bottom-sheet | same |
| filter / export / toolbar | **none** | same |

## Flow (1 action)

1. Entry Field hub → `/phan-anh` · `#FR-REFLECT`
2. **pick** · Radio Đã/Chưa xác định · search · AssetTypeGrid · hoặc **Tiếp tục** (UNIDENTIFIED)
3. **form** · kind · checklist · PhotoRow · chainage · session · assignee · GPS · severity · mô tả · resolvedOnSite · **Tạo vấn đề**
4. PhotoRow add → peer `anh-vi-tri` · return MediaIds
5. GPS deny → `DES-MOB-GPS-DENY` · chặn Create · dirty leave → leaveConfirm

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-FIELD-REFLECT` | Owner `#FR-REFLECT` · `FR-00` | push Field hub | same | `data-feature=phan-anh` · `data-tab=field` |
| Pick | `#sc-pick` | Radio + grid | same | GET asset-types |
| Form | `#sc-form` | scroll form | same | after pick |
| `DES-MOB-INC-KIND` | `#kindPills` | PillSelect | same | by asset · lookup |
| TunnelCheck | `#checklist` | chk-row | same | GET checklist · empty → mô tả * |
| PhotoRow | `#photos` + `#i-camera` | slots + add | same | → `anh-vi-tri` · max 10 |
| RouteChainage | `#chainage` | Tuyến / Km | same | + GIS assist |
| sessionStamp | `#sessionStamp` | ListRow RO | same | live-only · empty `—` |
| assignee | `#assignee` | Text RO | same | actor profile |
| GpsBar | `#gpsLock` | Acc + Retry | same | * · Acc warn >30 m |
| severity | `#severity` | Select | same | low…critical |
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
| Title | **Phản ánh hiện trường** |
| Back (iOS) | **Hiện trường** |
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
| chainage | **Tuyến / Km** |
| sessionStamp (loaded) | **Ca / tuyến** / **QL.1 · Tuần đường** — Design SSOT only |
| sessionStamp (empty/fail) | **Ca / tuyến** / **—** |
| assignee | **Nhân viên** |
| gpsLock | **Định vị** / **Đã chốt · ±n m** |
| severity | **Mức độ** |
| description | **Mô tả** |
| resolvedOnSite | **Đã giải quyết / xử lý tại chỗ** |
| onSiteResult | **Kết quả** |
| Primary | **Tạo vấn đề** |
| toastOk | **Đã tạo vấn đề** |
| toastPhoto | **Đã gắn ảnh** |
| toastSessionsFail | **Không tải được ca tuần** |
| toastSessionsEmpty | **Không có ca đang tuần** |
| gpsDeny title/body | reuse `DES-MOB-GPS-DENY` |
| leaveConfirm | **Rời form?** / mất thay đổi chưa lưu |

## Device AC (Design proto)

| Factor | Proto |
|--------|-------|
| GPS | GpsBar · `?deny=1` modal · **cấm** fake lat/lng |
| Camera | PhotoRow · openCapture → anh-vi-tri |
| Offline | toast nháp khi Create fail (sim) |
| Sessions | live-only · `?empty=1` / `?fail=1` · **cấm** itemsOrDemo |
| JWT | note only (BFF) |
| Dual | ios + android reviewUrl |

## kit_missing / design_confirm

| Item | Decision |
|------|----------|
| AssetTypeGrid · TunnelCheck · RouteChainage · GpsBar | **approve** (reuse FieldReflect / IncidentCreate kit) |
| PhotoRow · PillSelect | **approve** |
| design_confirm | **approve** (autoApprove=ON) |

## Cấm

- invent `api/v1/phan-anh*` · ERP.* · mfeStdUrl · `itemsOrDemo` sessions
- overwrite `field-reflect` / `van-de-moi` · gộp `chup-hien-truong` / `camera-tuan` / feedback
- Excel / export / filter toolbar · fake GPS · re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T06:20:00.000Z |
| contentHash | sha256:phan-anh-control-hint-20261120 |
| realDataHash | sha256:phan-anh-real-data-20261120 |
| demoHash | sha256:phan-anh-demo-NA |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
