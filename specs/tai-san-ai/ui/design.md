# Design — tai-san-ai (mobile sheet · Camera AI)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_cadff34c`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `tai-san-ai` |
| Title | [Mobile] Camera AI |
| Role | `design` |
| thisAction | Sheet detect Pattern B · `#sc-tai-san-ai` · AA-01…AA-09 · upload → POST detect → toast Code → push HITL |
| parent | hub `tai-san` tile Camera AI · back/Hủy → hub |
| peer | `asset-ai` · web `AssetAiDetectPage` / `web-rmms-asset-ai` — **cấm** overwrite |
| siblings | enqueue `tai-san-ai-hitl` (confirm/dismiss **OUT** slug) |
| kit_missing_confirm | **implement_kit** · `LinmTopBar` · PhotoRow/Camera · SearchInput · GPS RO · Banner soft/danger · Primary/Secondary · Toast · EmptyChrome · TabBar shell |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web AA-* · native dual |
| formPattern | Camera AI sheet · Pattern B (CTA luôn bật trừ `detecting` · GPS Acc≤30 / deny báo lúc submit) |
| SCORE-01 | **ẩn trên detect** · bind `Score` % chỉ sibling HITL · **cấm** hardcode demo % (`GAP-MOB-TSAI-SCORE-01` **closed**) |
| analyHash | `sha256:tai-san-ai-control-hint-20261120` · `sha256:tai-san-ai-real-data-20261120` |
| updatedAt | `2026-11-20T05:25:00.000Z` |
| taskId | `task_cadff34c` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/tai-san-ai.md` |
| DEM | **N/A** · zones web `AA-01`…`AA-09` (hash skip) |
| CH | `_data-analy/tai-san-ai-control-hint.md` |
| RD | `_data-analy/tai-san-ai-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · confirmed |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` |

## 1. Pattern

| Surface | Full-screen push từ hub `tai-san` · scroll form · **tabs: none** in-page · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | TopBar **Camera AI** + back → hub · shell Tab 5 · tab **`home`** active |
| Action | Pattern B · first submit → BannerDanger `string[]` + inline · CTA chỉ khóa `detecting` |
| Leave | Dirty back/Hủy → in-app modal · **cấm** system alert |
| SCORE | **không** rowScore trên slug · HITL sau 200 |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-TAI-SAN-AI` `#sc-tai-san-ai` | Camera AI | form + Gửi/Hủy |
| `AA-01` navBack | Quay lại / Tài sản | → hub `tai-san` |
| `AA-02` section | Chụp tài sản / thiết bị mới | SectionLabel 13 |
| `AA-03` photos | Ảnh | PhotoRow + Camera · `openCapture('tai-san-ai')` |
| `AA-04` gps | Vị trí định vị | Text RO · Lat/Lng · Acc · retry |
| `AA-05` route | Tuyến đường | SearchInput * · road-routes/search · no seed |
| `AA-06` patrolTrip | Ca tuần | Text optional · sessions |
| `AA-07` nearbyWarn | Cảnh báo gần | Banner soft · nearby optional |
| `AA-08` btnSend | Gửi nhận diện | Primary · POST detect |
| `AA-09` btnCancel | Hủy | Secondary → hub |
| `#errBanner` | validate | BannerDanger `string[]` |
| `#toastOk` / `#toastErr` | Toast | Code / fail · **cấm** fake 200 |
| `#guestGate` | Đăng nhập… | Empty + CTA → login |
| `#leave-modal` | Huỷ thay đổi? | Ở lại / Thoát |
| Shell Tab 5 | chrome | `LinmTabBar` · home |

### IA lock

```
tai-san tile Camera AI → /tai-san/ai · #sc-tai-san-ai
  guest → guestGate · Đăng nhập → login · cấm GET/POST detect
  appear signed-in → start GPS · optional GET patrol/sessions
  edit → dirty · CTA Gửi luôn bật (Pattern B) trừ detecting
  route → SearchInput road-routes/search · 0 match → "--"
  GPS → device Lat/Lng RO · Acc · retry · Acc>30/deny báo lúc submit · cấm gõ tay
  photos → openCapture('tai-san-ai') → uploads init+object → ImageUrl · cấm mock://
  nearby → optional soft banner · empty ok
  Gửi → validationAttempted · banner+inline · scroll first error
    valid → upload (nếu chưa) · POST ai-vision/detect-assets
      200 → toast «Đã gửi nhận diện · {Code}» · push tai-san-ai-hitl (+ Id)
      fail → toastErr/banner · giữ form · cấm fake ok
  Hủy / back dirty → #leave-modal · clean → hub tai-san
  SCORE % · class đề xuất → OUT slug · bind trên HITL
```

**Cấm** invent asset-ai/tai-san-ai controller · Excel · ERP.* · mfeStdUrl · confirm/dismiss · hardcode Score% · demo rows khi BFF OK · re-scan demo.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Camera AI | `LinmTopBar` | LOOKUP |
| navBack AA-01 | Quay lại | BackButton | iOS «Tài sản» · Android icon-only |
| section AA-02 | Chụp tài sản / thiết bị mới | SectionLabel | **13** |
| photos AA-03 | Ảnh | PhotoRow + Camera | → `ImageUrl` |
| gps AA-04 | Vị trí định vị | Text RO | Lat/Lng · Acc≤30 on submit |
| route AA-05 | Tuyến đường | SearchInput | → `RouteId` · no seed |
| patrolTrip AA-06 | Ca tuần | Text/Select | optional |
| nearbyWarn AA-07 | Cảnh báo gần | Banner soft | optional |
| btnSend AA-08 | Gửi nhận diện | `LinmPrimaryButton` | only `detecting` disable |
| btnCancel AA-09 | Hủy | Secondary | → hub |
| errBanner | … | BannerDanger | Pattern B |
| toastOk / toastErr | … | `LinmToast` | Code / fail |
| guestGate | Đăng nhập… | EmptyChrome | → login |
| SCORE % | — | **OUT detect** | HITL only · SCORE-01 |

## 4. SCORE-01 lock (`GAP-MOB-TSAI-SCORE-01`)

| Decision | Value |
|----------|-------|
| Show Score % on detect slug | **no** |
| Rationale | Inventory AA-* không có rowScore · detect-once → HITL · **cấm** hardcode demo % |
| After POST 200 | push `tai-san-ai-hitl` · bind `Score` / class trên sibling |
| Proto | **không** render 91% / «Độ tin cậy» trên `#sc-tai-san-ai` |

## 5. reviewUrl (dual)

| Platform | reviewUrl |
|----------|-----------|
| iOS | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai` |
| iOS Pattern B demo | same + `?attempt=1` |
| iOS GPS poor | same + `?gpspoor=1` |
| Android | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai` |
| Android Pattern B | same + `?attempt=1` |
| Android GPS poor | same + `?gpspoor=1` |
| Guest | `?guest=1` |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301.

## 6. Copy VN (parity dual)

| Key | Copy |
|-----|------|
| Title | **Camera AI** |
| Back (iOS) | **Tài sản** |
| Section | **Chụp tài sản / thiết bị mới** |
| GPS label | **Vị trí định vị** |
| Route | **Tuyến đường** · placeholder **Tìm tuyến đường…** |
| Patrol | **Ca tuần** · placeholder **—** |
| Nearby | **Gần đây có ứng viên tương tự — kiểm tra trước khi gửi** |
| Primary | **Gửi nhận diện** |
| Secondary | **Hủy** |
| Toast OK | **Đã gửi nhận diện · {Code}** |
| Toast Err | **Không gửi được — kiểm tra mạng / ảnh / vị trí** |
| Guest | **Đăng nhập để dùng Camera AI.** · CTA **Đăng nhập** |
| Leave | **Huỷ thay đổi?** · **Thay đổi chưa lưu sẽ bị mất.** · Ở lại / Thoát |
| Validate | Thiếu ảnh · Chọn tuyến · GPS Acc>30 hoặc bị tắt |
| Tabs | Trang Chủ · Tuần đường · Vấn đề · Công việc · Tôi |

## 7. Kit / icon map

| Demo | Kit | `#i-*` |
|------|-----|-------|
| TopBar | `LinmTopBar` | `#i-chevron-left` |
| Photo + cam | PhotoRow · CameraButton | `#i-camera` |
| Search route | SearchInput | — |
| GPS RO | GPS row | — |
| Primary/Secondary | `LinmPrimaryButton` · Secondary | — |
| Banner / Toast | BannerDanger · soft · `LinmToast` | — |
| Tab shell | `LinmTabBar` | `#i-home` `#i-mappin` `#i-warning` `#i-wrench` `#i-person` |

**Cấm** invent `#i-*` · **cấm** lệch `d=` dual.

## 8. BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Upload | POST `ai-vision/uploads/init` · PUT `uploads/{id}/object` → `ImageUrl` |
| Detect | POST `ai-vision/detect-assets` |
| Route | GET `integration/road-routes/search` |
| Patrol | GET `patrol/sessions` (opt) |
| Nearby | GET `ai-vision/asset-candidates/nearby` (opt) |
| Confirm | **OUT** → `tai-san-ai-hitl` |

## 9. States

| State | UI |
|-------|-----|
| guest | guestGate · form ẩn |
| default | form · CTA on · GPS đang lấy / filled · route empty |
| gpspoor / deny | AA-04 show Acc/deny · CTA vẫn on · submit → banner |
| validating | errBanner + inline · scroll first |
| detecting | CTA disabled · busy |
| success | toast Code · push HITL |
| fail | toastErr · giữ form |
| dirty leave | leave-modal |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T05:25:00.000Z |
| versionGate | rechecked |
| contentHashPrior | sha256:tai-san-ai-control-hint-20261120 |
| taskId | `task_cadff34c` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
