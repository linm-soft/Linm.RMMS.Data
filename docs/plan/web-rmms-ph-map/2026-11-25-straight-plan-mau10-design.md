# Thiết kế — Bình đồ duỗi thẳng đúng Mẫu 10 (ký hiệu, chú giải, sổ, phân trang, in)

- Ngày: 2026-11-25 · Feature: `web-rmms-ph-map` · Màn: phone `/m/cuc/ban-do-so` → thẻ đoạn → Bình đồ duỗi thẳng (`StraightPlanView`)
- Trước đó: `ux-design-straight-plan.md` (viewer A, tài sản theo nhãn đoạn) — đã code, chưa commit.
- Nguồn mẫu: `docs/tai-lieu/02-so-sach-bieu-mau/10. Mẫu_Bình đồ duỗi thẳng.docx` (QĐ 1072/QĐ-CĐBVN) · bản thật `ref-repo/khu-2-app/docs/BDDT_QL1_VPII.4_Km641+000-Km672+000.pdf` (Tờ 1/32 chú giải, Tờ 2/32 = Km641–642).

## Vì sao

Cục yêu cầu bổ sung «Sổ bình đồ duỗi thẳng» (góp ý P BT 20/08/2026, Phó Cục trưởng Nguyễn Mạnh Thắng). User muốn app ra **đúng Mẫu 10**: đúng ký hiệu, có tờ chú giải, xem như một cuốn sổ, và in được.

## Mục tiêu

1. Tờ km vẽ đúng bố cục bản thật:
   - Đầu tờ: Khu / Văn phòng / Nhà thầu.
   - Trục Km, H1–H9, cọc Km.
   - **TRÁI TUYẾN phía trên, PHẢI TUYẾN phía dưới** (chiều tăng lý trình →), đường ranh giới HLĐB mỗi phía.
   - Nhãn đứng gồm số hiệu và lý trình, ví dụ `W.207b (Km641+170)`.
   - Mặt đường vẽ đủ làn, bề rộng, dải phân cách giữa.
   - Bảng THÔNG TIN TUYẾN đủ dòng của mẫu. ATGT, rãnh thoát nước, tường chắn tách Trái/Phải; ký hiệu đặt đúng vị trí Km trong dòng.
   - Bảng KHỐI LƯỢNG CHỦ YẾU **13 cột có đơn vị**.
   - Chân tờ: «Lập bằng phần mềm … – ngày in …» và «Tờ x/N».
2. Tờ **chú giải ký hiệu** (Tờ 1) đủ ký hiệu như bản thật, và **bìa sổ** theo mẫu docx.
3. Sổ có **phân trang** `page`/`pageSize`/`totalPages`, ô **từ Km → đến Km**, chế độ **cuộn xem toàn đoạn**.
4. **In / lưu PDF** cả sổ, khổ A3 ngang.

## Không làm / cấm

- **Cấm bịa số liệu.** Ô không có nguồn ghi «—». Dòng không có nguồn vẫn hiện trong bảng, ghi «chưa có dữ liệu».
  - Hiện không có nguồn cho: dốc dọc, đoạn thẳng/cong, vạch sơn chi tiết, SCĐK/dự án, vi phạm HLĐB, bề rộng ranh giới HLĐB.
- Ký hiệu không có dữ liệu vẫn có trên tờ chú giải, nhưng không bao giờ được vẽ lên tờ km.
- Không xuất Word (lệch PRINT-PDF-WORD-01). Lý do: bình đồ là bản vẽ, file Word chỉ là ảnh dán vào trang.
- Không tính phía cho đoạn có Km lặp chưa định vị. Biển của các đoạn này giữ một hàng, ghi «chưa có dữ liệu phía».

## Dữ liệu (đã kiểm trên dump `data-import/Sau-sat-nhap/gov/raw`)

| Mẫu cần | Nguồn | Ghi chú |
|---|---|---|
| Phía hộ lan, cọc tiêu | `DumpSpecs.installed_location_id` | «Ngoài cùng bên trái/phải», «Phía trong bên trái/phải», «Ở giữa bên trái/phải», «Ở chính giữa» |
| Phía mái taluy, tường chắn, rãnh dọc | `DumpSpecs.location_id` | «Bên trái/phải», «Ở giữa bên …» |
| Phía biển báo | **Không có** (`location_id` của biển là loại đường) | Tính từ tọa độ, xem § Phía |
| Làn, bề rộng, mặt đường | Đoạn thiết kế (`tbl_rmd` → `RouteDesignSegments`) | Đã có |
| Loại tài sản | `RoadAssets.Type`: `TRAFFIC_SIGN` `KM_POST` `BRIDGE` `TUNNEL` `UNDERPASS` `CULVERT_X` `DELINEATOR` `GUARDRAIL` `MEDIAN` `ANTI_GLARE` `ROAD_MARKING` `DITCH` `RETAINING` `NOISE_BARRIER` `SLOPE_PROTECT` `LIGHTING` `GREEN` `BOUNDARY` `INTERCHANGE` `STATION_HOUSE` `TOLL` … | Chiều dài (m) lấy từ `DumpSpecs.actual_length` / `length_median_strip` khi có |
| Tồn tại đang mở | Sự cố mở trên tờ (đã có) | Chỉ với đoạn đã định vị |

## Các cách đã cân nhắc (user chọn A + thư viện ký hiệu + P1)

**Phía của biển báo**

| Cách | Mô tả | Kết quả |
|---|---|---|
| **A** | Tính khi gọi API: chiếu tọa độ tài sản (`SnapLat/Lng`, không có thì `Lat/Lng`) lên tim đường của đoạn (`route.Drawn[code].LngLat`). Dấu của tích có hướng so với chiều tăng Km → Trái/Phải. Cách tim < 1 m → Giữa. Cache theo đoạn | **Chọn.** Không cần migration |
| B | Tính sẵn lúc import vào cột mới | Bỏ: cần migration, phải chạy lại khi tim đường đổi |

Thứ tự ưu tiên khi quyết định phía: cột phía trong `DumpSpecs` → tính từ tọa độ → không có phía. API trả `sideSource` = `data` · `geo` · `null`. Trên tờ ghi «phía biển tính từ tọa độ» khi có ít nhất một biển `geo`.

**Ký hiệu:** một thư viện SVG dùng chung cho tờ km, tờ chú giải và bản in. **Chọn.** Cách vẽ riêng từng nơi bị bỏ vì dễ lệch nhau.

**In**

| Cách | Mô tả | Kết quả |
|---|---|---|
| **P1** | In trên trình duyệt qua iframe riêng, mỗi tờ một `@page` A3 ngang (bìa theo khổ docx). Dữ liệu lấy từ cùng API phân trang với màn xem (PRINT-SRC-01) | **Chọn** |
| P2 | Server sinh PDF (QuestPDF / Chrome headless) | Bỏ: thêm dependency, phải giữ hai bản vẽ |

## Thiết kế

### Backend (`RMMS.Service.Api` · Gis)

- **API sổ mới:** `GET gis/route-segments/{code}/straight-plan/sheets?kmFrom=&kmTo=&page=&pageSize=`
  - Một trang = `pageSize` tờ (1 tờ = 1 km). `pageSize` thuộc allow-list `1, 5, 10, 20`; sai thì về `5` và echo lại size đã áp dụng (RSP-05).
  - Trả `{ items: Sheet[], totalCount, page, pageSize, totalPages }`. `totalCount` = số tờ trong khoảng `[kmFrom, kmTo)`, đã kẹp vào phạm vi đoạn.
  - `kmFrom` / `kmTo` để trống = toàn đoạn. Đổi khoảng → `page = 1` (RSP-04).
  - Tài sản cả trang lấy bằng **một** query theo khoảng Km của trang, rồi chia theo tờ. Không gọi lặp từng km.
- **API cũ** `straight-plan?km=` giữ lại, gọi chung bộ dựng tờ.
- **Tờ (`GisStraightPlanSheetDto`) thêm:**
  - `Symbols[].Side` (`L` / `R` / `C` / null), `Symbols[].SideSource`, `Symbols[].LegendCode` (mã ký hiệu chú giải), `Symbols[].KmTo` + `LengthM` (đối tượng tuyến tính: hộ lan, rãnh, tường chắn, dải phân cách).
  - `InfoRows` đủ dòng mẫu: `bnenBmat` · `docDoc` · `thangCong` · `congTrinh` · `atgtL` · `atgtR` · `nutGiao` · `ranhL` · `ranhR` · `tuongChanL` · `tuongChanR` · `scdkDuAn` · `tinhTrangMat`.
  - `Volumes` 13 cột: `cau` (cái/m) · `cong` (cái/m) · `hamChui` · `bienPWRIS` · `cocH` · `cocTieu` · `hoLan` (m) · `dpcGiua` (m) · `tuongChanKe` (m) · `ranhLR` (m, trái/phải) · `chieuSang` (cột) · `viPhamHldb` · `tonTai`.
  - `Office` (Văn phòng QLĐB) và `Contractor` (Nhà thầu): «—» nếu chưa có nguồn.
- **Phía từ tọa độ:** hàm thuần `GisSideOfLine(lngLat[], point, kmFromAtStart) → (side, offsetM)`. Chiều đường lấy theo chiều Km tăng của đoạn: nếu điểm đầu polyline ứng với `KmTo` thì đảo chiều.
- Đối tượng tuyến tính kéo dài qua nhiều tờ: cắt theo khoảng Km của từng tờ.

### Phone (`Linm.Web.RMMS.Mobile` · `WebRmmsGis`)

- **`planSymbols.tsx`:** thư viện ký hiệu, `LegendCode` → SVG. Danh sách mã và nhãn theo đúng Tờ chú giải của bản thật (Cọc H, Cọc Km, Cầu, Hầm, Cống tròn, Cống hộp/bản, Hầm chui dân sinh, Biển P/W/R/I, Cụm biển một cột «+n», Biển ở DPC giữa, Cọc tiêu, Cột thủy chí, Hộ lan tôn sóng, DPC giữa BTCT, Dải phân cách trồng cây, Tấm chống chói, Lề đất/gia cố/phần xe chạy, các Vạch 1.1–9.3, Rãnh hở, Rãnh kín, Tường chắn kè, Tường chống ồn, Chiếu sáng, Cây xanh, Mốc lộ giới, Nút giao, Trạm/công trình, Vi phạm HLĐB, Tồn tại M/G/Đ/X, SCĐK/Dự án, Ranh giới HLĐB, Nhãn đứng). Nhãn qua `lookupStatic`.
- **`straightPlanModel.ts`:** dựng hình theo phía. Hàng ký hiệu Trái ở trên mặt đường, Phải ở dưới, có so le khi gần nhau; nhãn đứng gồm số hiệu và lý trình; ký hiệu trong bảng đặt theo x của Km; đối tượng tuyến tính vẽ thành đoạn.
- **Sổ:** `PlanBook` gồm Bìa · Tờ chú giải · Tờ km. Đánh số tờ theo bản thật: chú giải là Tờ 1/N, km đầu là Tờ 2/N.
- **Điều hướng:**
  - Ô «Từ Km – Đến Km» + nút Xem.
  - Pager Trang trước / sau + «Trang x/y» theo `totalPages`.
  - Chế độ **Từng tờ** (viewer A hiện có) và **Cuộn toàn đoạn**: các tờ xếp dọc, cuộn tới cuối thì tải trang kế. Mỗi trang một request; cuộn tới đâu nối tới đó, không gọi trước mọi trang.
- **In:** nút In. Tải đủ các trang của khoảng đang xem qua cùng API sổ, dựng iframe ẩn có bìa + chú giải + tờ, mỗi tờ `@page { size: A3 landscape }`, rồi `print()`. `document.title` = «Bình đồ duỗi thẳng – {đoạn} – Km…–Km…».
- Mọi nhãn mới qua `lookupStatic` (Top 14 #9). Timer dùng `setTimeout(fn,0)` + `clearTimeout` (#8).

### Prototype (trước khi code mỗi phần, `/ux-design`)

1. Tờ km đúng mẫu (Trái/Phải, bảng, 13 cột) + tờ chú giải.
2. Bìa + pager + Từ Km–Đến Km + cuộn toàn đoạn.
3. Bản in (preview các trang A3).

## Quyết định sau builder check *(quyết định của Claude, user kiểm khi đọc)*

- **Map phía** (`installed_location_id` / `location_id` / giá trị seed `InstalledLocationSeedOptions`):
  - `L`: chứa «trái» (Ngoài cùng / Phía trong / Ở giữa bên trái, Lề đường trái, Bên trái).
  - `R`: tương tự với «phải».
  - `C`: «Ở chính giữa», «Dải phân cách». Vẽ trên dải giữa; biển `C` dùng ký hiệu «Biển ở DPC giữa».
  - `null`: «Khác» hoặc trống.
- **Đối tượng tuyến tính:**
  - Điểm cuối lấy `KmToNum`. Thiếu `KmToNum` thì dùng `KmFromNum + length/1000`, với length = `actual_length` hoặc `length_median_strip` trong `DumpSpecs`. Thiếu cả hai thì vẽ như điểm.
  - Query theo trang lấy đối tượng **giao** với khoảng Km của trang: `KmFrom < hi && (KmTo ?? KmFrom) >= lo`.
  - Khối lượng (m) tính trên phần bị cắt trong từng tờ.
- **Đánh số tờ** giống bản thật: tính trên **cả đoạn**. Chú giải là Tờ 1, km đầu đoạn là Tờ 2, N = số km + 1. Bìa không đánh số. In một khoảng Km thì vẫn giữ số tờ của cả đoạn (ví dụ Tờ 11/33). Backend tính số tờ.
- **Ký hiệu con:**
  - Cống: mã thật là `CULVERT` / `CULVERT_X` (ngang) / `CULVERT_L` (dọc). Tròn hay hộp lấy theo `DumpSpecs.culvert_shape_id`; không có thì dùng ký hiệu cống chung.
  - DPC trồng cây: lấy theo `planting_tree` / `planting_grass` của `MEDIAN`.
  - Tồn tại M/G/Đ/X: chưa có trường phân loại, nên vẽ ký hiệu «Tồn tại» không kèm chữ.
  - Mốc lộ giới = `BOUNDARY`. Tấm chống chói = `ANTI_GLARE`. Cột thủy chí: chưa có loại tương ứng, nên chỉ có trên tờ chú giải.
- **Response:** chỉ `StraightPlanView` (phone web) đọc API này, không có client native. Được đổi khóa `InfoRows` / `Volumes`. `cocH` tính bằng số cọc H trong tờ (luôn 9 với tờ đủ 1 km; tờ cuối đoạn có thể ít hơn).
- **Dải phân cách giữa:** chỉ vẽ khi có tài sản `MEDIAN` trên tờ. Bỏ cách suy ra từ `lanes >= 4` hiện tại, vì đó là suy đoán.

## Quyết định của user (26/11/2026)

- **In:**
  - Desktop: in qua iframe ẩn (P1).
  - Phone: nút In **mở một tab trang sổ riêng** (cùng HTML in, có CSS `@page`). Người dùng dùng Chia sẻ › Lưu PDF hoặc In của hệ điều hành.
  - Không sinh PDF phía server.
- **Ranh giới HLĐB: vẽ theo cấp đường + luật.**
  - Nguồn: Nghị định 165/2024/NĐ-CP (bản hợp nhất 2026 của Bộ Xây dựng; Điều 10 khoản 1 và Điều 11 khoản 1 không bị Nghị định 241/2026 sửa).
  - Bề rộng HLĐB ngoài đô thị, tính từ mép ngoài phần đất bảo vệ, bảo trì: **17 m** (cao tốc, cấp I, II) · **13 m** (cấp III) · **9,0 m** (cấp IV, V) · **4,0 m** (cấp VI, A–D, đường khác).
  - Phần đất bảo vệ, bảo trì: **3,0 m** (cao tốc, I, II) · **2,0 m** (III) · **1,0 m** (IV, V, VI, A–D, khác).
  - Khoảng cách vẽ mỗi bên tính từ tim = Bmặt/2 + đất bảo vệ + HLĐB. *(Quyết định của Claude.)* Luật tính từ chân taluy / rãnh, mà DB chưa có Bnền và vị trí taluy, nên nhãn trên tờ ghi rõ: «Ranh giới HLĐB – cấp {X}: {đất BV} m + {HLĐB} m (NĐ 165/2024, Đ10–11), tính gần đúng từ mép phần xe chạy».
  - Đoạn không có `RoadClass`, hoặc là đường đô thị: không vẽ đường ranh, chỉ có ký hiệu trên tờ chú giải.
- **Bìa:**
  - User nhập lúc In: Nhà thầu quản lý bảo dưỡng, Bắt đầu ngày, Kết thúc ngày. Để trống thì in dòng chấm như mẫu.
  - Từ Km – đến Km, QL/CT, năm: tự điền từ đoạn và khoảng in.

## Để builder quyết

- Kích thước và so le của hàng ký hiệu; ngưỡng «Giữa» (mặc định 1 m).
- Cách gom «cụm biển một cột»: cùng tọa độ hoặc cùng Km ± 2 m.
- Cache phía: theo đoạn, TTL giống cache hình học hiện có.

## Rủi ro

- Tim đường sai hướng hoặc lệch nhiều thì biển bị đặt sai phía. Giảm rủi ro bằng `sideSource=geo` và dòng ghi chú trên tờ.
- Sổ dài (ví dụ 100 km): bản in nặng. Giới hạn in tối đa 50 tờ một lần; dài hơn thì yêu cầu chọn khoảng Km.
