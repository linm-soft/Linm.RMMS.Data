# UX analy — anh-vi-tri

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · PO compact · DA controlHint+real-data  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước Dev  
**Slash:** `/mobile-ui-ux-analy` · `task_4a28c2c9` · `2026-11-20T04:12:16.000Z` · `changeScope=new_page` · packKind=`sheet`  
**Brand tokens:** Primary `#0C84C0` · success `#34C759` · surface `#F2F2F7` · label `#1C1C1E` · muted `#8E8E93` · danger `#FF3B30`  
**Hash skip:** `sha256:anh-vi-tri-control-hint-20261120` · **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`)

## 1. IA

```
Host (phan-anh | chup-hien-truong | field-reflect)
  → PhotoRow openCapture('photo-geo')
       → GPS deny → DES-MOB-GPS-DENY · stop (không sheet geo)
       → Sheet DES-MOB-PGC (#sheet-pgc · owner anh-vi-tri)
            → preview `#capture-preview` + chữ thập
            → shutter → freeze still
            → gim 1 pin (tap/drag on still) · cấm multi
            → meta: Key · Vị trí đã chốt · Khoảng cách ước lượng · Tọa độ vật thể
            → banner nếu conf>30m | compass lệch
            → MapPinSheet HITL kéo pin → Xác nhận vị trí
            → FileService purpose=photo-geo-capture
            → Dùng ảnh → host attachmentId + object lat/lng · toastOk
            → Hủy → dismiss · không fake attachmentId
```

`tabs: none` · Shell Tab 5 giữ tab host · peer `photo-geo-capture` keep wire · **cấm** invent hub.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| Host dim `#sc-field-reflect` (demo) | Ảnh hiện trường | large title host · Tab 5 | TopAppBar · Nav 5 | PhotoRow camera |
| `DES-MOB-PGC` / `#sheet-pgc` | Chụp ảnh kèm tọa độ | bottom sheet 17 | Material sheet ~20 | Chụp / Dùng ảnh / Hủy |
| Map step `#map-confirm` | Xác nhận vị trí | MapPinSheet trong sheet | same | Xác nhận vị trí |
| `DES-MOB-GPS-DENY` / `#modal-gps` | Định vị bị tắt | in-app modal | Material dialog | Mở Cài đặt / Để sau |

## 3. Zone

### DES-MOB-PGC — capture + gim + meta

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Title | Chụp ảnh kèm tọa độ | `.sheet-title` | Text 17 | Text ~20 |
| Preview | still + chữ thập | `#capture-preview` | ImagePreviewFullBleed | same |
| Shutter | Chụp + `#i-camera` | `#btn-shutter` | ShutterButton | same |
| Gim | 1 pin đỏ kéo | `#gim-pin` | ImageTapPin | same |
| Rows | Key · Vị trí đã chốt · Khoảng cách · Tọa độ | `#meta-card` `.row` | `LinmListRow` | same |
| Banner | Sai số / Đứng lệch xe | `#banner` | Banner | same |
| Use / Cancel | Dùng ảnh · Hủy | CTA | Primary / Secondary | same |

**States:** idle · gps deny · captured · gimmed · conf_high · compass · uploading · ready_use · fail_upload

### Map HITL

| Zone | Demo | Map row | SwiftUI | Compose |
|------|------|---------|---------|---------|
| Map | road canvas · pin đề xuất | `#map-confirm` | MapPinSheet reuse ban-do | Maps Compose |
| Confirm | Xác nhận vị trí | `#btn-confirm-map` | `LinmPrimaryButton` | same |

**Cấm** skip HITL P1 · **cấm** coi EXIF GPS = object.

### DES-MOB-GPS-DENY

| Zone | Demo | Map row | SwiftUI | Compose |
|------|------|---------|---------|---------|
| Title | Định vị bị tắt | `h3` 17 | Text | same |
| Body | Cần vị trí… RMMS. | `p` 13 | Text | same |
| Primary | Mở Cài đặt | `.btn` | `LinmPrimaryButton` | same |
| Secondary | Để sau | `.btn.secondary` | `LinmSecondaryButton` | same |

## 4. Copy SSOT

Khớp `ui/design.md` Copy VN — dual parity. Demo: ±6 m · 18 m · short Key · object lat/lng sau kéo pin.

## 5. A11y / touch

| Rule | Apply |
|------|-------|
| Tap ≥44×44 | shutter · gim · CTA · modal |
| Contrast | label on surface · banner text 13 |
| VoiceOver / TalkBack | sheet title · row labels · map confirm · deny modal |
| Reduce motion | pin drag still works |

## 6. Error / empty

| Case | UI | Next |
|------|-----|------|
| GPS deny | modal | không chụp geo |
| conf >30 m | banner | map HITL · no auto object |
| compass lệch | banner | map HITL |
| files fail | toastFail | **cấm** fake attachmentId |
| Cancel | dismiss | no id |

## 7. Offline

Compute local OK · upload fail → queue host · **cấm** fake attachmentId · preview JWT `GET files/{id}/object`.

## 8. Dual parity checklist

| Check | iOS | Android |
|-------|-----|---------|
| Zone ids | PASS | PASS |
| Copy VN | PASS | PASS |
| `#i-*` motifs | PASS | PASS |
| Frame 390×844 / 412×915 | PASS | PASS |
| Query ?deny ?conf ?compass ?step ?fail | PASS | PASS |

## 9. Handoff

| Field | Value |
|-------|-------|
| design | **PASS** · confirmed autoApprove |
| next | SA · GAP-PGC-BE-01 / DETECT-01 |
| e2e | queued QA only |
| peer | `photo-geo-capture` keep · **không** overwrite |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T04:12:16.000Z |
| contentHash | sha256:anh-vi-tri-control-hint-20261120 |
| taskId | task_4a28c2c9 |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
