# Context — input-ly-trinh (ô nhập lý trình · Cột KM + Khoảng cách m)

| Field | Value |
|-------|-------|
| feature | `input-ly-trinh` |
| title | [Chung] Ô nhập lý trình — Cột KM + Khoảng cách (m) |
| loại | support · control dùng chung, không có màn riêng, không có demo HTML |
| skill | `/input-ly-trinh` (`Linm.Development.Rules/common/skill/input-ly-trinh/`) |
| FE phone | `Linm.Web.RMMS.Mobile` · `src/shared/chainage/` |
| FE desktop | `Linm.Web.RMMS.Integration` · `src/shared/chainage/` |
| BE | `Linm.RMMS.WebService` · domain Gis (trần mét, dò km) + 9 bảng lưu km |
| BFF | Web BFF: forward riêng `gis/map/chainage-limit` · Mobile BFF: proxy catch-all, không cần thêm route |
| peers | `gis.md` · `road-route.md` · `web-rmms-mobile-a.md` · `incident-create.md` · `nghiem-thu.md` · `asset-collect.md` · `users.md` |
| thiết kế dò km | `Linm.RMMS.WebService/docs/plan/route-map-ref/km-resolve-design.md` |
| trạng thái | Code xong 14/12/2026, **chưa commit** · 2 migration đã apply DB local 17/12/2026 (chưa apply môi trường khác) · chưa thử trên trình duyệt |

## 1. Tổng quan

| | |
|--|--|
| Lý trình | Một điểm trên tuyến = **Cột KM** (số nguyên) + **Khoảng cách (m)** sau cột. Nhãn hiển thị: `Km 5 + 300m` |
| Số km | `km = cột + mét / 1000`, làm tròn 3 số lẻ. Vẫn lưu và vẫn là số dùng để lọc, sắp xếp, tính độ dài đoạn |
| Vì sao cần cặp cột + mét | Khi mét ≥ 1000, số km không tách ngược lại được: `Km 5 + 1500m` → 6,5 → đọc lại thành `Km 6 + 500m`. Cặp cột + mét giữ đúng thứ người dùng đã nhập |
| Control | `RouteChainageField` — chọn tuyến, Cột KM, Khoảng cách (m). Phone: 14 màn. Desktop: 3 màn (`UsersFormPage`, `ManagedRoutesTab`, `UsersRegisterPage`) |

## 2. Trần Khoảng cách (m) — theo thiết lập

| | |
|--|--|
| Key | `Gis:KmResolve:MaxOffsetM` · env `Gis__KmResolve__MaxOffsetM` |
| Mặc định | `999` (chưa ai đổi — muốn cho nhập quá 999 phải đặt key này trên từng môi trường) |
| Trần cứng | `99999`. Giá trị ngoài 0–99999 bị đưa về trong khoảng (`GisKmResolveOptions.Normalized()`) |
| API | `GET api/v1/gis/map/chainage-limit` → `{ "maxOffsetM": 999 }` |
| FE phone | `chainageLimit.ts` — `loadMaxOffsetM()` (gọi 1 lần, nhớ trong `localStorage` `rmms.chainageLimit.v1`) · hook `useMaxOffsetM()` |
| FE desktop | `routeChainage.ts` — `loadMaxOffsetM()` / `getMaxOffsetM()` · hook nội bộ trong `RouteChainageField.tsx` |
| Luật | **Cấm** hardcode 999 ở FE (`GAP-LY-TRINH-06`) |

BE chỉ chặn mét theo trần cứng 99999. Giá trị `MaxOffsetM` trong config hiện mới được áp ở FE (`GAP-LT-02`).

## 3. Lưu — số km + cặp `{X}Post` / `{X}OffsetM`

Mỗi cột km kiểu số có thêm 2 cột `int?` cùng tiền tố. Cột km cũ giữ nguyên.

| Entity | Cột km | Cặp mới |
|--------|--------|---------|
| `RoadAssetEntity` | `KmFromNum` · `KmToNum` | `KmFromPost`/`KmFromOffsetM` · `KmToPost`/`KmToOffsetM` |
| `IncidentEntity` | `KmStart` · `KmEnd` | `KmStartPost`/`…OffsetM` · `KmEndPost`/`…OffsetM` |
| `PatrolCheckInEntity` | `ChainageKm` | `ChainagePost`/`ChainageOffsetM` |
| `PatrolSessionEntity` | `FromKm` · `ToKm` | `FromKmPost`/`…OffsetM` · `ToKmPost`/`…OffsetM` |
| `NghiemThuEntity` | `KmFrom` · `KmTo` | `KmFromPost`/`…OffsetM` · `KmToPost`/`…OffsetM` |
| `AppUserRouteSegmentEntity` | `KmFrom` · `KmTo` | như trên |
| `AppUserRouteConfirmEntity` | `KmFrom` · `KmTo` | như trên |
| `AppUserManagedRouteSegmentEntity` | `KmFrom` · `KmTo` | như trên |
| `UserAccountRequestEntity` | `KmFrom` · `KmTo` | như trên |

Tổng: 17 cột km → 34 cột mới.

| Thành phần BE | Vai trò |
|---------------|---------|
| `KmParts` (`RMMS.Service.Persistence/KmParts.cs`) | `Resolve(post, offsetM, km)`: client gửi cặp thì dùng cặp, không thì tách từ số km · `Split(km)` · `FromLabel("Km 5 + 300m", km)` chỉ nhận khi nhãn và số km là cùng một điểm · `.Km` · `.Label` |
| `KmPartsSaveChangesInterceptor` | Lưới an toàn khi `SaveChanges`: cặp không khớp số km (hoặc thiếu) thì tách lại từ số km; km null thì cặp null. Đăng ký trong `PersistenceRegistration.cs` |
| Bảng mới có cột km kiểu số | Phải thêm cặp cột và thêm entity vào interceptor (`GAP-LY-TRINH-07`) |

Client cũ (app native, file import) chỉ gửi số km: BE tự tách, không lỗi. Cặp gửi lên ngoài khoảng (cột < 0, mét ngoài 0–99999) → lỗi 400.

## 4. Field trên đường truyền

Các field cặp đều là tùy chọn, tên camelCase theo DTO.

| Nghiệp vụ | Field cặp |
|-----------|-----------|
| Check-in tuần đường | `chainagePost` · `chainageOffsetM` |
| Mở ca / phiên tuần | `fromKmPost` · `fromKmOffsetM` · `toKmPost` · `toKmOffsetM` |
| Sự cố | `kmStartPost` · `kmStartOffsetM` · `kmEndPost` · `kmEndOffsetM` |
| Nghiệm thu (tạo, sửa, chi tiết) | `kmFromPost` · `kmFromOffsetM` · `kmToPost` · `kmToOffsetM` |
| Đoạn tuyến tài khoản · xác nhận tuyến · tuyến quản lý · đăng ký tài khoản | `kmFromPost` · `kmFromOffsetM` · `kmToPost` · `kmToOffsetM` |

Danh sách nghiệm thu (list row) chỉ trả số km, không trả cặp.

Tài sản đường bộ: field km là **chuỗi**. Mét ≥ 1000 thì ghi dạng `cột+mét` (ví dụ `641+1500`); BE đọc dạng này (`GisKmText`, mét tối đa 5 chữ số) và lưu cặp. `RoutesCsv` của yêu cầu tài khoản cũng ghi `cột+mét` khi mét ≥ 1000.

## 5. Helper FE

| Repo | Hàm | Dùng khi |
|------|-----|----------|
| Phone `routeChainage.ts` | `chainagePointParts` · `pointToKmText` · `storedKmText(km, post, offsetM)` · `kmTextToApi(text)` | Đổ dữ liệu đã lưu vào ô; đổi ô thành số km + cặp để gửi |
| Phone `checkInChainage.ts` | `readChainageParts` → `{ chainageKm, chainageLabel, post, offsetM }` · `getMaxOffsetM` / `setMaxOffsetM` | Check-in |
| Desktop `routeChainage.ts` | `storedKmText` · `kmTextParts` · `kmPairFields(kmFrom, kmTo)` · `pointToKmText` | 3 màn tài khoản / tuyến quản lý |

Đổ dữ liệu vào ô luôn ưu tiên cặp đã lưu; bản ghi cũ chưa có cặp thì tách từ số km.

## 6. Migration

| File (`RMMS.Service.Migrations/Migrations/`) | Nội dung |
|------|----------|
| `20261214150536_Schema_ChainagePostOffset` (.cs + .Designer.cs) | 34 `AddColumn` trên 9 bảng |
| `20261214150606_Seed_ChainagePostOffsetFromKm` (.cs + .Designer.cs) | 17 câu `UPDATE` tách số km đang có thành cặp (chỉ dòng có km, km ≥ 0, cặp còn trống). `Down` không làm gì |

Dữ liệu cũ sau chuyển đổi luôn có mét 0–999, vì số km không còn giữ thông tin mét ≥ 1000.

## 7. Đã kiểm / chưa kiểm

| Kiểm | Kết quả |
|------|---------|
| `dotnet build` API · Migrations · GIS BFF | 0 lỗi |
| `tsc --noEmit` phone · desktop | sạch |
| Apply migration DB local (17/12/2026) | 60 giây, bảng tài sản 640 nghìn dòng. 17 cột km: cặp đủ, khớp số km, mét 0–999, không dòng lệch |
| Trộn phiên bản (API image 04/12 + API mới, cùng DB đã migrate, trên sự cố) | Bản cũ đọc/ghi bình thường · xem §9 |
| Logic `KmParts` + interceptor | 16 phép thử trong project tạm: đạt |
| `KmPartsTests.cs` trong repo | 15/15 đạt (19/12/2026) |
| Thử trên trình duyệt | Chưa |

## 8. GAP

| ID | Mô tả | Trạng thái |
|----|-------|-----------|
| `GAP-LT-01` | 2 migration mới apply và kiểm trên DB local; các môi trường khác chưa | mở |
| `GAP-LT-02` | BE chỉ chặn mét theo trần cứng 99999, chưa chặn theo `MaxOffsetM` | mở |
| `GAP-LT-03` | Một số chỗ hiển thị vẫn dựng nhãn từ số km, nên mét ≥ 1000 hiện sai dạng: báo cáo, dòng sự cố trong tra cứu nhật ký (`KmOffset`), nhãn GIS `FormatChainageLabel` | mở |
| `GAP-LT-04` | Đoạn tuyến quản lý sinh ra khi chuyển đổi / gộp là số tính ra, không có cặp người dùng nhập | mở |
| `GAP-LT-05` | App native và file import chưa gửi cặp — BE tự tách, mét luôn < 1000 | mở |
| `GAP-LT-06` | `KmPartsTests.cs` chưa chạy vì project test hỏng sẵn | đóng 19/12/2026 — project test build lại được, 15/15 đạt |
| `GAP-LT-07` | `MaxOffsetM` mặc định vẫn 999; chưa môi trường nào đặt giá trị lớn hơn | chờ quyết định vận hành |
| `GAP-LT-08` | API bản cũ sửa số km thì cặp trong DB bị cũ cho tới lần lưu kế tiếp bằng bản mới. Phía đọc đã chặn (FE `storedKmText`, BE `PatrolStartOptionsBuilder.StoredParts` bỏ cặp không khớp số km); DTO vẫn trả cặp cũ | mở — cần câu `UPDATE` đồng bộ lại sau khi tắt hết bản cũ |
| `GAP-LT-09` | FE bản cũ lưu lại bản ghi có mét ≥ 1000 mà không gửi cặp → BE tách lại (`Km 5 + 1500m` thành `Km 6 + 500m`, cùng điểm) | mở |

## 9. Chạy lẫn bản cũ và bản mới (thử 17/12/2026)

| Tình huống | Kết quả |
|-----------|---------|
| API cũ trên DB đã migrate | Đọc 7 danh sách và tạo/sửa sự cố: 200, không lỗi SQL. Dòng do bản cũ tạo có cặp rỗng; bản mới tách từ số km khi đọc |
| FE mới gọi API cũ | Field cặp bị bỏ qua, lưu được. `chainage-limit` trả 404 → FE giữ trần đang biết (mặc định 999) |
| FE cũ gọi API mới | Chỉ gửi số km → BE tách cặp. Xem `GAP-LT-09` |
| API cũ sửa km của bản ghi có cặp | Cặp cũ còn lại trong DB (`GAP-LT-08`) |
| Cặp gửi lên ngoài khoảng | 422 |

Khuyến nghị triển khai: apply migration trước, đưa BE lên trước FE, chỉ nâng `MaxOffsetM` quá 999 khi không còn API cũ và FE cũ chạy.

## 10. Cột KM kèm 1 chữ cái (19/12/2026)

Nguồn: dữ liệu cột KM của Cục (`gov-vn/road_assets.part1.csv`) có 20 cột dạng số + chữ trên 22.043 cột, ví dụ `Km791A` (QL.1), `Km642A`…`Km642H` (Trường Sơn Đông). Chưa có văn bản quy định nào trong kho tài liệu.

| | |
|--|--|
| Nhập | Ô Cột KM nhận số và tối đa 1 chữ cái ở cuối, tự viết hoa (`642a` → `642A`). Ô chuyển từ bàn phím số sang bàn phím chữ |
| Lưu | Tách 3 phần: `{X}Post` = 642 · `{X}PostSuffix` = `C` · `{X}OffsetM` = 300. Số km = 642.3, không chứa chữ |
| Cột DB | 17 cột `{X}PostSuffix` `varchar(1)` trên 9 bảng — migration `20261219004924_Schema_ChainagePostSuffix` (.cs + .Designer.cs). Không có seed: dữ liệu cũ không có chữ |
| Hiển thị | `Km 642C + 300m` (nhãn BE `KmParts.Label`, nhãn FE `readChainageParts`) |
| Field gửi/nhận | `chainagePostSuffix` · `kmStartPostSuffix` · `kmEndPostSuffix` · `kmFromPostSuffix` · `kmToPostSuffix` · `fromKmPostSuffix` · `toKmPostSuffix` |
| Sai định dạng | Hơn 1 ký tự hoặc không phải chữ A–Z → 422 «Cột KM chỉ kèm được 1 chữ cái ở cuối» |
| Client cũ sửa bản ghi | Chỉ gửi số km và số km không đổi → BE giữ cặp + chữ đang lưu (sự cố, nghiệm thu, đợt tuần). Các bảng đoạn tuyến ghi đè cả danh sách nên không giữ được |

| ID | Mô tả | Trạng thái |
|----|-------|-----------|
| `GAP-LT-10` | Migration `Schema_ChainagePostSuffix` chưa apply DB nào (Docker tắt lúc làm); chưa thử qua API và trình duyệt | mở |
| `GAP-LT-11` | Số km không phân biệt `Km 642 + 300m` với `Km 642C + 300m`: lọc, sắp xếp, độ dài đoạn, vị trí theo km trên bản đồ coi là một điểm | mở |
| `GAP-LT-12` | Cột KM có chữ trong danh mục tài sản (`791A`) vẫn không có số km và không hiện trong «Lấy vị trí»; chỉ mục cột KM (`KmPostObservation/Verified.Km`) là số nguyên | mở |
| `GAP-LT-13` | Check-in đánh dấu «cột KM» với cột có chữ bị từ chối (`parseKmPostNumber` chỉ nhận số) — cố ý, để không ghi nhầm vào cột 642 | mở |
| `GAP-LT-14` | Tài sản lưu chuỗi `642C+300`; FE bản cũ không đọc được chuỗi này | mở |

