# Harness LEARNINGS

Bài học rút ra từ ticket. Mỗi dòng: `- [alias] YYYY-MM-DD · nội dung`.

- [toi] 2026-12-03 · Shell khóa cuộn mọi màn `/toi/*` (`.bodyMe { overflow: hidden }`) và ẩn thanh cuộn ở `.body` — màn dưới `/toi` phải tự có vùng cuộn (`root rootDock` → `dockScroll` → `actionBar`, mẫu `RegisterSignaturePage`), không thì nội dung dài bị cắt và nút cuối bị khuất (TK-20261202-0002).
- [toi] 2026-12-03 · `src/shared/chainage/routeChainage.ts` import không đuôi file nên `node --test` không nạp được — helper cần test thuần phải không import runtime từ file này (truyền `emptyRouteChainage` làm tham số).
- [cuc] 2026-12-04 · URL `/m/<x>` của web mobile v1 bỏ tiền tố `/cuc` (`cucPublicPaths.ts`): `/m/bao-cao` = route `/cuc/bao-cao` (`ReportHubPage`), v2 = `/m/v2/bao-cao` — đọc yêu cầu «implement vào m/…» theo route memory, không phải route mới (TK-20261203-0002).
- [cuc] 2026-12-04 · Chặn vai Cục khỏi hub làm việc phải bọc cả hub hiện trường `/tuan-duong`, `/tuan-kiem` (không chỉ `/cuc/tuan/*`): `appBack.ts` cho màn con (`/tuan-duong/ban-do|su-co`, `/tuan-kiem/ban-do|phat-hien`) back cố định về hub hiện trường; ở v1 `UI_PERMISSION_OFF` tắt `foreignRolePath` nên không có lớp chặn khác (TK-20261203-0002).
- [*] 2026-12-05 · Vai Cục (`cuc`), view v2 (`VITE_ENABLE_VIEW_V2`) và mọi route alias (`web-rmms-*`, `field/*`, `asset/*`, `incident/*`, `/hoat-dong/*`, `/quan-ly/*`, Retired…) **đã xóa khỏi code** MFE + BE (DB không đổi; view `cuc` cũ → `quan-ly`). Route memory = URL công khai: `/cuc/{x}` → `/{x}` (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/ke-hoach`…), `/cuc/{khu}` → `/khu/{khu}`, kho tài sản `/tai-san/kho`, phiếu nghiệm thu `/nghiem-thu/phieu`. Card không mô tả vai Cục / v2 / alias. Trang chủ `/trang-chu` và `/cuc` vẫn dùng.
