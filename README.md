# Linm.RMMS.Data

Kho tài liệu, đặc tả và ngữ cảnh của RMMS. Không chứa mã nguồn ứng dụng.

## Điểm vào

| Cần gì | Mở |
|--------|-----|
| Một tính năng làm gì: màn, route, API, quyền | `docs/harness/INDEX.md` → card `docs/harness/cards/{alias}.md` |
| Tài liệu nhận từ khách, xếp theo tính năng | `docs/tinh-nang/README.md` |
| Tài liệu trao đổi theo từng kỳ | `ky-hop-bo/README.md` |
| Văn bản dùng chung (pháp lý, mẫu sổ sách, thiết bị, hướng dẫn) | `docs/tai-lieu/{NN-loại}/` |
| Ngữ cảnh và theo dõi tính năng | `docs/context/README.md` · `docs/context/FEATURE-TRACKING.md` |
| Tìm trong PDF / Word đã lập chỉ mục | `python -W ignore tools/rag-index/rag_index.py search "<từ khóa>" --pdf-first` |

## Lưu ý khi dùng card harness

Card có thể cũ hơn code. Trước khi tin một card, chạy từ repo AutoCode:

```
yarn harness-check --data <thư mục repo này> --json --detail
```

`stale` hoặc `unverified` nghĩa là phải đọc lại code. Quy ước đầy đủ nằm trong skill `/build-harness` của repo rules.

## Thư mục do workflow quản lý

`specs/` và phần lớn `docs/context/` do các workflow tự sinh và đẩy vào. Không xếp tay, không đặt card harness vào đó.
