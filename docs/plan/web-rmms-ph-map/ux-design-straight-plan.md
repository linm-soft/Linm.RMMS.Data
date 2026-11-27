# UX design — Bình đồ duỗi thẳng trên phone (`/m/ban-do` → thẻ đoạn → Bình đồ duỗi thẳng)

- Ngày: 2026-11-25 · Skill: `/ux-design` + brainstorming
- Prototype: https://claude.ai/artifact/6YtbgFvvnJpmHZXNuhAYJ9 (khung **A — Nút nổi + cử chỉ tự do**)
- View: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsGis/StraightPlanView.tsx` · API `GET gis/route-segments/{code}/straight-plan?km=`
- Variants: chỉ một view (phone web, `StraightPlanView`). Không có bản desktop riêng.

## Vì sao

Người dùng chọn một tuyến (ví dụ «QL.1 - Tuyến tránh Vinh (BOT) - Nghệ An», đoạn K2-60) rồi mở bình đồ để đọc tờ Mẫu 10. Hiện tại:

1. Tờ 1400×900 co còn ~27% bề ngang nên chữ không đọc được.
2. Không kéo hay zoom riêng tờ được. Pinch thì phóng cả trang, và không chạy trong khung phone trên desktop.
3. Không xoay được. Tờ khổ ngang trên màn dọc để trống ~60% chiều cao.
4. Đoạn có Km lặp lại trên cùng tuyến thì tờ trống toàn «—». Backend cố ý chặn vì chưa biết đoạn nằm ở khúc nào.

## Mục tiêu / không làm

- **Mục tiêu:** kéo trái/phải, zoom, xoay tờ; hiện đúng tài sản của tuyến user đã chọn.
- **Không làm lần này:** xác định khúc tuyến theo tọa độ / OSRM. Sẽ làm khi có OSRM self-host index. Sự cố của đoạn có Km lặp vẫn ẩn cho đến lúc đó.
- **Cấm:** hiện tài sản của khúc khác có cùng số Km (ví dụ QL1 Km0–25 ở Huế hay Ninh Bình lên tờ Tuyến tránh Vinh). Cấm bịa số liệu.

## Các cách đã cân nhắc

**Lấy tài sản**

| Cách | Mô tả | Kết quả |
|---|---|---|
| **A1 (chọn)** | Đoạn có Km lặp: lấy tài sản cùng `RouteCanon` và có `RouteSegment` khớp với nhãn Km của đoạn, so sau khi chuẩn hoá `NormCatalogCode`. Ví dụ `Km 0 + 000 - Km 25 + 270`. | Không cần migration. Rủi ro: hai khúc trùng khoảng Km tới từng mét, rất hiếm. |
| A2 | Thêm cột tên tuyến cha (`RouteNamed`) vào đoạn tuyến lúc import, rồi khớp theo cặp (tên tuyến cha, nhãn Km). | Chắc chắn hơn, nhưng cần migration, sửa import và nạp lại dữ liệu. Để sau. |
| B | Vẽ hết tài sản cùng Km, user tự lọc theo chip. | Bỏ: khi mở tờ ra đã lẫn khúc. |

**Bộ xem**

| Khung | Mô tả | Kết quả |
|---|---|---|
| **A (chọn)** | Tờ mở ngang, vừa màn. Kéo 1 ngón, pinch 2 ngón, lăn chuột. Cột nút nổi + / − / Vừa màn / Xoay 90°. Chip % zoom. Thanh «Đang xem Km… – Km…». | Chọn |
| B | Mở sẵn xoay 90°, thanh công cụ cố định, thanh Km chạy dọc. | Bỏ: user chọn A. |

Tự viết xử lý pointer, không thêm thư viện, vì `react-zoom-pan-pinch` không có xoay và sẽ thêm dependency. *(Quyết định của Claude.)*

## Thiết kế đã chốt

**Backend** (`RouteSegmentService.GetStraightPlanAsync`)
- Đoạn không có Km lặp: giữ nguyên cách lọc hiện tại (Km + `OnLine`).
- Đoạn có Km lặp (`route.Ambiguous`): không trả `KmRepeats` rỗng nữa. Lọc tài sản `RouteCanon == s.RouteCanon && KmFromNum ∈ [km, km+1) && RouteSegment == NormCatalogCode(nhãn Km của đoạn)`. Bỏ `OnLine`, vì đoạn chưa có hình học.
- Nhãn Km dựng từ `KmFrom`/`KmTo` theo dạng dump (`Km 0 + 000 - Km 25 + 270`) rồi chuẩn hoá giống importer. Dựng sẵn vài biến thể khoảng trắng (có/không có dấu cách quanh `+`) rồi so tất cả sau khi chuẩn hoá. *(Quyết định của Claude.)*
- Sự cố: với đoạn có Km lặp vẫn trả rỗng.
- DTO thêm cờ `AssetsMatchedBySegmentLabel` (bool). Có cờ và 0 tài sản → UI hiện dòng «Chưa có tài sản gắn đoạn này…». `KmRepeatsOnRoute` giữ nguyên để tương thích.

**Phone** (`StraightPlanView`)
- Vùng vẽ: `overflow:hidden; touch-action:none`. Tờ đặt giữa, `transform: translate rotate scale`.
- Cử chỉ: kéo 1 pointer, pinch 2 pointer, wheel. Zoom quanh tâm. Scale từ 0.8×fit đến 3.
- Nút nổi 44px: Phóng to ×1.4, Thu nhỏ, Vừa màn (reset), Xoay 90° (0→90→180→270, sau mỗi lần xoay về Vừa màn).
- Chip % = scale × 100. Thanh tiến độ Km chỉ hiện khi xoay 0°.
- Đổi tờ (Tờ trước/sau, Đến Km) → reset về Vừa màn.
- Dòng thông báo xanh thay banner Km lặp khi tờ khớp theo nhãn đoạn mà không có tài sản.
- Nhãn mới thêm vào `lookupStatic` (`plan.zoomIn`, `plan.zoomOut`, `plan.fit`, `plan.rotate`, `plan.viewing`, `plan.noAssetsOnSegment`). Không gõ cứng tiếng Việt trong JSX.
- Logic pan/zoom tính bằng hàm thuần trong `straightPlanModel.ts` để test được.
- `PhonePullRefresh` không được bắt cử chỉ kéo trong vùng vẽ: thêm vùng vẽ vào danh sách bỏ qua giống `.leaflet-container`, nếu cần. *(Builder kiểm tra.)*

## Để builder quyết

- Ngưỡng zoom và hệ số wheel cụ thể.
- Có giới hạn kéo để tờ không trôi hẳn ra ngoài màn hay không.

## Gap dữ liệu

- Dump không có tài sản nào gắn «Tuyến tránh Vinh». Đường này chỉ có trong `duongtranh` / `duongnhanh`, Km0+000–Km25+270, nên tờ K2-60 đúng là 0 tài sản.
- Chưa có cột phía trái/phải: ký hiệu vẫn một hàng phía trên mặt đường.
