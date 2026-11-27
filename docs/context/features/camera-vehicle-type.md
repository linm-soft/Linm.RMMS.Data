# Map loại xe camera ITS (Hikvision) → RMMS

> **Slug:** `camera-vehicle-type` · **peer** [`camera-connect.md`](camera-connect.md) (HĐ `camera-gtvt`) · **không** page/route mới  
> **Status:** Context (SSOT nhãn) · **không** đổi schema Sổ 04  
> **Code:** `CameraVehicleTypeCatalog` · parser `CameraIngestPayloadParser` · persist raw `CameraEvent.VehicleType`  
> **Lab:** TCM403-GIR firmware **V5.4.0** · host `14.239.20.231` · [`../31-CAMERA-TCM403-LAB-RADAR.md`](../31-CAMERA-TCM403-LAB-RADAR.md)

**Cấm:** invent API · train lại loại xe trên `Linm.RMMS.Vision` · map 1:1 sang 19 hạng TCVN 14182 · đổi `class01`…`class16` Sổ 04.

## 1. Nguồn hãng (chốt)

| | |
|--|--|
| Model lab / seed | **iDS-TCM403-GIR** (kể cả `/POE/2812`) |
| Trang sản phẩm | [ids-tcm403-gir](https://www.hikvision.com/en/products/ITS-Products/traffic-cameras/urban-road-anpr-cameras/ids-tcm403-gir/) |
| Datasheet | [iDS-TCM403-GIR_Datasheet_20240801.pdf](https://www.hikvision.com/content/dam/hikvision/products/S000000001/S000000177/S000000188/S000000209/OFR000286/M000073503/Data_Sheet/iDS-TCM403-GIR_Datasheet_20240801.pdf) |
| Tra cứu nội bộ | [`../camera-model.md`](../camera-model.md) · [`hikvision-document-research.md`](../../tai-lieu/07-thiet-bi/hikvision-document-research.md) |
| Ngày tra mapping | 2026-09-12 · **BI(G)/G** 2026-09-23 |
| Model lựa chọn QL1 | **iDS-TCM403-BI(G)/G** — chi tiết nhận diện §1b |

Hãng **không** công bố % chính xác phân loại. Có % bắt xe và đọc biển khi lắp đúng khuyến nghị. `BI(G)/G` không có event hướng.

Cùng họ TCM403 (BI / B / GIR): **cùng 9 Vehicle Type**. DeepinView `2CD7A*` = họ khác — §4.

## 1b. Model lựa chọn — `iDS-TCM403-BI(G)/G`

Chốt 2026-09-23 cho trạm đếm QL1. Lab ingest vẫn **iDS-TCM403-GIR**. Cùng 9 loại §3. Bản `/G` có LTE + GPS; **không** có radar 77 GHz của GIR — tốc độ trên sự kiện không lấy từ radar tích hợp.

| | |
|--|--|
| Trang Global (sub-model đã chọn) | [ids-tcm403-bi · BI(G)/G](https://www.hikvision.com/en/products/ITS-Products/traffic-cameras/urban-road-anpr-cameras/ids-tcm403-bi/?subName=iDS-TCM403-BI%28G%29%2FG) |
| Spec đã đọc (cùng SKU) | [Hikvision HK ids-tcm403-bi](https://www.hikvision.com/hk/products/ITS-Products/traffic-cameras/urban-road-anpr-cameras/ids-tcm403-bi/) |
| PDF đối chiếu | [iDS-TCM403-BI_Datasheet_20250424.pdf](https://www.hikvision.com/content/dam/hikvision/pt-br/iDS-TCM403-BI_Datasheet_20250424.pdf) |

% dưới đây chỉ khi lắp đặt và chiếu sáng theo khuyến nghị hãng. Việt Nam nằm vùng biển **Asia-Pacific**.

| Hạng mục | Hãng công bố | RMMS |
|----------|----------------|------|
| Phủ | Tới **3 làn** | Chưa có trường làn trên `CameraEvent` |
| Loại xe | Car, Van, Bus, Truck, Light Truck, SUV(MPV), Pickup, Motorcycle, Tricycle | 9 `DisplayKey` §3 · **không** có % phân loại |
| Màu | red, yellow, green, blue, pink, purple, cyan, brown, white, grey, black — **chỉ ban ngày** | Raw `Color` · GAP-CAM-VT-COLOR |
| Hãng xe | **212** hãng (trang liệt kê đủ, có Toyota, Hyundai, Ford, Honda, Isuzu, VinFast) | **Chưa** parse · GAP-CAM-VT-MAKE |
| Biển | Đọc biển, xe không biển, biển xe máy | `Plate` |
| Hướng | Không có event hướng trên SKU này | Không ghi `Direction` thành sự kiện |
| Bắt xe | **> 99%** | Event ingest |
| Đọc biển | **> 98%** | |
| Bắt nhầm | **< 2%** | |
| Tốc độ bắt | **5–120 km/h** (không phải sai số radar, không phải event vượt tốc) | `SpeedKmh` chỉ khi payload có số; không suy ra vượt tốc |
| Danh sách biển | Blocklist / allowlist tối đa **50.000** | Không dùng cho đếm RMMS |
| Lưu lượng | Trang Smart Function có câu traffic flow (tốc độ trung bình, lưu lượng, hàng, trạng thái) | Không đổi thành event ùn / dừng / đổi làn / ngược chiều / vượt tốc / tốc độ thấp |
| Mũ bảo hiểm | Không có event. Trang HK ghi Smart Function «Helmet Detection, Manned Non-Motor» (mũ trên xe thô sơ có người). Datasheet `iDS-TCM403-BI-UHK` ghi «Without Helmet Detection Supported» — mã khác `BI(G)/G`. PDF `BI(G)` cũ không có dòng mũ | Ngoài 9 loại đếm. Không có % |

PDF `20250424` (nhánh pt-br) còn một bảng độ chính xác theo **120 km/h** và **200 km/h**. Trang SKU `BI(G)/G` đã đọc ghi dải bắt **5–120 km/h** và không lặp bảng 200 km/h. Khi trích thuyết minh QL1, lấy số của trang SKU đã chọn.

## 2. Loại sự kiện (`eventType` → `RawKind`)

| `eventType` ISAPI | Khi | RMMS |
|-------------------|-----|------|
| `ANPR` | Mặc định parser nếu thiếu | Event bắt xe / biển |
| `AID` | Lab TCM403 (incident / pedestrian) | Cùng UUID với ANPR → **dedup gộp 1 hàng** (payload giàu hơn thắng) |
| `illaccess` | Không UUID | Fingerprint host + `RawKind` + giây UTC |

Một hàng `CameraEvent` = một lần bắt ANPR. `iDS-TCM403-BI(G)/G` không có event hướng, đổi làn, ngược chiều, vượt tốc, tốc độ thấp, ùn, dừng. `AID` trên lab GIR không được ghi thành sáu sự cố đó.

## 3. 9 Vehicle Type (datasheet) → ISAPI → nhãn RMMS

Persist **raw** (`ANPR/vehicleType`). UI/stats = `DisplayKey` + `LabelVi`. **Không** dùng `vehicleInfo/vehicleType` số (lab = `4`).

| STT | Datasheet (EN) | Raw ISAPI đã thấy / alias catalog | `DisplayKey` TCM403 | Nhãn VN | Lab 10/09 (chip) |
|-----|----------------|-----------------------------------|---------------------|---------|------------------|
| 1 | Car | `vehicle` · `car` · `sedan` · `passengerCar` · `smallCar` · `motorVehicle` | `car` | Xe con | Có (đông nhất) |
| 2 | Van | `van` · `minivan` | `van` | Xe van | Có |
| 3 | Bus | `bus` · `coach` · `largeBus` · `midBus` · `smallBus` | `bus` | Xe khách | Datasheet **có** · lab ngày đó **chưa** chip |
| 4 | Truck | `truck` · `lorry` · `largeTruck` · `midTruck` · `smallTruck` | `truck` | Xe tải | Có |
| 5 | Light Truck | `lightTruck` | `lightTruck` | Xe tải nhẹ | Datasheet **có** · lab ngày đó **chưa** chip |
| 6 | SUV (MPV) | `SUVMPV` · `suv` · `mpv` | `suv` | SUV/MPV | Có |
| 7 | Pickup | `pickup` · `pickupTruck` | `pickup` | Xe bán tải | Có |
| 8 | Motorcycle | `twoWheelVehicle` · `motorcycle` · `motorbike` · `bike` | `twoWheel` | Xe máy | Có |
| 9 | Tricycle | `threeWheelVehicle` · `tricycle` · `threeWheeler` | `tricycle` | Xe ba bánh | Có |

Firmware lab gửi **`vehicle` / `twoWheelVehicle` / `SUVMPV`**, không gửi chữ `Car` / `Motorcycle` trên datasheet.

### 3.1 Ngoài danh mục Vehicle Type (vẫn ingest)

| Raw | `DisplayKey` | Nhãn VN | Nguồn |
|-----|--------------|---------|--------|
| `pedestrian` · `person` · `people` · `human` | `pedestrian` | Người đi bộ | AID / capture pedestrian — **không** nằm trong 9 loại datasheet |
| `nonMotorVehicle` · `bicycle` · `cycle` · `ebike` · `nonMotor` | `bicycle` | Xe thô sơ | Datasheet mixed / non-motor — TCM403 không liệt kê trong Vehicle Type |
| `container` · `trailer` · `tractor` · `tractorTrailer` | `container` | Xe container | Catalog sẵn cho DeepinView; **không** có trên Vehicle Type TCM403 |
| rỗng · `unknown` · `none` · `-` · không map | `unknown` | Không xác định | Parser bỏ `unknown`/`none`/`-` |

Hướng (`direction`):

| Raw | Nhãn |
|-----|------|
| `forward` · `in` · `enter` | Chiều tới |
| `reverse` · `backward` · `out` · `exit` | Chiều lui |
| `approach` | Lại gần |
| `leave` · `away` | Đi xa |
| rỗng | — |

Màu datasheet (ban ngày): red, yellow, green, blue, pink, purple, cyan, brown, white, grey, black. RMMS lưu raw `Color`, **chưa** catalog nhãn VN.

Hãng xe (datasheet ~212): **chưa** parse.

## 4. Họ DeepinView checkpoint (`2CD7A*`)

`CameraVehicleTypeCatalog.Family.Checkpoint4` — 4 nhóm UI (catalog RMMS / `camera-model.md`): Xe con · xe tải · xe khách · xe container.

Gom khi `modelCode` chứa `2CD7A` / `2CD7146`:

| Canonical | Display |
|-----------|---------|
| `suv` · `van` · `pickup` | `car` (Xe con) |
| `lightTruck` | `truck` (Xe tải) |
| `tricycle` | `twoWheel` (Xe máy) |

TCM403 lab **không** gom — giữ 9 key.

## 5. Không map sang sổ / PCU

| Bộ | Số nhóm | Quan hệ camera |
|----|---------|----------------|
| Hikvision TCM403 | **9** hình học | SSOT ingest / chip Events |
| TCVN 14182:2024 BDTX | **19** (trục · tải · chỗ · 20/40 feet) | **Không** 1:1 — thiếu số trục/tấn |
| TCVN 4054 PCU | **6** × địa hình | Cần bảng quy đổi + 19 loại — **không** từ ISAPI |
| NĐ 130 / TT 35 thu phí | **5** nhóm | Camera thu phí ≠ Vehicle Type TCM403 |
| Sổ 04 | **16** `class01`…`class16` | CRUD thủ công/tự động **nhập tay** · **cấm** ghi đè từ event |

Gợi ý thô (chỉ phân tích, **cấm** ghi Sổ 04):

| DisplayKey | Có thể gần TCVN 14182 | Không làm được |
|------------|------------------------|----------------|
| `car` · `suv` · `van` · `pickup` | Nhóm 1 (xe con / Jeep / bán tải / &lt;12 chỗ) | Tách chỗ / Jeep |
| `bus` | Khách / buýt | Tách 12–25 / 25–30 / ≥30 chỗ |
| `truck` · `lightTruck` | Tải | Tách 2/3 trục · 4/6 bánh · 2T/4T/10T/18T |
| `twoWheel` | Nhóm 18 xe máy | — |
| `tricycle` | Không có dòng rõ | Không gán |
| `pedestrian` · `bicycle` | Ngoài «tổng ô tô» | — |
| `container` | 15–16 đầu kéo | Tách 20 vs 40 feet |

Word Cục: `docs/tai-lieu/Đếm xe tự động.docx`. Quy đổi PCU **không** do Hikvision.

## 6. Field event đã parse (P1)

| ISAPI | Field RMMS | Ghi chú |
|-------|------------|---------|
| `ANPR/licensePlate` | `Plate` | `unknown` → null |
| `vehicleInfo/speed` | `SpeedKmh` | ≤ 0 → null · lab chỉ khi radar **Fused** |
| `ANPR/vehicleType` | `VehicleType` raw | §3 |
| `vehicleInfo/color` | `Color` | Ban ngày |
| `ANPR/direction` | `Direction` | §3.1 |
| `eventType` | `RawKind` | §2 |
| `UUID` | `SourceUuid` | Dedup |
| JPEG parts | pending | **Chưa** persist file |

## 7. GAP

| ID | | P1 |
|----|--|----|
| GAP-CAM-VT-01 | Bus / Light Truck datasheet có, lab ít/không chip | UAT góc lắp · **không** bịa seed |
| GAP-CAM-VT-AID | Pedestrian / AID không thuộc 9 type | Giữ nhãn · **cấm** cộng vào đếm ô tô |
| GAP-CAM-VT-TCVN | 9 type ≠ 19 hạng Sổ 04 | Báo cáo theo **hãng** · sổ = nhập typed |
| GAP-CAM-VT-COLOR | Màu raw, chưa nhãn VN | DEFER |
| GAP-CAM-VT-MAKE | Manufacturer datasheet | DEFER parse |
| GAP-CAM-COUNTS | `GET /cameras/{id}/counts` mock | Report `rpt-dem-xe` đọc **event** theo `DisplayKey` khi ship — **cấm** 16 class |
| GAP-CAM-QL5 | Thuyết minh QL.5 ghi hư hỏng, lấn chiếm, phân loại 98%, sự cố 90% | Ngoài datasheet TCM403. SSOT [`../../tinh-nang/03c-camera-connect/camera-info/bc-thuyet-minh/tra-loi-yeu-cau-hikvision.md`](../../tinh-nang/03c-camera-connect/camera-info/bc-thuyet-minh/tra-loi-yeu-cau-hikvision.md) |

## 8. Ownership

| Layer | Path |
|-------|-------|
| CTX map (file này) | `docs/context/features/camera-vehicle-type.md` |
| Form / ingest | [`camera-connect.md`](camera-connect.md) |
| Catalog model | [`../camera-model.md`](../camera-model.md) |
| BE | `RMMS.Service.Api/Domains/Camera/Services/CameraVehicleTypeCatalog.cs` |
| Sổ 04 | [`csdl-so-04.md`](csdl-so-04.md) · **không** bind |
| Báo cáo | [`rpt-dem-xe.md`](rpt-dem-xe.md) · P2 đọc event / summary — taxonomy **hãng** |
