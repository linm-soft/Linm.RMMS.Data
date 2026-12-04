# patrol-checkin — HTML → native 1-1

Web: `CheckInSheet` → `RouteCaptureControl` mode `multiple` / `view`, purpose `patrol-check-in`.  
CSS: `shared/capture/styles.module.css`.  
Common: `LinImageView` qua `FieldImageView` khi mở ảnh ở mode view. Tools `mark` `pin` `geo` `map`.

| Vùng / control | Nguồn | Khớp | iOS | Android |
|----------------|-------|------|-----|---------|
| Bản đồ | `.map` 180px, radius 12, nền `#d4e4ef` | Pin = GPS người chụp. `GisClipMapView` | `PatrolCheckInViews` `CheckInCaptureBlock` | `PatrolCheckInScreen` `CheckInCaptureBlock` |
| Nhãn ghim | `.pinLabel` 13px `#8e8e93` | «Vị trí đã ghim» + lat, lng. Chưa có GPS: «Đang ghim vị trí…» | cùng | cùng |
| Khung ảnh | `.frame` 220px, radius 12, `#1c2834`, cover | Ảnh đang chọn | cùng | cùng |
| Gim | `.gim` 18px, `#ff3b30`, viền trắng 2 | Kéo trên ảnh khi write. `tapNx/Ny` 0.02–0.98. Object = `PhotoGeoObjectGeo` (heading 0, look-down 8 khi chưa có IMU) | `movePin` | `MovePin` |
| View | facts + frame khóa | Không shutter, không kéo. Chạm khung → `FieldImageView` / `LinImageView` tools pin, geo, map. Dòng «Vị trí vật thể» | cùng | cùng |
| POST | `tapNx` `tapNy` `objectLat` `objectLng` | Ảnh ghim cuối | `SubmitPatrolCheckInUseCase` | cùng |
