# field-image-capture — HTML → native 1-1

Web capture: `MFE-Source/Linm.Web.RMMS.Mobile/src/shared/capture/RouteCaptureControl.tsx` · CSS: `src/shared/capture/styles.module.css`  
Web view: `src/shared/image/FieldImageView.tsx` · Common: `Linm.Web.Common.Components/src/components/common/LinImageView/` · mode `mobile` · tools `mark` `pin` `geo` `map`  
iOS: `Linm.RMMS.Mobile.iOS/Presentation/Features/FieldReflect/FieldReflectCameraPicker.swift` · `Presentation/Shared/FieldImageView.swift`  
Android: `presentation/feature/shared/InAppStillCaptureDialog.kt` · `presentation/feature/shared/FieldImageView.kt`

| Vùng / control | Nguồn | Khớp | iOS | Android |
|----------------|-------|------|-----|---------|
| Camera stage | `.camStage` | cột, nền `#000`, video `object-fit: cover` full | `FieldReflectCameraPicker` | `InAppStillCaptureDialog` |
| Đóng camera | `.camClose` | 44, top 12+safe, left 12, radius 22, nền `rgba(0,0,0,.45)`, chữ × 28 `#fff` | cùng | cùng |
| Thanh chụp | `.camBar` | giữa, padding 20 16 24+safe, gradient trong suốt → `rgba(0,0,0,.45)` | cùng | cùng |
| Nút chụp | `.camCapture` | 72 tròn, viền 4 `#fff`, nền `#fff`, ring 6 `rgba(255,255,255,.28)`, disabled opacity .45 | `btn-shutter` | `btn-shutter` |
| View ảnh | `LinImageView` mode `mobile` | nền `rgba(0,0,0,.88)`, không nút chụp | `FieldImageView` | `FieldImageView` |
| Đóng view | `.close` | 40, top 12, right 12, radius 999, nền `rgba(0,0,0,.45)`, X `#fff` | cùng | cùng |
| Stage | `.stage` | padding 64 16 132, ảnh contain | cùng | cùng |
| Zoom | bar luôn có | bước 0.25, min 1, max 4 | cùng | cùng |
| Xoay | bar luôn có | +90° | cùng | cùng |
| Ghim | `.pin` + tool `pin` | 14, `#f03c30`, viền 2 `#fff`, bật/tắt | cùng | cùng |
| Tọa độ | `.geo` + tool `geo` | top 12 left 12, padding 8 10, radius 10, nền `rgba(0,0,0,.62)`, 13, `Lat:` / `Lng:` 6 số | cùng | cùng |
| Bản đồ | `.map` + tool `map` | left/right 12, bottom 64, cao 42% min 140, radius 12, nền `#111`, nút toolOn `#2563eb` | cùng | cùng |
| Dải ảnh | `.strip` | bottom 72, gap 8, ô 56×42, radius 4, đang chọn viền 2 `#fff` | cùng | cùng |
| Thanh tool | `.bar` | left 12 bottom 12, gap 8, padding 6, viền đứt `rgba(255,255,255,.7)`, radius 999, nền `rgba(0,0,0,.45)`, nút 40 nền `#fff` chữ `#1c1c1e` | cùng | cùng |
