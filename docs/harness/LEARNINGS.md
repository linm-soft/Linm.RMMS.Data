# Harness LEARNINGS

Bài học rút ra từ ticket. Mỗi dòng: `- [alias] YYYY-MM-DD · nội dung`.

- [toi] 2026-12-03 · Shell khóa cuộn mọi màn `/toi/*` (`.bodyMe { overflow: hidden }`) và ẩn thanh cuộn ở `.body` — màn dưới `/toi` phải tự có vùng cuộn (`root rootDock` → `dockScroll` → `actionBar`, mẫu `RegisterSignaturePage`), không thì nội dung dài bị cắt và nút cuối bị khuất (TK-20261202-0002).
- [toi] 2026-12-03 · `src/shared/chainage/routeChainage.ts` import không đuôi file nên `node --test` không nạp được — helper cần test thuần phải không import runtime từ file này (truyền `emptyRouteChainage` làm tham số).
