# Thiết kế — Bản đồ đoạn tuyến `/cuc/ban-do-so` (tô màu tuyến · chi tiết đoạn · bình đồ duỗi thẳng · tìm kiếm)

- Ngày: 24/11/2026 · Trạng thái: **chờ duyệt**
- Màn: `/cuc/ban-do-so` (web-mobile, `Linm.Web.RMMS.Mobile` → `src/pages/WebRmmsGis/GisMapPage.tsx`, bọc bởi `WebRmmsPhMap/PhMapPage.tsx`)
- Nối tiếp: `ui/design.md` NOTE-PH-MAP-24 / 24B / 24C (tìm kiếm gov, chip Lớp/Cầu yếu/Sự cố, thẻ chi tiết nhãn–giá trị)
- Prototype tham khảo đã duyệt hướng: `ban-do-prototype-v2.html` (5 tab, dữ liệu khu-2). Đây **không** phải code để chép.

## 1. Vì sao làm

Hệ thống tuần đường / tuần kiểm bảo dưỡng đường bộ (Khu QLĐB II trước). Cán bộ quản lý cần mở bản đồ và:

- thấy các tuyến phân biệt bằng màu,
- bấm một tuyến để xem **toàn bộ thông tin đoạn tuyến** đang quản lý,
- thu bản đồ vào đúng đoạn đó,
- mở **bình đồ duỗi thẳng** của đoạn (Mẫu 10 QĐ 1072/QĐ-CĐBVN),
- tìm nhanh đoạn tuyến, tài sản, lý trình hoặc sự cố trong một ô tìm kiếm, gợi ý ngay khi gõ như ô tìm kiếm Google.

Mọi con số phải lấy từ **dữ liệu thật đã import** (quy tắc `/data-gov-integration`: GOV-IMP-01/03, không seed, không bịa).

## 2. Mục tiêu / Không làm / Thất bại nếu

**Mục tiêu**
1. Mỗi tuyến có một màu cố định, sinh tự động theo mã tuyến. Có chú giải.
2. Vẽ theo **từng đoạn tuyến** (`rmms_route_design_segments`), bám tim đường đã dựng sẵn (`rmms_gis_route_geoms`, OSRM).
3. Bấm một đoạn thì:
   - mở thẻ chi tiết đầy đủ (thông số đoạn, mặt cắt, thống kê tài sản, thống kê sự cố),
   - bản đồ thu vào đoạn,
   - có nút mở bình đồ duỗi thẳng của đoạn.
4. Bình đồ duỗi thẳng tự sinh, **mỗi tờ 1 km**, theo bố cục Mẫu 10, từ tài sản thật trong khoảng Km đó.
5. Ô tìm kiếm gợi ý theo nhóm: Đoạn tuyến · Lý trình · Tài sản · Sự cố. Chọn một gợi ý thì bản đồ bay tới và mở chi tiết.

**Không làm (đợt này)**
- Màu theo VP. Dữ liệu VP theo lý trình của Khu II chưa có trong DB; chỉ Khu I có `rmms_org_route_scope_segments`.
- Import cầu và hầm. DB hiện **0 dòng BRIDGE/TUNNEL**. Lớp và thống kê vẫn viết theo `Type`, nên sẽ tự hiện khi có dữ liệu.
- Báo cáo tổng cục, sơ đồ phân cấp, lọc theo vai trò: các đợt sau.
- Trang máy tính `/gis/tai-san`: làm sau, dùng lại API của đợt này.
- Ghi hoặc sửa dữ liệu trên điện thoại. Màn này chỉ xem (NOTE-PH-MAP-24B).
- Xuất PDF bình đồ: đợt sau. Đợt này chỉ xem trên màn hình.

**Thất bại nếu**
- Bất kỳ con số nào không lấy từ DB, hoặc ô thiếu nguồn hiện số giả.
- Đường đoạn tuyến vẽ thẳng giữa hai đầu khi đã có tim đường dựng sẵn.
- Ô tìm kiếm chậm hơn khoảng 1 giây trên dữ liệu Khu II, hoặc UI lọc lại kết quả BE (NOTE-PH-MAP-24C: BE lọc, UI không lọc lại).
- Bình đồ lấy biển hoặc tài sản ngoài khoảng Km của tờ.

## 3. Dữ liệu thật (đã kiểm DB local 24/11/2026)

| Nguồn | Bảng | Hiện có | Dùng cho |
|---|---|---|---|
| Đoạn tuyến | `rmms_route_design_segments` (set `khu-1-tuyen`, nguồn "Tuyến Khu 2.xlsx") | 181 đoạn: QL1 90 · CTBACNAMPHIADONG 46 · QLHCM 43 · QL48B 1 · DUONGNHANH 1. Có tọa độ đầu/cuối: 74 | Đường vẽ, thẻ chi tiết, mặt cắt bình đồ |
| Tim đường | `rmms_gis_route_geoms` (Status=Ok) | 355 dòng / 149 mã tuyến. Cùng mã canon với `RouteCanon` (QL1, CTBACNAMPHIADONG, QLHCM) | Hình học đoạn |
| Tài sản | `rmms_road_assets` (gov-vn) | TRAFFIC_SIGN 223.708 · KM_POST 22.045 · GUARDRAIL 50.335 · DELINEATOR 37.303 · INTERCHANGE 6.989 · LIGHTING · DITCH · RETAINING … · **BRIDGE/TUNNEL = 0** | Thống kê đoạn, bình đồ, tìm kiếm |
| Sự cố | `rmms_incidents` | 40 dòng: RouteCode, KmStart/KmEnd, Status, Severity, IncidentType, VpOrgCode, Lat/Lng | Thống kê đoạn, tìm kiếm |

**Lưu ý dữ liệu**
- `RoadAssetEntity.KmFrom` là **chuỗi** (≤ 32 ký tự). Lọc theo khoảng Km cần cột số. Xem §6, việc B1.
- `RoadAssetEntity.Route` dùng mã gov (`QL.1`), còn đoạn tuyến dùng canon (`QL1`). Ghép mã qua `GisRouteCanon.Canon`.
- Biển báo gov-vn **không có cột phía (trái/phải)**. Xem §5.3.

## 4. Các cách đã cân nhắc

| Cách | Mô tả | Được | Mất | Chọn |
|---|---|---|---|---|
| **A. Mở rộng `GisMapPage` + API GIS mới** | Thêm endpoint đoạn tuyến, chi tiết, bình đồ, gợi ý tìm vào `GisMapController`. Thêm lớp và thẻ vào màn điện thoại đang có | Dùng lại Leaflet, tìm kiếm, thẻ, chip đã có. API dùng lại được cho `/gis/tai-san` | `GisMapPage.tsx` đã ~2.000 dòng → phải tách component mới thành file riêng | ✅ Người dùng chọn: "thực hiện trên /cuc/ban-do-so trước" |
| B. Chỉ dùng API sẵn (`tuyen-duong`, `route-design`) | Không thêm BE | Nhanh | Không có đường theo đoạn, không thống kê theo khoảng Km, không bình đồ | ✗ |
| C. MFE riêng từ prototype | Trang độc lập | Trình diễn nhanh | Trùng code bản đồ, trái quy tắc không nhân bản | ✗ |

**Màu:** người dùng chọn *"vẽ những tuyến theo màu định nghĩa ngẫu nhiên trước"*. Màu theo VP và theo sự cố để sau.

## 5. Thiết kế

### 5.1 Lớp "Đoạn tuyến" (thay lớp tuyến một màu hiện tại trên phone)

- **Màu:** `routeColor(routeCanon)` = bảng màu cố định khoảng 12 màu dễ phân biệt, chọn theo hash mã tuyến. Cùng tuyến thì luôn cùng màu ở mọi lần mở.
  - Quy ước: CT.01 luôn đỏ đậm, QL1 cam, HCM xanh dương, để khớp ảnh mẫu khu-2. Các tuyến còn lại theo hash.
  - Màu đặt ở một file SSOT (vd. `shared/map/routeColorSsot.ts`). **Cấm** hardcode rải rác.
- **Hình học mỗi đoạn:**
  - Ưu tiên: cắt từ tim đường dựng sẵn của tuyến theo khoảng `KmFrom–KmTo`. Lý trình dọc tim đường lấy bằng cách chiếu các cọc KM_POST của tuyến lên tim đường và nội suy.
  - Nếu tuyến không có tim đường: nối cọc KM_POST trong khoảng Km, gắn nhãn `coordSource: km-chain`.
  - Nếu cũng không có cọc: dùng `FromLat/Lng → ToLat/Lng`, gắn nhãn `endpoints`.
  - Đoạn không có hình học nào thì không vẽ, nhưng vẫn tìm được và vẫn mở được thẻ chi tiết (bản đồ không bay tới).
- **Thuộc tính feature:** `segmentCode`, `routeCanon`, `roadName`, `segmentName`, `kmFrom`, `kmTo`, `color`, `coordSource`.
- **Tính toán ở BE**, có cache. Hình học đoạn có thể tính trước khi import hoặc bake, hoặc tính lần đầu rồi lưu. Builder quyết, xem §7.
- **Tương tác:**
  - Chạm vào đường thì làm dày đoạn được chọn, các đoạn khác mờ đi, mở thẻ chi tiết.
  - Có chú giải màu theo tuyến (chip "Lớp" sẵn có), bật/tắt được từng tuyến.

### 5.2 Thẻ chi tiết đoạn tuyến (bottom sheet trên phone)

Tiêu đề: `{segmentName}` · `{roadName}` · `Km{a}+{m} – Km{b}+{m}`.

Các tab (nhãn–giá trị như NOTE-PH-MAP-24B):

1. **Đoạn tuyến:** mọi trường của `RouteDesignSegmentEntity`: mã, tên, cấp đường, loại, kết cấu, chiều dài, chiều dài cọc, đơn vị quản lý (`ManageUnit`), tọa độ đầu/cuối, bộ import.
2. **Mặt cắt:** số làn, bề rộng làn, bề rộng mặt đường, kết cấu mặt, chiều dày, tốc độ thiết kế/tối đa/tối thiểu, chiều xe chạy.
3. **Tài sản:** số lượng theo `Type` trong khoảng Km của đoạn trên cùng tuyến. Nhãn loại lấy theo catalog. BRIDGE/TUNNEL hiện 0 kèm ghi chú "chưa có dữ liệu".
4. **Sự cố:** tổng số; số theo trạng thái, mức độ và loại; 5 sự cố gần nhất. Bấm vào một sự cố thì mở thẻ sự cố sẵn có (`incidentPins` / `IncidentPhotoGallery`).

Nút:
- **Bình đồ duỗi thẳng**: mở §5.3 ở km đầu đoạn.
- **Xem toàn đoạn**: thu bản đồ vào đoạn (`fitBounds`).
- **Google Maps**: dùng link sẵn có.

Mọi ô không có giá trị hiện "—". Không suy đoán.

### 5.3 Bình đồ duỗi thẳng (màn con hoặc toàn màn hình, từ thẻ đoạn)

- **Phạm vi:** đoạn đã chọn, chia tờ mỗi 1 km (`floor(kmFrom)` … `ceil(kmTo)-1`). Có nút tờ trước / tờ sau và ô nhảy tới Km.
- **Bố cục một tờ (SVG)**, theo Mẫu 10 và file `BDDT_QL1_VPII.4_Km641+000-Km672+000.pdf`:
  - Đầu tờ: Khu / VP / nhà thầu. VP và nhà thầu hiện "—" nếu chưa có nguồn. `ManageUnit` của đoạn hiện ở ô nhà thầu nếu có.
  - Trục: Km đầu và cuối tờ, cọc H1–H9 mỗi 100 m, cọc Km thật (KM_POST).
  - Dải mặt đường: số làn và bề rộng lấy từ đoạn. Từ 4 làn trở lên thì vẽ dải phân cách giữa.
  - Ký hiệu tài sản theo Km thật:
    - biển P/W/R/I/S có hình theo nhóm và nhãn số hiệu kèm Km,
    - hộ lan, cọc tiêu, chiếu sáng, rãnh, tường chắn nếu có trong DB,
    - nút giao (INTERCHANGE),
    - sự cố (ký hiệu ⚠).
  - **Phía trái/phải:** dùng cột phía nếu DB có. Hiện không có, nên đặt tất cả **một hàng phía trên** và ghi "chưa có dữ liệu phía". **Không** chia xen kẽ giả như prototype.
  - Bảng **THÔNG TIN TUYẾN**: Bnền/Bmặt/KCMĐ; công trình; hệ thống ATGT; nút giao; rãnh và tường chắn; SCĐK/Dự án; tình trạng mặt đường. Dòng nào thiếu nguồn ghi "chưa có dữ liệu".
  - Bảng **KHỐI LƯỢNG CHỦ YẾU**: đếm thật theo loại trong tờ. Loại không có nguồn hiện "—", không hiện số 0 giả.
- **Phone:** tờ vẽ khổ ngang. Trên màn dọc cho cuộn ngang và phóng to/thu nhỏ bằng cử chỉ, hoặc gợi ý xoay ngang. Builder chọn, xem §7.

### 5.4 Tìm kiếm gợi ý

- Một ô tìm (ô nổi sẵn có). Debounce 320 ms như hiện tại. Gọi **một** endpoint gợi ý, trả về theo nhóm, mỗi nhóm tối đa 5 dòng:
  - **Lý trình:** nhận "Km650", "650+300", "QL1 641+500", "CT 700". Trả về điểm nội suy trên tim đường cùng đoạn chứa điểm đó.
  - **Đoạn tuyến:** theo tên đoạn, tên tuyến, mã tuyến (không cần dấu).
  - **Tài sản:** dùng lại logic `GisAssetSearch` (loại + tuyến + Km, NOTE-PH-MAP-24C).
  - **Sự cố:** theo mã, tiêu đề, tuyến, Km.
- Mỗi dòng có biểu tượng nhóm, tên đậm, dòng phụ (tuyến · Km · thông tin chính). Phần khớp từ khóa được tô đậm.
- Khi chọn:
  - Lý trình: bay tới điểm, mở thẻ đoạn chứa điểm.
  - Đoạn: thu vào đoạn, mở thẻ đoạn.
  - Tài sản: bay tới tài sản, mở thẻ tài sản sẵn có.
  - Sự cố: mở thẻ sự cố.
- **Không dấu:** DB chưa có `unaccent`. Builder chọn cách bỏ dấu (cột chuẩn hóa hoặc bật extension), xem §7.
- UI không lọc lại kết quả (NOTE-PH-MAP-24C).

### 5.5 API (prefix `api/v1/gis`, đi qua Mobile.Bff `gis/*`)

| Endpoint | Trả về |
|---|---|
| `GET gis/route-segments?bbox=&route=` | GeoJSON đoạn tuyến (§5.1) kèm màu |
| `GET gis/route-segments/{code}` | Chi tiết đoạn + thống kê tài sản theo Type + thống kê sự cố (§5.2) |
| `GET gis/route-segments/{code}/straight-plan?km=` | Dữ liệu một tờ bình đồ: mặt cắt, danh sách tài sản trong [km, km+1) có Km số, loại, nhãn, phía (nếu có), sự cố, cọc Km |
| `GET gis/search-suggest?q=` | Gợi ý theo nhóm (§5.4) |

Tên endpoint là đề xuất. Builder có thể chỉnh cho khớp quy ước `GisMapController`, nhưng **cấm** đặt tên `PhMap*` (bảng Handoff trong `ui/design.md`).

## 6. Việc cần có ở dữ liệu / BE (không import mới)

- **B1.** Thêm cột số `KmFromNum` / `KmToNum` (decimal, có index) trên `rmms_road_assets`, tính từ chuỗi `KmFrom`/`KmTo` bằng `GisInventoryMapper.ParseKm`. Viết migration `Schema_*` theo quy tắc Top 14 #6, rồi backfill.
- **B2.** Thêm cột route canon cho asset, hoặc ghép qua `GisRouteCanon` khi truy vấn, để lọc "cùng tuyến + khoảng Km" có dùng index.
- **B3.** Lưu hoặc cache hình học đoạn đã cắt (§5.1).

## 7. Để builder quyết

- Hình học đoạn: tính khi bake (`GisRouteBakeService`) hay lúc gọi API rồi cache.
- Cách bỏ dấu khi tìm: extension `unaccent` hay cột chuẩn hóa.
- Bình đồ trên phone dọc: cuộn ngang + zoom, hay buộc xoay ngang.
- Tách `GisMapPage.tsx`: đặt component mới (lớp đoạn, thẻ đoạn, bình đồ, gợi ý tìm) thành file riêng trong `WebRmmsGis/`.
- Bảng màu cụ thể (đủ tương phản trên nền bản đồ Esri).

## 7b. Quyết định sau rà soát (builder check 24/11/2026)

Các mục dưới đây do người viết thiết kế tự quyết (đánh dấu **[call]**), người duyệt có thể sửa.

| # | Câu hỏi | Quyết định |
|---|---|---|
| Q1 | Ai dùng màn này, quyền và tenant thế nào? | **[call]** Giữ nguyên quyền và tenant của các endpoint `gis/*` hiện có trên `/cuc/ban-do-so`: phải đăng nhập, filter `CompanyCode` như cũ. Không thêm đọc chéo tenant. Tim đường dựng sẵn vốn không theo tenant, giữ như cũ. |
| Q2 | Lý trình theo nguồn nào? | **[call]** Kiểm DB thấy lệch lớn: `QL1` đoạn Km641 có tọa độ đầu (17,786; 106,435), còn cọc KM_POST gov Km641 ở (17,63; 106,52). Một số đoạn có tọa độ đầu nằm ở tỉnh khác. **Chuẩn hình học = cọc KM_POST gov chiếu lên tim đường dựng sẵn** (dày, cùng nguồn với biển và tài sản). Khoảng Km của đoạn lấy theo đoạn (`KmFrom–KmTo`) rồi cắt trên chuẩn đó. `FromLat/Lng` của đoạn **không** dùng để vẽ, chỉ hiện trong thẻ (nhãn "tọa độ theo hồ sơ đoạn"). Dùng lại `GisRouteMeasureService` / `chainage` nếu khớp, không viết bộ đo thứ hai. |
| Q3 | Thống kê sự cố có lọc theo quyền xem không? | **[call]** Có. Đếm qua cùng điều kiện `CanSeeAsync` của `IncidentRecordService`, để số đếm khớp với danh sách người dùng mở được. Ghép tuyến bằng `GisRouteCanon.Canon(RouteCode)`; `RouteCode` không ghép được thì không đếm và ghi log. |
| Q4 | Thay hay để song song với cái đang có? | **[call]** Thẻ đoạn mới **thay** thẻ `route-design` + `RouteStrip` khi bấm vào đường (thẻ mới bao trọn nội dung cũ). Tab "Cao tốc" giữ nguyên, nhưng dùng lớp đoạn mới lọc theo CT. Ô gợi ý mới thay danh sách kết quả; **Enter vẫn ra ghim kết quả** như hiện tại (giữ hành vi NOTE-PH-MAP-24C). |
| Q5 | Các đoạn có chồng nhau không? | Kiểm DB: **84 cặp đoạn chồng nhau** trên cùng tuyến (vd. QL1 Km672,6–705,6 chứa Km672,8–704,8; có đoạn trùng hẳn). **[call]** Khi một Km hoặc một điểm bấm thuộc nhiều đoạn, hiện **danh sách chọn đoạn** (tên · Km · chiều dài) thay vì tự chọn. Thống kê của mỗi đoạn tính theo khoảng Km của chính đoạn đó. Khi vẽ: đoạn ngắn hơn vẽ lên trên. |
| Q6 | Màu cố định dành cho mã nào? | **[call]** Theo `RouteCanon` trong DB: `CTBACNAMPHIADONG` đỏ đậm, `QL1` cam, `QLHCM` xanh dương. Mã khác theo hash. |

## 8. Kiểm chứng

- Màu: cùng mã tuyến luôn cùng màu sau khi tải lại trang; chú giải khớp với đường vẽ.
- Bấm đoạn QL1 chứa Km650 thì thẻ hiện đoạn `QL.1 - Quảng Trị` Km641–Km657+100, 4 làn, Bmặt 19,5 m.
- Thống kê sự cố trong thẻ trùng với số từ `rmms_incidents` lọc theo tuyến và khoảng Km.
- Bình đồ tờ QL1 Km641: số biển bằng đúng số TRAFFIC_SIGN có Km trong [641, 642) của QL.1 trong DB.
- Tìm kiếm:
  - "Km650" ra nhóm Lý trình;
  - "quang tri" (không dấu) ra đoạn QL.1 – Quảng Trị;
  - "biển báo QL.1 Km467" ra nhóm Tài sản.
- Không có dòng seed hay dữ liệu demo mới (`/data-gov-integration` verify).
- `dotnet build` · `yarn build` MFE Mobile.
