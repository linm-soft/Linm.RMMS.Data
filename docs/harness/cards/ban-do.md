# Harness — Bản đồ tài sản (`ban-do`)

> schemaVersion 2 · updatedAt 2026-12-05T03:04:18Z · status fresh · lane web

## 1. Tóm tắt
Bản đồ GIS tài sản trên web mobile (`/ban-do`, alias `/gis`), chỉ đọc. Lối vào: hub Tài sản «Xem bản đồ», chi tiết tài sản «Xem trên bản đồ» (`?focus={id}`), dashboard tài sản Giám sát. Người dùng đã đăng nhập chọn loại tài sản ở sheet «Lọc» → pin / cụm theo khung nhìn → bấm pin xem sheet → «Xem chi tiết» sang danh sách tài sản.
`GisMapPage` dùng chung: nhúng ở `/cuc/mang-luoi` (card [`mang-luoi`](mang-luoi.md)), `/van-de?view=map` (card [`van-de`](van-de.md)), `/cuc/ban-do-so` với props `phonePublic` / `incidentOnly` / `variant`. Card này chỉ mô tả nhánh `/ban-do` (không props).

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/ban-do` (`?focus={assetId}` · `?search=`) | `GisMapPage` — `src/pages/WebRmmsGis/GisMapPage.tsx:573` (route `src/index.tsx:1268`) | `WebRmmsGisLayout` (tiêu đề shell, `useFormOptions('web-rmms-gis')`) — `src/pages/WebRmmsGis/WebRmmsGisLayout.tsx:8` · `VnClipMap` — `GisMapPage.tsx:2799` |
| `/gis` | `GisAliasRedirect` → `/ban-do` giữ query — `src/pages/WebRmmsGis/aliasRedirects.tsx:8` (route `src/index.tsx:1357`) | — |

Lối vào: hub Tài sản `src/pages/WebRmmsAssetHub/AssetHubPage.tsx:281` · chi tiết tài sản `src/pages/WebRmmsAssetList/paths.ts:16` (`?focus=`) · Giám sát tài sản `src/pages/WebRmmsSupervise/SuperviseAssetDashPage.tsx:101`.

## 3. Luồng dữ liệu
FE gọi qua Mobile BFF, base tương đối `/gis` — `src/services/gis/endpoint.ts:40`.

1. Mở màn: khách → khối «Đăng nhập để xem bản đồ tài sản» + nút `/dang-nhap` — `GisMapPage.tsx:2573`; có token → bản đồ nền, **chưa tải lớp nào** (không loại được tick, `routeOn=false` — `GisMapPage.tsx:661`).
2. Header «Lọc» lần đầu → `GET api/v1/gis/summary-by-type` — `GisMapPage.tsx:2243` → sheet «Loại tài sản» (count > 0, sắp giảm dần) — `GisMapPage.tsx:3523`.
3. Tick loại → `loadCheckedType`: zoom ≤ 8 → `GET api/v1/gis/clusters?layer&zoom&bbox` — `src/services/gis/loadCheckedType.ts:37`; zoom > 8 → `GET api/v1/gis/geojson/{type}?bbox&lod=detail&take=300` (trang tiếp `skip`, tối đa ~900) — `loadCheckedType.ts:43`. Tải lại khi pan/zoom (debounce 320 ms) — `GisMapPage.tsx:1073`. Pin = Leaflet marker — `GisMapPage.tsx:1430`.
4. Tick «Tuyến đường» → `GET api/v1/gis/geojson/tuyen-duong?lod=corridor&take=500` — `GisMapPage.tsx:1103`.
5. Gõ «Tìm trên bản đồ…» (debounce 320 ms, `GisMapPage.tsx:139`) → xóa cache, tải lại các loại đang tick với `search` — `GisMapPage.tsx:808`.
6. Bấm pin → sheet GIS-09 (Tên · Mã TS · Trạng thái · Cập nhật · KM · Định vị · Tuyến) — `GisMapPage.tsx:1463`, `:2987` → «Xem chi tiết» → `/tai-san/danh-sach?id={id}` — `GisMapPage.tsx:3023`.
7. `?focus={id}` + map sẵn sàng + có token → `GET api/v1/asset/road-assets/{id}` — `GisMapPage.tsx:1760` → pin + flyTo zoom 14 + mở sheet; thiếu tọa độ / lỗi → toast «Thiếu tọa độ…» + fit toàn bản đồ — `GisMapPage.tsx:1764`.
8. Header «☰ Danh sách» → `/tai-san/danh-sach` — `GisMapPage.tsx:2553` · chip Tiêu chuẩn / Vệ tinh · «Vị trí của tôi» (`locateUserOnMap`) — `GisMapPage.tsx:3413`, `:2219`.

State giữa màn: chỉ URL (`?focus=` · `?search=` — `GisMapPage.tsx:589`, `:611`); cache lớp `typeCacheRef` khóa `search|type|zoom|bbox` — `GisMapPage.tsx:1040`. Không Redux slice riêng.

## 4. Quyền & luật nghiệp vụ
- Thấy màn: FE chỉ kiểm `hasAccessToken()`, không permission code; route dưới `WebRmmsShellLayout`, không guard riêng — `GisMapPage.tsx:592`, `src/index.tsx:968`.
- BE `api/v1/gis/*` (summary-by-type · clusters · geojson/{layer}): không attribute quyền, chỉ JWT (FallbackPolicy) — `api/src/RMMS.Service.Api/Domains/Gis/Controllers/GisMapController.cs:10`.
- BE `road-assets/{id}` (`?focus=`): `rmms-asset:road-assets:read` | `rmms-mobile:asset:read` — `api/src/RMMS.Service.Api/Domains/Asset/Controllers/RoadAssetsController.cs:65`.
- Legend cố định `ts` ở nhánh này (`setLegend` không được gọi); chip «Tài sản» GIS-08 chỉ hiển thị; lớp Sự cố không có nút bật (`scOn` chỉ đổi ở chip phone) — `GisMapPage.tsx:639`, `:3441`.
- Theo code, layer hành lang chỉ visible khi `routeOn && (phonePublic || legend all|corridor)` → ở `/ban-do` tick «Tuyến đường» vẫn tải geojson nhưng layer `visibility: none` — `GisMapPage.tsx:1612`.
- «Xem chi tiết» disabled khi pin không có `id` (vd cụm) — `GisMapPage.tsx:3016`.
- Ngưỡng cụm `CLUSTER_MAX_ZOOM = 8` — `src/services/gis/loadCheckedType.ts:5`.
- Gợi ý tìm (`search-suggest`), tab Bản đồ số / Cao tốc, chip Lớp / Dữ liệu / Cầu yếu / Sự cố, sheet đoạn tuyến: chỉ khi `phonePublic` — không có ở `/ban-do` — `GisMapPage.tsx:2586`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `GisMapPage` (`/ban-do`):
- Header shell «Bản đồ tài sản» + action ☰ Danh sách · Lọc
- Khách: khối text + nút Đăng nhập
- Search input «Tìm trên bản đồ…» → Map canvas (nền vector + pin / cụm tài sản) → Retry bar · Empty hint
- Chip row nền: Tiêu chuẩn · Vệ tinh · Vị trí của tôi → Chip legend «Tài sản»
- Bottom sheet tài sản: Đóng · Xem chi tiết + 7 dòng thông tin
- Bottom sheet Lọc: checkbox Tuyến đường + list loại (icon · tên · số lượng) + skeleton

Native-only: bản đồ native (cụm theo zoom, bbox khung nhìn) · GPS cho «Vị trí của tôi» · deep link `/gis?focus={id}` → `/ban-do`.

## 6. Bẫy đã biết
Chưa có (`LEARNINGS.md` không có dòng `[ban-do]` / `[*]`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/GisMapPage.tsx` | `09daf9e930d97773b7a7582b153085f89eea7329` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/WebRmmsGisLayout.tsx` | `febcea50ad1d6f88630882c7cc8df8fefd03d18b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/paths.ts` | `8147b2f389e76d6f6942cd0cbe4767215915838b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsGis/aliasRedirects.tsx` | `454ced91c6875814c6bdf82d4ef409f8839bc19e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/gis/loadCheckedType.ts` | `07aa89eaecf27611c65db85e2d61746e886436b2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/gis/endpoint.ts` (neo, span 22) | `ab008113eef74690b35393854fd742e980ea8e70` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/assetList/endpoint.ts` (neo `fetchById`, span 10) | `e55bc23d8326828ebc03b5b2cbb95050f12527b1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo route `ban-do` · `gis`, span 3) | `c08b1084e2b31df7c0de41961eeab3264977c2b8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetHub/paths.ts` (neo) | `2ff8d5a992f71b4ccd5e2076a178ebefb16857b3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetHub/AssetHubPage.tsx` (neo) | `9db74aa49f268f7e8b5cf43c56296517abb3502f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetList/paths.ts` (neo) | `d48464fe6d2c086ae65bf5919fe893401d3512a2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsSupervise/SuperviseAssetDashPage.tsx` (neo) | `0512b78d55b18a52f5739389d1c631a8a59e3dc4` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Gis/Controllers/GisMapController.cs` (neo) | `22513cf26229495f89ee59b52520f3d892211836` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Asset/Controllers/RoadAssetsController.cs` (neo `{id:guid}`, span 5) | `f8e9a9f598735195f03296d52fd0996e82abc93f` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsGis` (33 file).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-gis.md` |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-gis` (status `done`, prototype `ui/prototype/index.html`) |
| L4 App | ✅ | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsGis/` |
| L5 State | ✅ | `specs/web-rmms-gis/STATUS.md` · state cục bộ + URL |
| L6 API | ✅ | `Linm.RMMS.WebService` `GisMapController` (`api/v1/gis`) · `RoadAssetsController` |

**Tài liệu:** `docs/context/features/web-rmms-gis.md` · `specs/web-rmms-gis/` · (chưa gán `hangMucCode` — xem `docs/tinh-nang/02-gis/` nếu cần, chưa xác nhận khớp hạng mục).
