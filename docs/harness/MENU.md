# Harness MENU — RMMS web mobile

> schemaVersion 2 · updatedAt 2026-12-05T04:20:45Z · MFE `Linm.Web.RMMS.Mobile` (`dev`, working tree). Path `src/…` tương đối MFE.
> Cây vai → tab dưới → hub / nhóm / ô → màn. `alias` → card `cards/{alias}.md`. «chưa map» = route chưa thuộc tính năng nào.
> Trạng thái hiện tại: `harness-check --json` (`menu`). Route chưa map: `harness-check --coverage`.

> **2026-12-05:** vai Cục (`cuc`) và view v2 (`VITE_ENABLE_VIEW_V2`) **đã bỏ** (quyết định user) — code MFE đang ở nhánh `dev` (working tree) đã gỡ mode `cuc` / `v2` khỏi `MenuMode` (`src/services/auth/viewRoleRules.ts:8`) và `tabsForMode`. Chức danh server `role = 'cuc'` → vai Quản lý (`:105`). Các trang bảng trước ở `/cuc/*` nay ở gốc (`/thong-tin`, `/dbvn`, `/tuan`, `/bao-cao`, `/khu/:khuKey`… — `src/index.tsx:783`–`:845`); `/cuc` = trang chủ công khai vẫn dùng. Plan dọn: `docs/plan/drop-cuc-v2/plan.md` (repo MFE).

## Vai và tab

- Chế độ menu: `menuModeFromCaps` / `resolveMenuMode` — `src/services/auth/viewRoleRules.ts:103`, `:112`; trang vào sau đăng nhập `roleEntryPath` — `:130`.
- Tab dưới theo mode: `tabsForMode` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:104`–`:129` (`pick` → Trang Chủ + Tôi; mọi vai khác → 5 tab). Mất mạng → chỉ còn Trang Chủ — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:375`.
- Tab 2 «Hoạt động» `/cong-tac`: tab vai theo `hubRoleTabs` — `src/pages/WebRmmsCongTac/roleTabs.ts:41`; tên tab 2 theo `fieldTabSpec` — `:69`.
- Trang Chủ `/trang-chu` = `PublicHomePage` (3 cửa) — `src/index.tsx:782`, `:297`; cửa «Hoạt động» khi chưa đăng nhập → `/dang-nhap?next=/dbvn` — `src/pages/WebRmmsCucPublic/PublicHomePage.tsx:24`.

## Tuần đường (cũng là mode default) (`tuan-duong`)

- Trang Chủ `/trang-chu` → [`trang-chu`](cards/trang-chu.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:106`
  - Thông tin về hệ thống đường bộ `/thong-tin` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCucPublic/PublicHomePage.tsx:30`
    - Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý `/mang-luoi` → [`mang-luoi`](cards/mang-luoi.md) — `src/pages/WebRmmsCucPublic/InfoHubPage.tsx:31`
    - Công trình đường bộ (cầu, hầm, cống...) `/tai-san` → [`tai-san`](cards/tai-san.md) — `src/pages/WebRmmsCucPublic/InfoHubPage.tsx:44`
    - Bản đồ số & tra cứu thông tin `/ban-do-so` → [`ban-do-so`](cards/ban-do-so.md) — `src/pages/WebRmmsCucPublic/InfoHubPage.tsx:52`
  - Hoạt động quản lý, bảo trì đường bộ `/dbvn` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCucPublic/PublicHomePage.tsx:37`
    - Kế hoạch bảo trì `/ke-hoach` → [`ke-hoach`](cards/ke-hoach.md) — `src/pages/WebRmmsCuc/CucHomePage.tsx:13`
    - Quản lý tài sản `/quan-ly-tai-san` → [`tai-san`](cards/tai-san.md) — `src/pages/WebRmmsCuc/CucHomePage.tsx:15`
    - Hoạt động Tuần đường và Tuần kiểm đường bộ `/tuan` → [`tuan`](cards/tuan.md) — `src/pages/WebRmmsCuc/CucHomePage.tsx:16`
    - Nghiệm thu, thanh toán `/nghiem-thu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCuc/CucHomePage.tsx:17`
    - Phòng chống thiên tai `/thien-tai` → [`thien-tai`](cards/thien-tai.md) — `src/pages/WebRmmsCuc/CucHomePage.tsx:18`
    - An toàn giao thông `/atgt` → [`atgt`](cards/atgt.md) — `src/pages/WebRmmsCuc/CucHomePage.tsx:19`
    - Báo cáo, thống kê `/bao-cao` → [`bao-cao`](cards/bao-cao.md) — `src/pages/WebRmmsCuc/CucHomePage.tsx:20`
  - Đường dây nóng `/duong-day-nong` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCucPublic/PublicHomePage.tsx:45`
- Tuần đường · «Hoạt động» khi có thêm tab Quản lý `/cong-tac` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:126`
  - Tuần đường (tab vai td) `/cong-tac?vai=td` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:63`
    - Mở ca `/tuan-duong/mo-ca` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:245`
    - Ghi điểm tuần `/tuan-duong/:id/diem-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:332`
    - Ghi nhận hư hỏng `/phan-anh` → [`phan-anh`](cards/phan-anh.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:374`
    - Hoạt động tuần đường — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:391`
      - Ca của tôi · Nhân sự quản lý → chi tiết ca `/tuan-duong/:id` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:423`
    - Báo cáo — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:574`
      - Danh sách sự cố `/tuan-duong/su-co` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:580`
      - Nhật ký tuần đường `/tuan-duong/nhat-ky-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:596`
    - Bản đồ — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:614`
      - Bản đồ ca / tuần đường `/tuan-duong/ban-do` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:619`
    - Khác — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:633`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:639`
      - Thu thập camera `/camera-tuan` → [`camera-tuan`](cards/camera-tuan.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:668`
      - Chấm công (khi không ở hub Hoạt động) `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:684`
      - Giám sát (khi supervise:read / chỉ xem) `/giam-sat` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:702`
  - Quản lý (tab vai ql — khi seesStaff hoặc vai quan-ly) `/cong-tac?vai=ql` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:73`
    - Giám sát — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:148`
      - Giám sát tuần đường `/giam-sat/tuan-duong` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:135`
      - Giám sát tuần kiểm `/giam-sat/tuan-kiem` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:136`
    - Sổ cần tôi ký — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:157`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:123`
      - Ký nhật ký tuần kiểm `/tuan-kiem/so-sach/yeu-cau` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:124`
      - Sổ trực BĐGT, trực chốt, xử lý sự cố `/tuan-duong/so-sach/so-truc` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:125`
      - Sổ theo dõi kết quả BDTX `/tuan-kiem/so-sach/ket-qua-bdtx` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:126`
    - Nhân sự ca hôm nay `/cong-tac/nhan-su` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:165`
    - Đã xử lý — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:201`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:129`
      - Công tác nghiệm thu (khi acceptance:read) `/nghiem-thu/phieu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:131`
    - Khác — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:207`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:140`
      - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:141`
  - Chung — `src/pages/WebRmmsCongTac/CommonTiles.tsx:23`
    - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:29`
    - Chấm công `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:49`
- Vấn đề `/tuan/van-de-cong-viec` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:111`
  - Vấn đề đang mở (lọc hôm nay) `/van-de` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:79`
  - Việc đang xử lý (lọc hôm nay) `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:86`
  - Việc quá hạn (lọc hôm nay) `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:93`
  - Ghi sự cố `/van-de/moi` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:132`
  - Giao việc xử lý `/van-de` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:143`
  - Vấn đề — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:153`
    - Quản lý vấn đề `/van-de` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:158`
    - Bản đồ sự cố `/van-de?view=map` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:174`
  - Công việc — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:188`
    - Danh sách công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:193`
  - Khác — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:209`
    - Mẫu kiểm tra `/van-de/checklist` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:214`
- Công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:116`
- Tôi `/toi` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:121`
  - Cấu hình chức vụ (phiên linm-soft) `/cau-hinh-chuc-vu` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:285`
  - Mimic user (mimic host) `/web-rmms-role-gate` · chưa map — `src/pages/WebRmmsShell/MeTabPage.tsx:294`
  - Hàng đợi mất sóng `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:307`
  - Thông báo `/thong-bao` → [`thong-bao`](cards/thong-bao.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:320`
  - Góp ý hệ thống `/toi/gop-y` → [`gop-y`](cards/gop-y.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:327`
  - Xem lý trình của tôi `/toi/ly-trinh` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:335`
  - Thiết bị đăng nhập `/toi/thiet-bi` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:343`
  - Đăng ký chữ ký `/toi/chu-ky` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:351`
  - Đổi mật khẩu `/toi/doi-mat-khau` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:359`
  - Cập nhật thông tin `/toi/cap-nhat` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:367`
  - Xem thông tin tổ chức `/toi/to-chuc` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:375`

## Tuần kiểm (`tuan-kiem`)

- Trang Chủ `/trang-chu` — như ở vai `tuan-duong`
- Tuần kiểm · «Hoạt động» khi có thêm tab Quản lý `/cong-tac` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:126`
  - Tuần kiểm (tab vai tk) `/cong-tac?vai=tk` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:68`
    - Mở ca `/tuan-kiem/mo-dot` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:244`
    - Ghi điểm tuần `/tuan-kiem/:id/diem-tuan` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:257`
    - Tạm dừng `/tuan-kiem/:id/ket-ca?action=tam-dung` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:276`
    - Hoạt động tuần kiểm — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:361`
      - Vào ca · 6 việc tuần kiểm `/tuan-kiem/:id` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:223`
    - Báo cáo — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:452`
      - Sổ phát hiện `/tuan-kiem/phat-hien` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:455`
      - Nhật ký tuần kiểm `/tuan-kiem/nhat-ky` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:463`
      - Biên bản `/bien-ban` → [`bien-ban`](cards/bien-ban.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:473`
      - Tần suất `/tan-suat` → [`tan-suat`](cards/tan-suat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:481`
    - Bản đồ — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:490`
      - Bản đồ đợt tuần kiểm `/tuan-kiem/ban-do` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:493`
    - Giám sát — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:503`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:508`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:523`
    - Khác — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:534`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:539`
  - Quản lý (tab vai ql — khi seesStaff hoặc vai quan-ly) `/cong-tac?vai=ql` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:73`
    - Giám sát — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:148`
      - Giám sát tuần đường `/giam-sat/tuan-duong` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:135`
      - Giám sát tuần kiểm `/giam-sat/tuan-kiem` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:136`
    - Sổ cần tôi ký — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:157`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:123`
      - Ký nhật ký tuần kiểm `/tuan-kiem/so-sach/yeu-cau` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:124`
      - Sổ trực BĐGT, trực chốt, xử lý sự cố `/tuan-duong/so-sach/so-truc` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:125`
      - Sổ theo dõi kết quả BDTX `/tuan-kiem/so-sach/ket-qua-bdtx` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:126`
    - Nhân sự ca hôm nay `/cong-tac/nhan-su` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:165`
    - Đã xử lý — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:201`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:129`
      - Công tác nghiệm thu (khi acceptance:read) `/nghiem-thu/phieu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:131`
    - Khác — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:207`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:140`
      - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:141`
  - Chung — `src/pages/WebRmmsCongTac/CommonTiles.tsx:23`
    - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:29`
    - Chấm công `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:49`
- Vấn đề `/tuan/van-de-cong-viec` — như ở vai `tuan-duong`
- Công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:116`
- Tôi `/toi` — như ở vai `tuan-duong`

## Quản lý (`quan-ly`)

- Trang Chủ `/trang-chu` — như ở vai `tuan-duong`
- Hoạt động `/cong-tac` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:126`
  - Tuần đường (tab vai td) `/cong-tac?vai=td` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:63`
    - Mở ca `/tuan-duong/mo-ca` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:245`
    - Ghi điểm tuần `/tuan-duong/:id/diem-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:332`
    - Ghi nhận hư hỏng `/phan-anh` → [`phan-anh`](cards/phan-anh.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:374`
    - Hoạt động tuần đường — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:391`
      - Ca của tôi · Nhân sự quản lý → chi tiết ca `/tuan-duong/:id` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:423`
    - Báo cáo — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:574`
      - Danh sách sự cố `/tuan-duong/su-co` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:580`
      - Nhật ký tuần đường `/tuan-duong/nhat-ky-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:596`
    - Bản đồ — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:614`
      - Bản đồ ca / tuần đường `/tuan-duong/ban-do` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:619`
    - Khác — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:633`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:639`
      - Thu thập camera `/camera-tuan` → [`camera-tuan`](cards/camera-tuan.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:668`
      - Chấm công (khi không ở hub Hoạt động) `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:684`
      - Giám sát (khi supervise:read / chỉ xem) `/giam-sat` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:702`
  - Tuần kiểm (tab vai tk) `/cong-tac?vai=tk` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:68`
    - Mở ca `/tuan-kiem/mo-dot` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:244`
    - Ghi điểm tuần `/tuan-kiem/:id/diem-tuan` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:257`
    - Tạm dừng `/tuan-kiem/:id/ket-ca?action=tam-dung` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:276`
    - Hoạt động tuần kiểm — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:361`
      - Vào ca · 6 việc tuần kiểm `/tuan-kiem/:id` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:223`
    - Báo cáo — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:452`
      - Sổ phát hiện `/tuan-kiem/phat-hien` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:455`
      - Nhật ký tuần kiểm `/tuan-kiem/nhat-ky` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:463`
      - Biên bản `/bien-ban` → [`bien-ban`](cards/bien-ban.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:473`
      - Tần suất `/tan-suat` → [`tan-suat`](cards/tan-suat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:481`
    - Bản đồ — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:490`
      - Bản đồ đợt tuần kiểm `/tuan-kiem/ban-do` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:493`
    - Giám sát — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:503`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:508`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:523`
    - Khác — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:534`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:539`
  - Quản lý (tab vai ql — khi seesStaff hoặc vai quan-ly) `/cong-tac?vai=ql` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:73`
    - Giám sát — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:148`
      - Giám sát tuần đường `/giam-sat/tuan-duong` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:135`
      - Giám sát tuần kiểm `/giam-sat/tuan-kiem` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:136`
    - Sổ cần tôi ký — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:157`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:123`
      - Ký nhật ký tuần kiểm `/tuan-kiem/so-sach/yeu-cau` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:124`
      - Sổ trực BĐGT, trực chốt, xử lý sự cố `/tuan-duong/so-sach/so-truc` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:125`
      - Sổ theo dõi kết quả BDTX `/tuan-kiem/so-sach/ket-qua-bdtx` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:126`
    - Nhân sự ca hôm nay `/cong-tac/nhan-su` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:165`
    - Đã xử lý — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:201`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:129`
      - Công tác nghiệm thu (khi acceptance:read) `/nghiem-thu/phieu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:131`
    - Khác — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:207`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:140`
      - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:141`
  - Chung — `src/pages/WebRmmsCongTac/CommonTiles.tsx:23`
    - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:29`
    - Chấm công `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:49`
- Vấn đề `/tuan/van-de-cong-viec` — như ở vai `tuan-duong`
- Công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:116`
- Tôi `/toi` — như ở vai `tuan-duong`

## Admin chưa chọn vai (`pick`)

- Trang Chủ `/trang-chu` — như ở vai `tuan-duong`
- Tôi `/toi` — như ở vai `tuan-duong`

## Bỏ qua khi đối chiếu route

`/dev` · `/dang-nhap` · `/web-rmms-role-gate` (`menu.json` `ignoreRoutes`).

## Nguồn

| repo | path | neo |
|------|------|-----|
| Linm.Web.RMMS.Mobile | `src/services/auth/viewRoleRules.ts` | `export function menuModeFromCaps`, `export function resolveMenuMode`, `export function roleEntryPath` (span 14) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` | `function tabsForMode(` (span 29) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsShell/paths.ts` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/roleTabs.ts` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/CongTacPage.tsx` | `layout="role-tab"`, `<ManagerTabPanel`, `<CommonTiles` (span 3) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/CommonTiles.tsx` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx` | `const books`, `const done`, `const watch`, `const other`, `sectionLabel` (span 9) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` | `navigate(`, `sectionLabel` (span 8) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsMobileA/InspectHubPage.tsx` | `navigate(`, `to: `, `sectionLabel` (span 3) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsIssueHub/IssueHubPage.tsx` | `navigate(`, `to: issueHubPaths`, `sectionLabel` (span 8) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsShell/MeTabPage.tsx` | `label={t(`, `navigate('` (span 2) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsQuanLy/lookupStatic.ts` | `'ql.grp.`, `'ql.book.`, `'ql.sup.`, `'ql.accept.row'` (span 1) |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCucPublic/PublicHomePage.tsx` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCucPublic/InfoHubPage.tsx` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCuc/CucHomePage.tsx` | `const HOME` (span 10) |
