# Design — anh-vi-tri

| Field | Value |
|-------|-------|
| feature | `anh-vi-tri` |
| title | [Mobile] Ảnh vị trí (Chụp ảnh kèm tọa độ) |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON) |
| packKind | **`sheet`** · overlay trên host · **không** hub row · **không** Tab mới |
| changeScope | `new_page` (native BY-URL owner · web `PhotoGeoPage` SSOT · **≠** overwrite peer `photo-geo-capture`) |
| taskId | `task_4a28c2c9` |
| priorPo | `po/requirement.md` **confirmed** · compact `handoff/po-compact.md` |
| priorDa | `_data-analy/anh-vi-tri-control-hint.md` + `anh-vi-tri-real-data.md` **confirmed** · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHash | `sha256:anh-vi-tri-control-hint-20261120` |
| realDataHash | `sha256:anh-vi-tri-real-data-20261120` |
| demoHash | `sha256:anh-vi-tri-demo-NA` |
| updatedAt | `2026-11-20T04:12:16.000Z` |

## reviewUrl (dual — REQUIRED)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html` |
| iOS GPS deny | same + `?deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html?deny=1` |
| iOS confidence | same + `?conf=45` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html?conf=45` |
| iOS compass | same + `?compass=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html?compass=1` |
| iOS map step | same + `?step=map` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html?step=map` |
| iOS fail | same + `?fail=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html?fail=1` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html` |
| Android GPS deny | same + `?deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html?deny=1` |
| Android confidence | same + `?conf=45` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html?conf=45` |
| Android compass | same + `?compass=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html?compass=1` |
| Android map step | same + `?step=map` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html?step=map` |
| Android fail | same + `?fail=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html?fail=1` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent demo packet rescan.

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Host | dimmed `#sc-field-reflect` (demo) · PhotoRow `openCapture('photo-geo')` | same |
| Sheet | `#sheet-pgc` bottom sheet · grabber · title 17 | Material bottom sheet · title ~20 |
| Shell Tab 5 | giữ tab host · **không** thêm row hub | NavigationBar 5 · cùng |
| pack tabs | **none** | same |
| Surface | **sheet** `DES-MOB-PGC` · BY-URL slug `anh-vi-tri` | same |

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-PGC` | Sheet owner `#sheet-pgc` | `LinmSheet` | Material bottom sheet | BY-URL owner · peer keep |
| sheetTitle | Chụp ảnh kèm tọa độ | 17 semibold | ~20 | fixed |
| btnClose | Đóng | IconButton `#i-xmark` | same | dismiss |
| capturePreview | ImagePreviewFullBleed | `#capture-preview` + chữ thập | same | still after shutter |
| btnShutter | Chụp | ShutterButton `#i-camera` `#btn-shutter` | same | require GPS ok |
| gimPin | ImageTapPin | 1 pin kéo lại `#gim-pin` | same | **cấm** multi-pin |
| rowKey | Key / shortId | `LinmListRow` `#row-key` | same | sau commit |
| rowPhotogGps | Vị trí đã chốt / ±n m | `LinmListRow` `#row-photog` | same | người đứng · ≠ object |
| rowDistance | Khoảng cách ước lượng / n m | `LinmListRow` `#row-distance` | same | on-device |
| rowObjectCoord | Tọa độ vật thể | `LinmListRow` `#row-object` | same | proposed → HITL |
| bannerError | Sai số ước lượng cao… | Banner 13 `#banner` | same | conf > 30 m |
| bannerCompass | Đứng lệch xe… | Banner 13 | same | GAP-PGC-COMPASS-01 |
| validationBanner | Pattern B | Banner | same | GPS/photo client |
| mapConfirm | MapPinSheet | `#map-confirm` reuse ban-do | same | kéo HITL bắt buộc |
| btnConfirmMap | Xác nhận vị trí | `LinmPrimaryButton` `#btn-confirm-map` | same | chốt object lat/lng |
| btnUse | Dùng ảnh | `LinmPrimaryButton` `#btn-use` | same | return attachmentId+coords |
| btnCancel | Hủy | `LinmSecondaryButton` `#btn-cancel` | same | dismiss · **cấm** fake id |
| toastFail | Không tải được ảnh | `LinmToast` | same | files fail |
| toastOk | Đã gắn tọa độ vật thể | `LinmToast` | same | sau HITL |
| `DES-MOB-GPS-DENY` | `#modal-gps` | in-app modal | Material dialog | deny · không geo |
| reviewSheet | optional | `#sheet-pgc-review` | same | thumb · không re-upload |

## SF ↔ Material icon

| `#i-*` | Motif (SSOT mobile-p1) | SF Symbol | Material |
|--------|------------------------|-----------|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | `chevron.left` | `ArrowBack` |
| `#i-camera` | body + lens r=3.5 | `camera` | `PhotoCamera` |
| `#i-mappin` | pin + circle r=2.2 | `mappin` | `Place` |
| `#i-xmark` | X path | `xmark` | `Close` |
| `#i-warning` | triangle | `exclamationmark.triangle` | `Warning` |
| `#i-home` | house | `house` | `Home` |
| `#i-wrench` | wrench | `wrench` | `Build` |
| `#i-person` | person | `person` | `Person` |

**Cấm** invent `#i-*` · **cấm** nhãn ARKit/LiDAR trên chrome.

## Copy VN (SSOT — parity dual)

| Key | Copy |
|-----|------|
| Sheet title | **Chụp ảnh kèm tọa độ** |
| Shutter | **Chụp** |
| Row Key | **Key** / short attachmentId |
| Row Photog | **Vị trí đã chốt** / **±6 m** (demo) |
| Row Distance | **Khoảng cách ước lượng** / **18 m** (demo) |
| Row Object | **Tọa độ vật thể** / lat,lng sau HITL |
| Banner conf | **Sai số ước lượng cao · kéo pin trên bản đồ** |
| Banner compass | **Đứng lệch xe · kéo pin trên bản đồ** |
| Map hint | **Kéo pin để xác nhận vị trí vật thể** |
| Map CTA | **Xác nhận vị trí** |
| Primary use | **Dùng ảnh** |
| Secondary | **Hủy** |
| Toast OK | **Đã gắn tọa độ vật thể** |
| Toast fail | **Không tải được ảnh** |
| Modal title | **Định vị bị tắt** |
| Modal body | **Cần vị trí để chấm công / chấm điểm tuần. Mở Cài đặt → Quyền vị trí cho RMMS.** |
| Modal primary | **Mở Cài đặt** / Sao chép hướng dẫn (proto) |
| Modal secondary | **Để sau** |
| Host PhotoRow | **Ảnh hiện trường** + camera slot |

**Cấm ship:** watermark · «iPhone»/«Android» label · tên thuật toán · fake lat/lng · EXIF = object · multi-pin · invent `api/v1/anh-vi-tri*` / `photo-geo*` · client objectKey / resign URL · ERP.*.

## Flow (zones)

```
Host PhotoRow openCapture('photo-geo')  (phan-anh / chup-hien-truong / field-reflect)
  → GPS deny? → DES-MOB-GPS-DENY · stop
  → Sheet DES-MOB-PGC (#sheet-pgc · owner anh-vi-tri)
       → preview `#capture-preview` + chữ thập
       → shutter (GPS ok) → still + gim overlay
       → gimPin 1 tap/drag (#gim-pin) · cấm multi
       → meta: Key · Vị trí đã chốt · Khoảng cách ước lượng · Tọa độ vật thể
       → conf>30m | compass → banner · vẫn map HITL
       → mapConfirm kéo pin → btnConfirmMap
       → files init→PUT→commit purpose=photo-geo-capture
       → btnUse → host attachmentId + object lat/lng + toastOk
       → btnCancel → dismiss · không fake id
```

## § Delta Current vs New (`new_page` · BY-URL)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-AVT-NAV-01 | Web `/anh-vi-tri` · peer native | Native owner slug `anh-vi-tri` · reuse `#sheet-pgc` | sheet |
| GAP-MOB-AVT-CAP-01 | Peer capture | Preview · shutter · EXIF GPS+UTC · IMU | Capture |
| GAP-MOB-AVT-GIM-01 | Peer gim | Tap 1 điểm · **cấm** multi | Gim |
| GAP-MOB-AVT-HITL-01 | Peer map | Map HITL bắt buộc | Map |
| GAP-MOB-AVT-FILE-01 | FileService | purpose=`photo-geo-capture` | files/* |
| GAP-MOB-AVT-DUAL-01 | Design pending | Dual proto + reviewUrl | **closed this role** |
| GAP-PGC-BE-01 / DETECT-01 | — | → SA | defer |

**OUT:** overwrite `photo-geo-capture` · gộp `chup-hien-truong` / `camera-tuan` / `patrol-pin` / `phan-anh` form.

## design_confirm

| Field | Value |
|-------|-------|
| decision | **approve** |
| autoApprove | ON |
| kit_missing | none |
| dual_parity | PASS · zone ids + copy VN khớp |
| next | `/agent-solution-mobile` · roleOnly stop (`GAP-PKT-ROLE-01`) |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở design |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:12:16.000Z |
| contentHash | sha256:anh-vi-tri-control-hint-20261120 |
| realDataHash | sha256:anh-vi-tri-real-data-20261120 |
| demoHash | sha256:anh-vi-tri-demo-NA |
| taskId | task_4a28c2c9 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
