# ky-hop-bo — tài liệu trao đổi RMMS

Mỗi kỳ trao đổi một thư mục. Tài liệu trong kỳ xếp theo tính năng.

## Quy ước

```
ky-hop-bo/
  {yyyy-mm-dd}-trao-doi-rmms/
    README.md                 kỳ này trao đổi gì · tính năng liên quan · link kế hoạch
    bao-cao/                  tài liệu mình trình
    dau-vao/                  tài liệu nhận về, không thuộc riêng một tính năng
    tinh-nang/
      {mã}-{slug}/            tài liệu theo tính năng
```

- `{yyyy-mm-dd}` là ngày của kỳ trao đổi.
- `{mã}` là mã hạng mục Hợp đồng trong `Linm.RMMS.Contract/docs/rmms/hop-dong/hop-dong-modules.js`. `{slug}` là slug của hạng mục đó, trùng tên `specs/{slug}/` và `docs/context/features/{slug}.md`.
- Tính năng chưa có trong Hợp đồng: chỉ ghi `{slug}`, không tự đặt mã.
- Kế hoạch và phân tích sau kỳ họp nằm ở `docs/plan/`. README của kỳ chỉ đặt link.

## Tra cứu

Chỉ mục tài liệu (`tools/rag-index`) gắn file trong `tinh-nang/{mã}-{slug}/` vào tính năng `{slug}`:

```
python -W ignore tools/rag-index/rag_index.py feature patrol
python -W ignore tools/rag-index/rag_index.py search "tuan kiem" --feature patrol --pdf-first
```

Sau khi thêm, đổi tên hoặc di chuyển file ở đây, chạy lại `python -W ignore tools/rag-index/rag_index.py index`. Thư mục này được khai `protectDirs` nên lệnh `apply` không gom file sang `docs/tai-lieu/`.

## Các kỳ

| Kỳ | Tính năng | Ghi chú |
|----|-----------|---------|
| [2026-08-24](2026-08-24-trao-doi-rmms/README.md) | `02-gis` | Trao đổi pháp lý về dữ liệu bản đồ và điều kiện đưa ứng dụng lên store |
| [2026-09-04](2026-09-04-trao-doi-rmms/README.md) | nhiều tính năng | Ghi chú buổi demo và trao đổi |
| [2026-11-06](2026-11-06-trao-doi-rmms/README.md) | `04-patrol` · `03-ai-vision` | Báo cáo Cục kỳ 01/10–05/11/2026 · bản nguồn dựng báo cáo ở `bao-cao/nguon/` |
| [2026-11-19](2026-11-19-trao-doi-rmms/README.md) | `pctt` | Báo cáo Khu I, Khu II · Sổ tay và Đề án App PCTT |
