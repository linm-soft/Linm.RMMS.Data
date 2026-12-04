# Hub «Hoạt động» theo vai — `/cong-tac`

> **Slug:** `web-rmms-hub-hoat-dong` · **Module:** Patrol · **Phase:** dev (implemented)
> **Status:** Bản final đã commit 2026-12-03 — MFE `Linm.Web.RMMS.Mobile` nhánh `feat/osm-route-mapref` (`4918fe0`)
> **Hạng mục HĐ:** `04` (Tuần đường / tuần kiểm) · **Harness:** `docs/harness/cards/cong-tac.md`
> **Design:** MFE `docs/plan/hub-hoat-dong/ux-design.md` (§9 = bản final) · `plan.md` · prototype phương án B https://claude.ai/artifact/FPXAAfvkpboBSYC7ncryLm
> **Peer:** `quan-ly-context` · `tuan-kiem-context` · `web-rmms-mobile-a` · `web-rmms-role-gate` · `review-rmms-role`

## 1. Mục tiêu

Người có nhiều vai (Tuần đường · Tuần kiểm · Quản lý) làm đủ việc trên **một màn**. Mỗi vai chỉ thấy tính năng của mình, xếp Hoạt động → Báo cáo → Bản đồ → Khác. Mỗi tính năng **một chỗ**, không trùng với thanh đáy (Vấn đề · Công việc).

## 2. Bản final (view chốt)

| Phần | Luật |
|------|------|
| Thanh đáy | 5 tab v1 + v2: Trang chủ · **Tab 2** · Vấn đề · Công việc · Tôi. Tab 2 = «Tuần đường» / «Tuần kiểm» khi một vai, «Hoạt động» khi ≥ 2 vai → `/cong-tac`. Cục v1: giữ 2 tab |
| Tab vai | Gạch chân trong dải header. TĐ khi `tuanDuong` · TK khi `tuanKiem` · QL khi `seesStaff` **hoặc** vai Quản lý. Vai Quản lý luôn đủ 3 tab. Mở sẵn `?vai=` → vai mặc định → tab đầu |
| Tab Tuần đường | Thẻ ca + Ghi điểm tuần · Ghi nhận hư hỏng · link «Sự cố của ca» (`/van-de?sessionId=`) │ Nhật ký tuần đường (Mẫu 2) │ Bản đồ ca │ Thu thập camera |
| Tab Tuần kiểm | Thẻ đợt + Ghi điểm tuần · Tạm dừng │ Sổ phát hiện · Nhật ký tuần kiểm (Mẫu 1) · Biên bản · Tần suất │ Bản đồ đợt │ Giám sát (Ký nhật ký tuần đường · Sổ đã ký) **chỉ khi user không có tab QL** |
| Tab Quản lý | Nhân sự ca hôm nay (pill TĐ/TK) │ **Sổ cần tôi ký** (Hôm nay/Tuần này, số chờ trên từng sổ): Ký nhật ký tuần đường (Mẫu 2) · Ký nhật ký tuần kiểm (Mẫu 1) · Sổ trực BĐGT, trực chốt, xử lý sự cố (Mẫu 3) · Sổ theo dõi kết quả BDTX (Mẫu 8) │ Đã xử lý: Sổ đã ký · Công tác nghiệm thu │ Giám sát TĐ · TK · Bản đồ camera |
| Chung | Lưu trữ · Chấm công — dưới mọi tab |
| Bỏ khỏi hub | «Danh sách sự cố» (trùng tab Vấn đề) · tab con «Ca của tôi / Nhân sự quản lý» · khối đếm «Cần tôi xử lý» riêng |

## 3. Tên sổ — theo bộ mẫu Cục 08/2026

Nguồn: «Sổ sách, biểu mẫu trình LĐ Cục» 20/08/2026 (RAG `data-import`). **Mẫu 1 = Nhật ký tuần kiểm · Mẫu 2 = Nhật ký tuần đường · Mẫu 3 = Sổ trực bảo đảm giao thông, trực chốt và xử lý sự cố · Mẫu 8 = Sổ theo dõi kết quả thực hiện BDTX.** `11-CSDL-SO-SACH-DATABASE-API.md` (STALE) còn đánh số cũ — không dùng.

Quy ước nhãn: màn xem / xuất sổ = tên sổ · màn ký = «Ký …» + icon bút ký · dòng phụ luôn ghi «Mẫu N». Cột «Người nhận báo cáo ghi nhận xét … Ký tên» của Mẫu 1 / Mẫu 2 là phần ký.

## 4. Giữ nguyên (Top 17 #16)

Hub cũ `/tuan-duong` · `/tuan-kiem` · `/cuc/tuan/tuan-duong` · `/cuc/tuan/tuan-kiem` vẫn chạy (prop `layout` mặc định `hub`). Vai Quản lý: `roleEntryPath` → `/cong-tac`. Dọn hub cũ = commit riêng sau `convert_cleanup`.

## 5. Gap

| Id | Việc |
|----|------|
| GAP-HUB-HD-01 | Gói Tuần kiểm thiếu `supervise:read` / `book:sign` → Ký nhật ký tuần đường + Sổ đã ký bên TK chỉ mở nhờ `UI_PERMISSION_OFF` |
| GAP-HUB-HD-02 | `UI_PERMISSION_OFF = true` → luật đẩy route theo vai chưa chạy; chỉ có unit test |
| GAP-HUB-HD-03 | Chưa kiểm tay đủ tổ hợp vai (TĐ · TK · QL · TĐ+QL · TK+QL · cả ba) × v1/v2 |
| GAP-HUB-HD-04 | Native chưa áp |
