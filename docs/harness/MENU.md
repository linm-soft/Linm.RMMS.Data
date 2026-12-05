# Harness MENU — RMMS web mobile

> schemaVersion 2 · updatedAt 2026-12-05T02:26:45Z · MFE `Linm.Web.RMMS.Mobile` (`dev`). Path `src/…` tương đối MFE.
> Cây vai → tab dưới → hub / nhóm / ô → màn. `alias` → card `cards/{alias}.md`. «chưa map» = route chưa thuộc tính năng nào.
> Trạng thái hiện tại: `harness-check --json` (`menu`). Route chưa map: `harness-check --coverage`.

## Vai và tab

- Chế độ menu: `menuModeFromCaps` / `resolveMenuMode` — `src/services/auth/viewRoleRules.ts:103`, `:112`; trang vào sau đăng nhập `roleEntryPath` — `:133`.
- Tab dưới theo mode: `tabsForMode` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:116`–`:143`. Mất mạng → chỉ còn Trang Chủ — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:390`.
- Tab 2 «Hoạt động» `/cong-tac`: tab vai theo `hubRoleTabs` — `src/pages/WebRmmsCongTac/roleTabs.ts:41`; tên tab 2 theo `fieldTabSpec` — `:70`.

## Tuần đường (cũng là mode default) (`tuan-duong`)

- Trang Chủ `/trang-chu` → [`trang-chu`](cards/trang-chu.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:118`
- Tuần đường · «Hoạt động» khi có thêm tab Quản lý `/cong-tac` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:138`
  - Tuần đường (tab vai td) `/cong-tac?vai=td` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:63`
    - Mở ca `/tuan-duong/mo-ca` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:247`
    - Ghi điểm tuần `/tuan-duong/:id/diem-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:334`
    - Ghi nhận hư hỏng `/phan-anh` → [`phan-anh`](cards/phan-anh.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:376`
    - Hoạt động tuần đường — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:393`
      - Ca của tôi · Nhân sự quản lý → chi tiết ca `/tuan-duong/:id` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:425`
    - Báo cáo — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:576`
      - Danh sách sự cố `/tuan-duong/su-co` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:582`
      - Nhật ký tuần đường `/tuan-duong/nhat-ky-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:598`
    - Bản đồ — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:616`
      - Bản đồ ca / tuần đường `/tuan-duong/ban-do` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:621`
    - Khác — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:635`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:641`
      - Thu thập camera `/camera-tuan` → [`camera-tuan`](cards/camera-tuan.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:670`
      - Chấm công (khi không ở hub Hoạt động) `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:686`
      - Giám sát (khi supervise:read / chỉ xem) `/giam-sat` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:704`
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
      - Công tác nghiệm thu (khi acceptance:read) `/nghiem-thu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:131`
    - Khác — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:207`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:140`
      - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:141`
  - Chung — `src/pages/WebRmmsCongTac/CommonTiles.tsx:23`
    - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:29`
    - Chấm công `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:49`
- Vấn đề `/cuc/tuan/van-de-cong-viec` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:123`
  - Vấn đề đang mở (lọc hôm nay) `/van-de` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:82`
  - Việc đang xử lý (lọc hôm nay) `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:89`
  - Việc quá hạn (lọc hôm nay) `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:96`
  - Ghi sự cố `/van-de/moi` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:135`
  - Giao việc xử lý `/van-de` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:146`
  - Vấn đề — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:156`
    - Quản lý vấn đề `/van-de` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:161`
    - Bản đồ sự cố `/van-de?view=map` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:177`
  - Công việc — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:191`
    - Danh sách công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:196`
  - Khác — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:212`
    - Mẫu kiểm tra `/van-de/checklist` → [`van-de`](cards/van-de.md) — `src/pages/WebRmmsIssueHub/IssueHubPage.tsx:217`
- Công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:128`
- Tôi `/toi` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:133`
  - Cấu hình chức vụ (phiên linm-soft) `/cau-hinh-chuc-vu` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:286`
  - Mimic user (mimic host) `/web-rmms-role-gate` · chưa map — `src/pages/WebRmmsShell/MeTabPage.tsx:295`
  - Hàng đợi mất sóng `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:308`
  - Thông báo `/thong-bao` → [`thong-bao`](cards/thong-bao.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:321`
  - Góp ý hệ thống `/toi/gop-y` → [`gop-y`](cards/gop-y.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:328`
  - Xem lý trình của tôi `/toi/ly-trinh` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:336`
  - Thiết bị đăng nhập `/toi/thiet-bi` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:344`
  - Đăng ký chữ ký `/toi/chu-ky` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:352`
  - Đổi mật khẩu `/toi/doi-mat-khau` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:360`
  - Cập nhật thông tin `/toi/cap-nhat` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:368`
  - Xem thông tin tổ chức `/toi/to-chuc` → [`toi`](cards/toi.md) — `src/pages/WebRmmsShell/MeTabPage.tsx:376`

## Tuần kiểm (`tuan-kiem`)

- Trang Chủ `/trang-chu` → [`trang-chu`](cards/trang-chu.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:118`
- Tuần kiểm · «Hoạt động» khi có thêm tab Quản lý `/cong-tac` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:138`
  - Tuần kiểm (tab vai tk) `/cong-tac?vai=tk` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:68`
    - Mở ca `/tuan-kiem/mo-dot` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:246`
    - Ghi điểm tuần `/tuan-kiem/:id/diem-tuan` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:259`
    - Tạm dừng `/tuan-kiem/:id/ket-ca?action=tam-dung` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:278`
    - Hoạt động tuần kiểm — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:363`
      - Vào ca · 6 việc tuần kiểm `/tuan-kiem/:id` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:225`
    - Báo cáo — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:454`
      - Sổ phát hiện `/tuan-kiem/phat-hien` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:457`
      - Nhật ký tuần kiểm `/tuan-kiem/nhat-ky` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:465`
      - Biên bản `/bien-ban` → [`bien-ban`](cards/bien-ban.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:475`
      - Tần suất `/tan-suat` → [`tan-suat`](cards/tan-suat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:483`
    - Bản đồ — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:492`
      - Bản đồ đợt tuần kiểm `/tuan-kiem/ban-do` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:495`
    - Giám sát — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:505`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:510`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:525`
    - Khác — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:536`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:541`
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
      - Công tác nghiệm thu (khi acceptance:read) `/nghiem-thu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:131`
    - Khác — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:207`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:140`
      - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:141`
  - Chung — `src/pages/WebRmmsCongTac/CommonTiles.tsx:23`
    - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:29`
    - Chấm công `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:49`
- Vấn đề `/cuc/tuan/van-de-cong-viec` — như ở vai `tuan-duong`
- Công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:128`
- Tôi `/toi` — như ở vai `tuan-duong`

## Quản lý (`quan-ly`)

- Trang Chủ `/trang-chu` → [`trang-chu`](cards/trang-chu.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:118`
- Hoạt động `/cong-tac` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:138`
  - Tuần đường (tab vai td) `/cong-tac?vai=td` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:63`
    - Mở ca `/tuan-duong/mo-ca` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:247`
    - Ghi điểm tuần `/tuan-duong/:id/diem-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:334`
    - Ghi nhận hư hỏng `/phan-anh` → [`phan-anh`](cards/phan-anh.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:376`
    - Hoạt động tuần đường — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:393`
      - Ca của tôi · Nhân sự quản lý → chi tiết ca `/tuan-duong/:id` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:425`
    - Báo cáo — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:576`
      - Danh sách sự cố `/tuan-duong/su-co` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:582`
      - Nhật ký tuần đường `/tuan-duong/nhat-ky-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:598`
    - Bản đồ — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:616`
      - Bản đồ ca / tuần đường `/tuan-duong/ban-do` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:621`
    - Khác — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:635`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:641`
      - Thu thập camera `/camera-tuan` → [`camera-tuan`](cards/camera-tuan.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:670`
      - Chấm công (khi không ở hub Hoạt động) `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:686`
      - Giám sát (khi supervise:read / chỉ xem) `/giam-sat` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:704`
  - Tuần kiểm (tab vai tk) `/cong-tac?vai=tk` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:68`
    - Mở ca `/tuan-kiem/mo-dot` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:246`
    - Ghi điểm tuần `/tuan-kiem/:id/diem-tuan` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:259`
    - Tạm dừng `/tuan-kiem/:id/ket-ca?action=tam-dung` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:278`
    - Hoạt động tuần kiểm — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:363`
      - Vào ca · 6 việc tuần kiểm `/tuan-kiem/:id` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:225`
    - Báo cáo — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:454`
      - Sổ phát hiện `/tuan-kiem/phat-hien` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:457`
      - Nhật ký tuần kiểm `/tuan-kiem/nhat-ky` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:465`
      - Biên bản `/bien-ban` → [`bien-ban`](cards/bien-ban.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:475`
      - Tần suất `/tan-suat` → [`tan-suat`](cards/tan-suat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:483`
    - Bản đồ — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:492`
      - Bản đồ đợt tuần kiểm `/tuan-kiem/ban-do` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:495`
    - Giám sát — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:505`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:510`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:525`
    - Khác — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:536`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:541`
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
      - Công tác nghiệm thu (khi acceptance:read) `/nghiem-thu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:131`
    - Khác — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:207`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:140`
      - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:141`
  - Chung — `src/pages/WebRmmsCongTac/CommonTiles.tsx:23`
    - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:29`
    - Chấm công `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:49`
- Vấn đề `/cuc/tuan/van-de-cong-viec` — như ở vai `tuan-duong`
- Công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:128`
- Tôi `/toi` — như ở vai `tuan-duong`

## Cục Đường bộ Việt Nam (`cuc`)

- Trang Chủ (hub Cục) `/cuc` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:140`
  - Tuần đường `/cuc/bao-cao/tuan-duong` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:166`
    - Giám sát (khi có nhân sự) — `src/pages/WebRmmsCuc/moduleMenu.ts:75`
      - Giám sát tuần đường `/giam-sat/tuan-duong` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:76`
      - Bản đồ ca / tuần đường `/tuan-duong/ban-do` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:77`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:78`
    - Báo cáo — `src/pages/WebRmmsCuc/moduleMenu.ts:80`
      - Nhật ký tuần đường (Mẫu 2) `/tuan-duong/nhat-ky-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:81`
      - Danh sách sự cố `/tuan-duong/su-co` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:82`
      - Sổ trực BĐGT, trực chốt, xử lý sự cố (Mẫu 3) `/cuc/tuan/tuan-duong/so-sach/so-truc` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:83`
  - Tuần kiểm `/cuc/bao-cao/tuan-kiem` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:176`
    - Giám sát (khi có nhân sự) — `src/pages/WebRmmsCuc/moduleMenu.ts:89`
      - Giám sát tuần kiểm `/giam-sat/tuan-kiem` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:90`
      - Bản đồ đợt tuần kiểm `/tuan-kiem/ban-do` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:91`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:92`
    - Báo cáo — `src/pages/WebRmmsCuc/moduleMenu.ts:94`
      - Sổ phát hiện `/tuan-kiem/phat-hien` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:95`
      - Nhật ký tuần kiểm (xuất file) `/cuc/bao-cao/nhat-ky-tuan-kiem` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:96`
      - Biên bản `/bien-ban` → [`bien-ban`](cards/bien-ban.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:97`
      - Tần suất `/tan-suat` → [`tan-suat`](cards/tan-suat.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:98`
      - Sổ theo dõi kết quả BDTX (Mẫu 8) `/cuc/tuan/tuan-kiem/so-sach/ket-qua-bdtx` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:99`
  - Quản lý tài sản `/cuc/bao-cao/tai-san` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:186`
    - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:105`
    - Tra cứu tài sản theo loại `/cuc/tai-san` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsCuc/moduleMenu.ts:108`
- Tôi `/toi` — như ở vai `tuan-duong`

## View v2 (VITE_ENABLE_VIEW_V2) (`v2`)

- Trang Chủ (hub Cục) `/cuc` → [`cuc`](cards/cuc.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:142`
- Tab vai theo hồ sơ (td · tk · ql) `/cong-tac` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:138`
  - Tuần đường (tab vai td) `/cong-tac?vai=td` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:63`
    - Mở ca `/tuan-duong/mo-ca` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:247`
    - Ghi điểm tuần `/tuan-duong/:id/diem-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:334`
    - Ghi nhận hư hỏng `/phan-anh` → [`phan-anh`](cards/phan-anh.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:376`
    - Hoạt động tuần đường — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:393`
      - Ca của tôi · Nhân sự quản lý → chi tiết ca `/tuan-duong/:id` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:425`
    - Báo cáo — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:576`
      - Danh sách sự cố `/tuan-duong/su-co` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:582`
      - Nhật ký tuần đường `/tuan-duong/nhat-ky-tuan` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:598`
    - Bản đồ — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:616`
      - Bản đồ ca / tuần đường `/tuan-duong/ban-do` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:621`
    - Khác — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:635`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:641`
      - Thu thập camera `/camera-tuan` → [`camera-tuan`](cards/camera-tuan.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:670`
      - Chấm công (khi không ở hub Hoạt động) `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:686`
      - Giám sát (khi supervise:read / chỉ xem) `/giam-sat` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:704`
  - Tuần kiểm (tab vai tk) `/cong-tac?vai=tk` → [`cong-tac`](cards/cong-tac.md) — `src/pages/WebRmmsCongTac/CongTacPage.tsx:68`
    - Mở ca `/tuan-kiem/mo-dot` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:246`
    - Ghi điểm tuần `/tuan-kiem/:id/diem-tuan` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:259`
    - Tạm dừng `/tuan-kiem/:id/ket-ca?action=tam-dung` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:278`
    - Hoạt động tuần kiểm — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:363`
      - Vào ca · 6 việc tuần kiểm `/tuan-kiem/:id` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:225`
    - Báo cáo — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:454`
      - Sổ phát hiện `/tuan-kiem/phat-hien` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:457`
      - Nhật ký tuần kiểm `/tuan-kiem/nhat-ky` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:465`
      - Biên bản `/bien-ban` → [`bien-ban`](cards/bien-ban.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:475`
      - Tần suất `/tan-suat` → [`tan-suat`](cards/tan-suat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:483`
    - Bản đồ — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:492`
      - Bản đồ đợt tuần kiểm `/tuan-kiem/ban-do` → [`tuan-kiem`](cards/tuan-kiem.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:495`
    - Giám sát — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:505`
      - Ký nhật ký tuần đường `/tuan-duong/so-sach/ky-tuan-duong` → [`tuan-duong`](cards/tuan-duong.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:510`
      - Sổ đã ký `/giam-sat/so-da-ky` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:525`
    - Khác — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:536`
      - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:541`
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
      - Công tác nghiệm thu (khi acceptance:read) `/nghiem-thu` → [`nghiem-thu`](cards/nghiem-thu.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:131`
    - Khác — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:207`
      - Bản đồ camera `/giam-sat/ban-do-camera` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:140`
      - Dashboard tài sản `/giam-sat/tai-san` → [`giam-sat`](cards/giam-sat.md) — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:141`
  - Chung — `src/pages/WebRmmsCongTac/CommonTiles.tsx:23`
    - Lưu trữ `/luu-tru` → [`luu-tru`](cards/luu-tru.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:29`
    - Chấm công `/cham-cong` → [`cham-cong`](cards/cham-cong.md) — `src/pages/WebRmmsCongTac/CommonTiles.tsx:49`
- Vấn đề `/cuc/tuan/van-de-cong-viec` — như ở vai `tuan-duong`
- Công việc `/cong-viec` → [`cong-viec`](cards/cong-viec.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:128`
- Tôi `/toi` — như ở vai `tuan-duong`

## Admin chưa chọn vai (`pick`)

- Trang Chủ `/trang-chu` → [`trang-chu`](cards/trang-chu.md) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:118`
- Tôi `/toi` — như ở vai `tuan-duong`

## Bỏ qua khi đối chiếu route

`/dev` · `/dang-nhap` · `/web-rmms-role-gate` (`menu.json` `ignoreRoutes`).

## Nguồn

| repo | path | neo |
|------|------|-----|
| Linm.Web.RMMS.Mobile | `src/services/auth/viewRoleRules.ts` | `export function menuModeFromCaps`, `export function resolveMenuMode`, `export function roleEntryPath` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` | `function tabsForMode(` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsShell/paths.ts` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/roleTabs.ts` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/CongTacPage.tsx` | `layout="role-tab"`, `<ManagerTabPanel`, `<CommonTiles` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/CommonTiles.tsx` | cả file |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx` | `const books`, `const done`, `const watch`, `const other`, `sectionLabel` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` | `navigate(`, `sectionLabel` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsMobileA/InspectHubPage.tsx` | `navigate(`, `to: `, `sectionLabel` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsIssueHub/IssueHubPage.tsx` | `navigate(`, `to: issueHubPaths`, `sectionLabel` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsShell/MeTabPage.tsx` | `label={t(`, `navigate('` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsCuc/moduleMenu.ts` | `export function moduleMenuGroups`, `export const CUC_MODULE_ROWS` |
| Linm.Web.RMMS.Mobile | `src/pages/WebRmmsQuanLy/lookupStatic.ts` | `'ql.grp.`, `'ql.book.`, `'ql.sup.`, `'ql.accept.row'` |
