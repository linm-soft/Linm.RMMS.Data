# Harness INDEX — RMMS

1 dòng / alias. Card chi tiết: `docs/harness/cards/{alias}.md`. Alias SSOT: `docs/harness/features.json` (kèm `slug` · `hangMucCode`).

Cột `status` là trạng thái **lúc dựng card**. Trạng thái hiện tại: `harness-check --json --detail`.

Tài liệu của tính năng: `docs/tinh-nang/{mã}-{slug}/` (`docs/tinh-nang/README.md`) · trao đổi theo kỳ: `ky-hop-bo/README.md` · context: `docs/context/features/{slug}.md`.

| alias | routes | title | roles | apis | status | updatedAt |
|-------|--------|-------|-------|------|--------|-----------|
| `gop-y` | /toi/gop-y /toi/gop-y/moi /toi/gop-y/:id | Góp ý hệ thống | user (góp ý của mình) · platform admin (mọi góp ý, đổi trạng thái, Dev thread) | 6 | fresh | 2026-11-28T00:00:00Z |
| `ban-do-tuan` | /ban-do-tuan /patrol-map /field/map | Bản đồ tuần | người đã đăng nhập (ca của chính mình · `audience=self`) | 4 | fresh | 2026-11-27T21:27:41Z |
| `camera-tuan` | /camera-tuan /field/cam | Camera tuần đường | nhân viên đã đăng nhập (ca của chính mình · `audience=self`) · lưu sự cố cần `rmms-mobile:incident:create` | 9 | fresh | 2026-12-02T15:02:44Z |
| `cong-tac` | /cong-tac?vai=td\|tk\|ql | Hoạt động (hub theo vai) | tab theo `roleCaps` (tuanDuong · tuanKiem · quan-ly · cuc) · tab Quản lý khi `seesStaff` (`supervise:read` · quản lý · phạm vi xem) hoặc vai quan-ly · nghiệm thu cần `acceptance:read` (UI_PERMISSION_OFF đang mở) | 5 | fresh | 2026-12-02T18:21:02Z |
| `tuan-kiem` | /tuan-kiem /tuan-kiem/mo-dot /tuan-kiem/:id/{nhom,viec,so} /tuan-kiem/phat-hien /tuan-kiem/nhat-ky | Tuần kiểm (hub hiện trường) | nhân viên tuần kiểm (đợt của mình · `audience=self`) · ghi phát hiện cần `rmms-mobile:finding:write` · ký sổ: quản lý `isDeclaredManager`, không ký sổ của mình · vai Cục → `/cuc/bao-cao/tuan-kiem` | 12 | fresh | 2026-12-04T16:34:58Z |
| `toi` | /toi /toi/ly-trinh /toi/doi-mat-khau /toi/chu-ky /toi/thiet-bi /toi/cap-nhat /toi/to-chuc /toi/to-chuc/xac-nhan | Tôi (hồ sơ · tài khoản) | khách (hero + Đăng nhập, không có hàng tài khoản) · nhân viên đã đăng nhập (`me/*` theo claim `employee_id`) · Views khi `canPickRole` · Cấu hình chức vụ khi phiên linm-soft · Mimic khi mimic host · tìm quản lý / org-units / phòng ban cần `rmms-mobile:account:read` | 13 | fresh | 2026-12-04T16:42:03Z |
| `cuc` | /cuc /cuc/thong-tin /cuc/duong-day-nong /cuc/mang-luoi{,/:id} /cuc/dbvn /cuc/phien /cuc/bao-cao/khu /cuc/bao-cao/:mod /cuc/:khuKey{,/van-hanh,/ha-tang/:topic} | Cục Đường bộ (trang công khai · hub Cục · bảng Khu) | khách (`/cuc` · đường dây nóng; cửa khác → đăng nhập) · cán bộ đã đăng nhập · ô hub v2 theo `HOME_CARD_PERMS` · view Cục (v1 menu `cuc` · v2 role `cuc`) → `/cuc/bao-cao/:mod` · road-routes cần `rmms-mobile:account:read` (hoặc master read) · `api/v1/cuc/*` không có attribute quyền | 8 | fresh | 2026-12-04T16:59:48Z |
| `tuan-duong` | /tuan-duong /tuan-duong/mo-ca /tuan-duong/:id{,/diem-tuan,/ket-ca} /tuan-duong/diem-tuan /tuan-duong/su-co /tuan-duong/nhat-ky-tuan /tuan-duong/ban-do | Tuần đường (hub hiện trường) | nhân viên tuần đường (ca của mình · `audience=self`) · ghi điểm / kết ca cần `rmms-mobile:patrol:check-in` (UI_PERMISSION_OFF đang mở) · xem ca: `patrol:read` / `supervise:read` · tab Nhân sự khi `seesStaff` · vai Cục → `/cuc/bao-cao/tuan-duong` | 10 | fresh | 2026-12-04T16:51:42Z |
| `mang-luoi` | /cuc/mang-luoi{,?view=list} /cuc/mang-luoi/:id | Mạng lưới đường bộ | cán bộ đã đăng nhập (khách → `/dang-nhap?next=/cuc/mang-luoi`) · Danh sách / Chi tiết (road-routes) cần `rmms-mobile:account:read` (hoặc master read) · bản đồ tuyến (`api/v1/gis/*`) chỉ cần JWT · chỉ đọc | 7 | fresh | 2026-12-04T17:08:17Z |
| `cham-cong` | /cham-cong /cham-cong/report /cham-cong/day/:key /cham-cong/log/:id /field/attendance* | Chấm công | nhân viên đã đăng nhập (khách → cổng «Đăng nhập») · xem cần `rmms-mobile:attendance:read` · chấm vào cần `rmms-mobile:patrol:check-in` (hoặc `rmms-field:attendance:*`) · dữ liệu theo `IPatrolDataScope` | 3 | fresh | 2026-12-04T17:14:50Z |
