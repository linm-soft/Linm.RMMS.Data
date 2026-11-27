# Implement — web-rmms-ph-map

> Status: **done** · role `dev` · `/agent-dev-oms-map` · task `task_fd01ed28`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T05:45:00.000Z`  
> contentHash: `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-map` |
| changeScope | `edit_page` |
| packKind | `map` |
| formPattern | Mobile Map(+tra cứu RO) Full phone ≤430 · no write/draw P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Gis · **wire-only** |
| BFF | Mobile.Bff `:5202` · existing `gis/*` · **cấm** invent PhMap* / ERP.* |
| productRoute | `/cuc/ban-do-so` |
| mfeStdRoute | `/web-rmms-ph-map` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| peerStdUrl | `http://localhost:9301/web-rmms-gis` |
| Leave | dirty search → `LeaveConfirmModal` · **0** native alert |

## Summary

Phone Bản đồ số RO: hub 1 nút → `/cuc/ban-do-so`; std alias `/web-rmms-ph-map`; Live Gis clip stack (peer GIS); Auth `next=/cuc/ban-do-so`; Leave on dirty search; **no** new BE entity/migration/endpoint.

## Tasks done

| id | Result |
|----|--------|
| T-BE-GIS-01 | Wire Live GET via `GisMapPage` + `gisEndpoint` (geojson types/corridor/incidents · layers · tiles via VnClipMap · opt focus `asset/road-assets/{id}`) · **no** PhMap* |
| T-UI-MAP-01 | `PhMapPage` ≤430 · zones PH-* · OMS R1–R11 (clip Tiêu chuẩn/Vệ tinh · fitVnClipMap · popup-only · host→bar) · **cấm** OSM.org chip |
| T-UI-MAP-FORM-01 | RO popup (hide «Xem chi tiết») · dirty search Leave |
| T-UI-LEAVE-01 | `useFormLeaveGuard` + `LeaveConfirmModal` on back hub |
| T-UI-UX-01 / T-UI-RESP-01 | Phone shell · empty/error toast reuse GIS · title/aria chips |
| T-PERM-01 | `hasAccessToken` → `mapLogin` · `isPublicCucPath` includes `/cuc/ban-do-so` |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhMap/PhMapPage.tsx` | NEW — shell + Leave + embed Gis |
| `src/pages/WebRmmsPhMap/paths.ts` | NEW — SSOT routes |
| `src/pages/WebRmmsPhMap/styles.module.css` | NEW — ≤430 flex fill |
| `src/pages/WebRmmsGis/GisMapPage.tsx` | `phonePublic` · `onSearchDirtyChange` · `?search=` init · hide detail CTA |
| `src/pages/WebRmmsCucPublic/paths.ts` | `map` → `/cuc/ban-do-so` · `mapLogin` |
| `src/pages/WebRmmsCucPublic/InfoHubPage.tsx` | hub map zone PH-HUB |
| `src/services/auth/viewRole.ts` | public path ban-do-so |
| `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` | ACTIVITY_TAILS +ban-do-so |
| `src/index.tsx` | routes product + std alias |
| `src/dev/devRoutes.ts` | PH map group |
| `webpack.config.js` | MOUNT_GUIDE +web-rmms-ph-map |

## BE / Step 4b

- DOMAIN-MAP row `web-rmms-ph-map` → Gis (already)  
- API mới / Entity / Migration / BFF invent: **none** (SA XCO=get_only)  
- Verify: `dotnet build Linm.RMMS.WebService.sln`

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (warnings size only) |
| BE `dotnet build` | **PASS** (recorded in compact) |
| e2e / start:std | **PASS** — QA `task_6fdf15a5` S0,S1,QA-20 · screens PNG |

## QA verdict

- **PASS** · method e2e runtime · docker + start:std · PNG `qa/screens/{S0,S1,QA-20}.png`  
- Visual: Live VN · Vệ tinh · UTF-8 · no CRASH/BLANK/DUP  
- next: `/agent-review*` · phase=`review` · **cấm** phase=done

## Notes

24/11/2026 `/edit-web-mobile`: trên `/cuc/ban-do-so`, ô tìm gọi `GET gis/geojson/all?lod=detail&search=` (RoadAssets gov, BE lọc). Tuyến bật sẵn. Bấm pin hoặc tim tuyến mở sheet: `GET gis/route-design` bind lý trình, làn, bề rộng, tốc độ; dải bình đồ chỉ vẽ số API trả; nút Xem Google Maps mở `https://www.google.com/maps?q=lat,lng`. Nút «Xem chi tiết» trên phone vẫn ẩn. Verify: `yarn typecheck` MFE · `dotnet build` API.

24/11/2026 `/rmms-web-mobile-ban-do` theo ảnh `ref-repo/khu-2-app/img`:

- FE `WebRmmsGis/GisMapPage.tsx` (nhánh `phonePublic`) · `PhoneMapPanels.tsx` (mới) · `lookupStatic.ts` · `styles.module.css`.
- Tab Bản đồ số / Cao tốc. Ô tìm nổi trên bản đồ, danh sách kết quả là đúng các điểm `geojson/all?search=` trả; bấm dòng thì bay tới điểm và mở thẻ.
- Chip: Lớp (sheet loại tài sản sẵn có) · Dữ liệu (danh sách điểm đang vẽ) · Cầu yếu (`geojson/cau?lod=detail&status=can_bao_tri`, số trên chip = `total`) · Sự cố (`geojson/incidents`).
- Thẻ chi tiết: tiêu đề + hàng nhãn–giá trị, hàng trống thì ẩn; bấm tim tuyến thì tiêu đề là lý trình + tên tuyến từ `route-design`.
- Cao tốc: `geojson/tuyen-duong?lod=corridor&route=CT`; Danh mục tuyến có link Google Maps và Chỉ đường (bỏ chiều dài: các đoạn tuyến trả về chồng nhau nên số đo sai).
- BE `GisService.cs`: lớp tài sản lọc theo `status`; `route` lọc luôn tuyến đã bake. `GisMapDtos.cs` sửa chú thích `Status`.
- Không làm vì API chưa có số liệu hoặc phone cấm ghi: My Maps, Địa bàn, Thêm cầu, Báo sự cố, Sửa; biển báo, cấp công trình, bề rộng, vượt, năm khai thác, văn phòng của cầu; km đang khai thác / thi công / quy hoạch của cao tốc.
- Verify: `yarn typecheck` MFE PASS · `dotnet build` API PASS · chạy stack local + Playwright trên `:9301` (tìm, thẻ, chip, Cao tốc) PASS. Local chưa có hàng cầu nên chip Cầu yếu chưa có số.

24/11/2026 `/data-gov-integration` — ô tìm bản đồ theo data gov (`gov-vn`, không seed):

- Trước: tìm chỉ so chữ trong mã, tên, tuyến, mã loại. «biển báo» ra 5 / 223.708 hàng `TRAFFIC_SIGN`; «cầu» ra gương cầu; «tram thu phi» ra 1 / 51; «QL.1 Km467» và «nút giao QL.1» ra 0.
- BE `Domains/Gis/Services/GisAssetSearch.cs` (mới) + `GisService.LoadInventoryAsync`: tách ô tìm thành mã tuyến (`QL.1`, `ql 14b`, `CT.01`), lý trình (`Km467`, `km 467+500` → tài sản trong Km đó), và chữ. Chữ so với tên loại trong `rmms_asset_types` trước (không cần dấu), hàng đúng loại xếp trước hàng chỉ nhắc chữ đó trong tên.
- Tuyến trong ô tìm khớp đúng mã (`QL.1`, `QL.1-…`), không kéo theo QL.10–QL.19.
- Lớp tim tuyến (`tuyen-duong`) giữ cách tìm cũ; phone không gửi `search` cho lớp này nên tim tuyến vẫn hiện khi gõ.
- FE: dòng kết quả có tên loại; khi API đếm nhiều hơn số điểm vẽ thì hiện «Hiện n / tổng».
- Gap: tên tài sản gõ không dấu chưa tìm được (DB chưa có extension `unaccent`); local chưa có hàng `BRIDGE` / `TUNNEL` nên «cầu» chỉ ra cầu phao rồi tới hàng có chữ «cầu» trong tên; lý trình chỉ theo Km nguyên vì `KmFrom` là chuỗi.
- Verify: `dotnet test` `GisAssetSearchTests` 12/12 PASS · gọi API local 16 câu tìm · Playwright `:9301` «bien bao QL.1 Km467» PASS.

24/11/2026 NOTE-PH-MAP-25 — bản đồ đoạn tuyến (design `design/2026-11-24-ban-do-doan-tuyen-design.md`, plan `plan/2026-11-24-ban-do-doan-tuyen-plan.md`):

- Shipped BE (WebService `dev`, fd469da..15d658d trừ b511538 của user): `GisLineMath`, `RoadAsset.KmFromNum/KmToNum/RouteCanon` + migration `Schema_RoadAssetKmNum` (chỉ cột + index, backfill từ `KmFrom` sẵn có), `GisKmCalibration` (cọc Km chiếu lên tim tuyến bake, mỗi part một calibration), `GisSegmentGeometry`, API `gis/route-segments` · `route-segments/{code}` · `route-segments/at` · `route-segments/{code}/straight-plan?km=` · `gis/search-suggest`, warm-up cache khi khởi động.
- Shipped FE (Mobile `dev`, 591ae92..6d6c424): `shared/map/routeColorSsot.ts` (QL1 #EF6C00 · CT #B71C1C · QLHCM #1565C0 · palette cho tuyến khác), lớp đoạn tuyến (nét đứt mờ khi km-chain/endpoints/`sectionAmbiguous`), `RouteSegmentSheet` + chooser khi chồng đoạn, `StraightPlanView` (tờ 1 Km, ký hiệu thật, ⚠ sự cố), `SearchSuggestList` (dính dưới ô tìm, đè chip; Enter vẫn thả pin + mở danh sách).
- `coordSource` theo tuyến (Task 4 fix → Task 7b, build cuối): QL1 90 = 81 centerline / 6 km-chain / 3 endpoints, 7 `sectionAmbiguous`; CT Bắc–Nam phía Đông 38 = 37 / 0 / 1, 19 `sectionAmbiguous`; QLHCM 43 = 43 / 0 / 0. Live 24/11 (docker rebuild): QL1 80 centerline + 1 centerline-ambiguous + 6 km-chain-ambiguous + 3 endpoints; CT 18 + 19 ambiguous + 1 endpoints; QLHCM 43 centerline.
- Kiểm chứng §8 (Task 13, docker API rebuild + Mobile BFF :5202):
  - BFF parity `route-segments`: QL1 90 = 90 · CTBACNAMPHIADONG 38 = 38 · QLHCM 43 = 43 — PASS.
  - `route-segments/at` trên tim QL1 ~Km648 → `rmd_826` «QL.1 - Quảng Trị» Km641–657.1, 4 làn, 19,5 m — PASS. Sự cố 0 = SQL 0 (rmd_563: 18 = SQL 18) — PASS. Biển báo 564 = SQL; BRIDGE/TUNNEL `hasKm=false` → «chưa có dữ liệu» — PASS.
  - Chồng đoạn Km~688: `rmd_558` + `rmd_3495-2` — PASS (2 dòng chooser). Gap dữ liệu: `rmd_3495-2` (tuyến tránh lũ BOT) vẽ trùng tim QL1 chính.
  - Bình đồ `rmd_826` Km641: 27 TRAFFIC_SIGN = SQL 27, tờ 1/17 — PASS.
  - Gợi ý: «quốc lộ 1» chỉ ra QL.1 (không QL15A/QL48E) · «Km650» nhóm Lý trình · «quang tri» nhóm Đoạn tuyến · «biển báo QL.1 Km467» nhóm Tài sản — PASS (API qua BFF).
  - Không seed/HasData/CSV/JSON mới — PASS. `dotnet build` 0 lỗi · `dotnet test` 249/249 · `yarn typecheck` · `yarn build` · 44 node test — PASS. `yarn lint`: eslint chưa cài trong repo (không chạy được).
  - Ảnh chụp trình duyệt (màu, nét đứt, thẻ, bình đồ, danh sách gợi ý) chưa chụp: `/cuc/ban-do-so` cần đăng nhập, chưa có tài khoản QA (`QLBD_USER`/`QLBD_PASSWORD`).

## Debt / defer

- (none P1) — filter sheet vẫn trong GisMapPage embedded (peer GIS); phone P1 RO đủ AC  


## OMS checklist (abbrev)

R1 Live · R2 clip chips · R3 title/aria · R4/R4b full flex · R4c host→bar · R5/R5b · R6 icons · R7b corridor · R7c popup-only · R11 fitVnClipMap · R-UX · R-LEAVE — **PASS** implement

## 2026-11-25 — Straight plan viewer A + segment-label assets

BE `StraightPlanSheet.SegmentKmLabel` / `MatchesSegmentLabel` · `RouteSegmentService.StraightPlanBySegmentLabelAsync` · DTO `MatchedSegmentLabel` (bỏ `StraightPlanSheet.KmRepeats`). Phone `StraightPlanView` (`PlanViewport`) · `straightPlanModel` (`PlanView`, `planFitScale`, `planZoom`, `planRotate`, `planTransform`, `planWindow`) · `lookupStatic` `plan.zoomIn/zoomOut/fit/rotate/viewing/noAssetsOnSegment` · CSS `.planViewport…`. Plan: `docs/plan/web-rmms-ph-map/2026-11-25-straight-plan-viewer-plan.md`.

## 2026-11-26 — In bình đồ (Mẫu 10) + nút In trên header

`StraightPlanPrintModal` · `print/straightPlan/straightPlanPrint.ts` (PDF iframe named `@page` + Word OOXML 2 section). Nút In = icon `print` trên shell header qua `useShellHeaderActions` (như nhật ký tuần đường), bỏ nút In khỏi `planBar`. `shellHeaderStore.claimShellActions` thành stack: đóng overlay trả lại action của trang dưới.
