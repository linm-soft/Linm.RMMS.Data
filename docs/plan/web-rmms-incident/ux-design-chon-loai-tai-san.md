# UX design — Chọn loại tài sản theo nhóm (RMMS phone web)

| | |
|--|--|
| Ngày chốt | 2026-12-22 |
| Màn | Bước `screen === 'pick'` của `Linm.Web.RMMS.Mobile/src/pages/WebRmmsIncident/IncidentCreatePage.tsx` (dòng 1491–1613) |
| Prototype | https://claude.ai/artifact/AFdWy8xogtLDskAtA4JLHG (khung Hiện tại · A · B · **C** · Spec) |
| Phương án | **C — Nhóm gập + «Dùng nhiều nhất»** |
| Variants | `/van-de/moi` (Ghi nhận sự cố) và `/phan-anh` (Phản ánh hiện trường): cùng `IncidentCreatePage`, một lần sửa. Chưa áp iOS / Android |
| Trạng thái | Đã code 22/12/2026 (chưa commit · chưa chạy backfill trên DB) |

## 1. Vì sao

Người ở hiện trường mở màn này để chọn loại tài sản bị hư rồi ghi nhận sự cố. Hiện tại họ **phải cuộn quá dài và khó tìm đúng loại**: 45 loại nằm trong lưới 2 cột, ô cao 108 px, tổng cộng khoảng 23 hàng (cuộn chừng 2.700 px), và không chia nhóm.

Thành công nghĩa là: loại người đó hay dùng nằm ngay trên đầu; các loại còn lại tìm được bằng cách mở một nhóm, không phải cuộn cả danh sách.

**Mục tiêu**
- Chia 45 loại thành 7 nhóm dễ đoán, có thể gập / mở.
- Mục «Dùng nhiều nhất»: 3 loại người đó đã tạo sự cố nhiều nhất, đếm từ DB.
- Ô tìm kiếm vẫn tìm trên cả 45 loại.

**Không làm**
- App native iOS / Android (cả việc native gửi mã loại khi tạo sự cố).
- Vẽ icon cho 9 loại đang dùng icon tròn dự phòng.
- Xếp hạng theo cả đơn vị.

**Coi là thất bại nếu**
- Ô tìm kiếm bị giới hạn trong nhóm đang mở.
- Offline thì màn chọn loại trống.
- Màn danh mục loại tài sản (admin) không lưu được nhóm mới.

## 2. Vấn đề của màn đang chạy

1. 45 loại, lưới 2 cột, ô 108 px → một màn chỉ thấy khoảng 12 ô.
2. Không có nhóm; thứ tự theo `SortOrder`.
3. `fieldReflectEndpoint.fetchAssetTypes` bỏ trường `groupCode` dù API có trả về.
4. Nhóm trong DB (`GIAO_THONG, ATGT, KET_CAU, HTKT, TRAM, THOAT_NUOC`, từ `Seed_AssetTypeDefaults`) không khớp `AssetTypeService.GroupOptions` (`THOAT_NUOC, AN_TOAN, GIAO_THONG, NHA_TRAM, KHAC`). Hệ quả: sửa một loại thuộc nhóm `ATGT` ở màn danh mục sẽ bị từ chối.
5. `rmms_incidents` chỉ lưu `AssetLabel` (tên loại dạng chữ), không lưu mã loại → chưa đếm được loại nào hay dùng.

## 3. Các phương án đã cân nhắc

| Quyết định | Các phương án | Đã chọn | Lý do |
|---|---|---|---|
| Nguồn nhóm | (1) dùng `groupCode` đang có · (2) gán lại nhóm trong DB · (3) FE tự đặt bảng nhóm | **(2)** | (1) có nhóm «Giao thông» chiếm khoảng một nửa danh sách nên vẫn phải cuộn dài. (3) tạo ra hai cách chia nhóm, loại mới thêm sẽ rơi vào «Khác». (2) giữ một nguồn dữ liệu và admin vẫn sửa được |
| Bố cục | A chip nhóm + mục 3 cột · B chọn nhóm trước rồi chọn loại · C nhóm gập + mục dùng nhiều | **C** | Loại hay dùng ở ngay đầu; các nhóm gập lại vừa trong một màn |
| Đếm «Dùng nhiều nhất» | thêm cột `AssetTypeCode` vào sự cố · bảng tracking riêng | **Cột trên sự cố** | Một nguồn dữ liệu; báo cáo theo loại cũng dùng được; sự cố cũ có thể điền mã bằng cách khớp tên |
| Phạm vi đếm | theo người · theo đơn vị · theo người, chưa có thì lấy đơn vị | **Theo người** | Người tuần cầu thấy Cầu / Kè, người tuần mặt đường thấy Mặt đường |
| Ô loại (`ux_component`) | `layout` (3 cột, cao 86, chữ 14) · `current` (2 cột, 108, 18) | **layout** | `.assetCard` chỉ dùng ở màn này |

## 4. Thiết kế đã chốt

### 4.1 Màn chọn (khung C)

| # | Khối | Nội dung |
|---|------|----------|
| 1 | Header | Giữ (`.topbar`, `incident.pick.title`) |
| 2 | Đã / Chưa xác định | Giữ (`.identify`, `data-field=assetIdentify`) |
| 3 | Ô tìm | Giữ (`.searchField › .search`). Khi có chữ: ẩn «Dùng nhiều nhất», mở mọi nhóm có kết quả, ẩn nhóm không có kết quả. Tìm không phân biệt dấu |
| 4 | Dùng nhiều nhất | `.sectionLabel` «Dùng nhiều nhất» + lưới 3 cột, tối đa 3 ô. Không có dữ liệu (người mới, API lỗi, offline chưa từng tải) → ẩn cả mục |
| 5 | Nhóm | 7 hàng (kiểu `.cardGroup` / `.row`), mỗi hàng là một `button` có `aria-expanded`: 3 icon đầu · tên nhóm · số loại · chevron. Mỗi lần chỉ mở một nhóm. Mặc định mở nhóm đầu tiên. Nhóm mở hiện lưới 3 cột |
| 6 | Ô loại | `.assetCard` cỡ nhỏ: 3 cột, `min-height` 86, chữ 14, bo 12. Thêm `data-testid=asset-type-{CODE}` |
| 7 | Chưa xác định → Tiếp tục | Giữ (`.actionBar`) |

Bấm ô loại → `pickAsset(row)` như hiện tại.

### 4.2 Bảy nhóm (thay `GroupCode` trong `rmms_asset_types`)

| Thứ tự | GroupCode | Tên | Loại |
|---|---|---|---|
| 1 | `MAT_DUONG` | Mặt đường & lề | PAVEMENT, SHOULDER, ROAD_MARKING, ROAD_STUD, INTERCHANGE, RAIL_CROSS |
| 2 | `CAU_HAM` | Cầu – hầm – kè | BRIDGE, TUNNEL, UNDERPASS, PONTOON, RETAINING, SLOPE_PROTECT |
| 3 | `THOAT_NUOC` | Thoát nước | CULVERT_X, DITCH, SPILLWAY |
| 4 | `BIEN_BAO` | Biển báo & tín hiệu | TRAFFIC_SIGN, GANTRY_SIGN, TRAFFIC_SIGNAL, KM_POST, DELINEATOR, CONVEX_MIRROR, LIGHTING, ITS_CAMERA |
| 5 | `AN_TOAN` | Hộ lan & phân cách | GUARDRAIL, MEDIAN, ANTI_GLARE, TRAFFIC_ISLAND, CRASH_CUSHION, NOISE_BARRIER |
| 6 | `NHA_TRAM` | Nhà – trạm – bến | STATION_HOUSE, BUS_STATION, BUS_STOP, EMS_POST, TOLL, FERRY, REST_AREA, PARKING, WEIGH_STATION, COUNT_STATION, RESCUE_STATION, RESCUE_VEHICLE |
| 7 | `HANH_LANG` | Hành lang & cây xanh | BOUNDARY, GREEN, ROW_UTIL, LAND_ROW |
| 8 | `KHAC` | Khác | Loại có nhóm không nằm trong danh sách trên (loại admin mới thêm). Chỉ hiện khi có loại |

### 4.3 Backend (`Linm.RMMS.WebService`)

1. **Schema** `Schema_IncidentAssetTypeCode`: thêm cột `rmms_incidents.AssetTypeCode` (nullable) và index `(CompanyId, ReporterUserId, AssetTypeCode)`. Cặp `.cs` + `.Designer.cs`.
2. **Seed** `Seed_IncidentAssetTypeCodeBackfill`: điền `AssetTypeCode` cho sự cố cũ bằng cách khớp `AssetLabel` với `rmms_asset_types.Name` (không phân biệt hoa/thường, bỏ khoảng trắng). Không khớp → để null.
3. **Seed** `Seed_AssetTypeGroups`: gán lại `GroupCode` cho 45 mã theo bảng 4.2, rồi chuyển **mọi loại còn lại** có `GroupCode` ngoài 8 mã mới (loại admin tự thêm còn mang `ATGT`, `KET_CAU`, `HTKT`, `TRAM`, `GIAO_THONG`…) sang `KHAC`. Idempotent.
4. `AssetTypeService.GroupOptions` = 8 nhóm theo thứ tự 4.2. Màn danh mục (MFE Integration) lấy nhóm từ `init-data` nên tự có nhóm mới.
5. `CreateIncidentRequest` / `UpdateIncidentRequest` (`LINM.RMMS.Incident.Models`) thêm `AssetTypeCode?`. Service lưu dạng trim + upper. BFF chỉ chuyển nguyên body nên không cần sửa khi tạo / sửa sự cố. **Server không tự điền mã** khi client không gửi: chỉ sự cố tạo từ web (và sự cố cũ được backfill ở bước 2) mới được đếm. App native, AI Vision và nháp offline tạo trước khi deploy không được đếm.
5b. Danh sách loại khai báo cứng trong `RoadAssetCatalogHandler.EnsureTypesAsync` (cả `Linm.RMMS.WebService` và `Linm.RMMS.AssetService`): đổi nhóm sang 8 mã mới, để DB mới không tạo lại loại mang nhóm cũ. Không thêm migration bên AssetService, trừ khi repo đó có bảng loại tài sản riêng (builder kiểm tra và báo lại).
6. API mới `GET api/v1/incident/incidents/asset-type-top?take=3` → `[{ code, name, groupCode, count }]`:
   - lọc theo tenant và `ReporterUserId` = người đang đăng nhập, bỏ `AssetTypeCode` null, chỉ lấy loại còn `IsActive`;
   - sắp theo `count` giảm dần, hòa thì sự cố mới nhất trước;
   - `take` tối đa 10.
   - BFF `IncidentsBffController` thêm route chuyển tiếp tương ứng (`web-bff/api/v1/incident/incidents/asset-type-top`).

### 4.4 Frontend (`Linm.Web.RMMS.Mobile`)

1. `AssetTypeOption` thêm `groupCode`. `fieldReflectEndpoint.fetchAssetTypes` map `groupCode` từ API. Seed offline lưu luôn `groupCode`.
2. `incidentEndpoint.fetchAssetTypeTop()` gọi API ở 4.3-6. Kết quả lưu vào seed offline; offline thì dùng bản lưu lần cuối.
3. Payload tạo sự cố gửi `assetTypeCode` (bằng `asset.value`; «Chưa xác định» → không gửi). Sự cố lưu offline mang theo `assetTypeCode` và được đếm khi đồng bộ lên.
4. Màn chọn dựng theo 4.1. Nhóm dựng từ `groupCode`; tên nhóm lấy từ lookup.
5. Nhãn mới (lookup + `labelOf` fallback): `incident.pick.topUsed` «Dùng nhiều nhất», `incident.pick.group.{CODE}` cho 8 nhóm, `incident.pick.groupCount` «{n} loại» (nếu cần cho trình đọc màn hình).
6. CSS mới trong `WebRmmsIncident/styles.module.css`: `.assetGrid3`, `.assetCardSm`, `.assetGroup`, `.assetGroupHead`. Dùng lại token `--rmms-fr-*`.

## 5. Quyết định của người thiết kế (chưa được user chốt riêng)

- Mặc định mở nhóm đầu tiên (Mặt đường & lề); mỗi lần chỉ mở một nhóm.
- Hòa số lần thì loại có sự cố mới nhất xếp trước; `take` tối đa 10.
- Vẫn backfill sự cố cũ bằng cách khớp tên, chạy một lần. Câu trả lời «chỉ đếm sự cố tạo từ web» áp cho sự cố mới về sau.
- Offline: dùng bản top 3 lưu lần cuối; chưa từng tải thì ẩn mục.

## 6. Gap / để builder quyết

- 9 loại chưa có icon (Bãi đỗ xe, Trạm cân, Trạm đếm xe, Trạm cứu nạn, Camera ITS, Tường chống ồn, Cầu phao, Xe cứu hộ, Tràn): giữ icon dự phòng.
- Cách khớp tên khi backfill (có dùng `LegacyAliases` không): builder chọn, ghi số dòng khớp / không khớp vào báo cáo.
- Màn đổi loại tài sản trên sự cố đã tạo (nếu có) cũng gửi `assetTypeCode`.
