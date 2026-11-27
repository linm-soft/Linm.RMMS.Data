# docs/tinh-nang — tài liệu theo tính năng

Tài liệu nhận từ khách, ảnh tham chiếu và ghi chú giải pháp, xếp theo tính năng.

## Quy ước

```
docs/tinh-nang/
  {mã}-{slug}/        tài liệu của một tính năng
  {slug}/             tính năng chưa có mã hạng mục trong Hợp đồng
  <file ở gốc>        tài liệu dùng chung nhiều tính năng
```

- `{mã}` là mã hạng mục Hợp đồng trong `Linm.RMMS.Contract/docs/rmms/hop-dong/hop-dong-modules.js`. `{slug}` trùng tên `docs/context/features/{slug}.md`.
- Cùng quy ước với `ky-hop-bo/{kỳ}/tinh-nang/{mã}-{slug}/`, nên một tính năng tra được cả tài liệu gốc lẫn các kỳ đã trao đổi.
- Văn bản dùng chung nhiều tính năng (pháp lý, mẫu sổ sách, thiết bị, pháp nhân) nằm ở `docs/tai-lieu/{NN-loại}/`.
- Thư mục `specs/` do workflow sinh và đẩy vào, không xếp tay ở đây.

## Tra cứu

```
python -W ignore tools/rag-index/rag_index.py feature camera-connect
python -W ignore tools/rag-index/rag_index.py search "dem xe" --feature camera-connect
```

Sau khi thêm, đổi tên hoặc di chuyển file, chạy lại `python -W ignore tools/rag-index/rag_index.py index` và sửa các đường dẫn đang trỏ tới file đó trong `docs/context/`.

## Các tính năng

| Thư mục | Hạng mục | Nội dung |
|---------|----------|----------|
| `01-asset/` | Quản lý tài sản đường bộ | Dữ liệu cột km · mô tả kết cấu cầu cần kiểm tra |
| `02-gis/` | GIS — bản đồ số 2D | Ảnh bản đồ hệ thống cũ · thông tin bản đồ ứng dụng · dữ liệu tuyến Khu 2 · `defect/` ghi chú lỗi GIS Live |
| `03-ai-vision/` | AI kiểm định mặt đường | Ghi chú AI vision · các bước train · script xuất model |
| `03c-camera-connect/` | Kết nối Camera GTVT | Giải pháp đếm xe bằng camera · giới thiệu phần mềm camera AI · `camera-info/` thuyết minh và cấu hình camera · `camera-anninh/` yêu cầu tính năng phần mềm camera |
| `04-patrol/` | Tuần đường / tuần kiểm | Ảnh màn hoạt động tuần đường, tuần kiểm |
| `05-attendance/` | Chấm công / định vị | Ảnh màn chấm công tuần đường |
| `07-maintenance/` | Bảo trì | Ảnh màn quản lý bảo dưỡng, sửa chữa định kỳ, tổng hợp bảo trì · `form/` các form công việc |
| `17-dashboard/` | Dashboard và báo cáo | Ảnh tham chiếu dashboard |
| `its-traffic-detect/` | (chưa có mã) | Tài liệu nhận diện biển báo giao thông |

Ở gốc: `Cung-cap-thong-tin-phan-mem.md` (đang được `specs/` và `FEATURE-TRACKING.md` trỏ tới nên giữ nguyên vị trí) · `fpt-app.jpg` (ảnh tham khảo ứng dụng khác).
