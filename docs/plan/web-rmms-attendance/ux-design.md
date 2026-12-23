# UX design — Chấm công tự động khi mở ca (2026-12-23)

Màn: RMMS web mobile › Chấm công (`MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAttendance/AttendanceHubPage.tsx`, route `/cham-cong`).
Prototype: https://claude.ai/artifact/7uwKmXCCRywYuzfp2p2V9x (khung B1 · B2 · Spec).

## Mục đích

Nhân viên Tuần đường / Tuần kiểm không phải bấm chấm công riêng: **mở ca = có công**. Màn Chấm công chỉ để xem: hôm nay có công chưa, từ ca nào, và lịch sử.

## Vấn đề

1. Mở ca xong vẫn phải bấm «Chấm vào» riêng.
2. Chưa mở ca thì nút «Chấm vào» vẫn sáng, bấm vào chỉ báo lỗi «Thiếu tuyến — mở ca tuần đường trước».
3. Không có giờ ra: «06:13 – 22:53» là lần chấm đầu và cuối trong ngày; bấm 2 lần liền = «Đủ công».
4. Hero chiếm chỗ cho toạ độ GPS, người dùng không cần đọc.
5. Dòng lịch sử không ghi ca / tuyến.
6. Tài khoản quản lý thấy công người khác gộp vào màn của mình (FE không lọc theo người).

## Cách làm (đã chọn)

| Cách | Đánh đổi | Chốt |
|------|----------|------|
| **A — Server ghi `attendance-logs` khi mở ca**, ghi giờ ra khi kết thúc / tự kết thúc ca | Báo cáo công, màn ngày, chi tiết, giám sát đọc bảng cũ, không đổi. Web + native cùng hưởng. Cần migration 2 cột | **Chọn** |
| B — Tính công thẳng từ ca, không ghi thêm | Một nguồn dữ liệu, nhưng phải sửa mọi nơi đang đọc bảng chấm công + gộp dữ liệu cũ | Bỏ |
| C — App gọi POST chấm công sau khi mở ca | Mất công khi offline, viết lại 3 nền tảng | Bỏ |

## Chốt giao diện

- Phương án **B — danh sách theo ca**. Bỏ: **A — thẻ xanh hiện ca** (một thẻ to chỉ cho một ca, trong khi nhiều ca mở cùng lúc là được phép).
- Bỏ hero xanh, nút «Chấm vào», banner lỗi, modal GPS khỏi hub.
- Nhóm «Hôm nay · {thứ dd/mm/yyyy}»: mỗi ca hôm nay một dòng — «{Tuần đường|Tuần kiểm} · {tuyến}», «Vào hh:mm · Ra hh:mm|—», badge «Đã chấm công» (xanh lá). Chưa có ca → «Chưa chấm công» + gợi ý + nút «Mở ca tuần» (`.btnPrimary`) sang hub mở ca.
- Lịch sử «6 ngày trước» (không gồm hôm nay), sub «{vào} – {ra} · {tuyến}», «Báo cáo ›» là link chữ cạnh tiêu đề.
- **Trạng thái ngày (chốt 2026-12-23, thay luật cũ «Đủ công / 1 lần / Nghỉ»):** chỉ hai trạng thái — có ít nhất một dòng công (ca đang mở hoặc đã kết thúc, hoặc log chấm tay cũ) = «Đã chấm công» (`.badgeGreen`); không có = «Chưa chấm công» (`.badge`). Giờ ra hiện ở dòng phụ («Ra —» khi ca còn mở), không thành trạng thái riêng.
- Hub chỉ hiện công của chính mình.
- `{Variants}`: **web mobile** (một view cho cả vai Tuần đường và Tuần kiểm). Android / iOS native: chưa áp giao diện; phần ghi công phía server vẫn có hiệu lực cho ca mở từ native.

## Control có sẵn (`ux_component`)

| Control | Khác prototype | Chốt |
|---------|----------------|------|
| Nút «Báo cáo» (`.btn.btnGhost` trong hero, chỉ màn này dùng) | Prototype vẽ link chữ «Báo cáo ›» cạnh tiêu đề lịch sử | `layout` |

## Server (Linm.RMMS.WebService)

- `AttendanceLog` thêm `SessionId` (nullable, unique `CompanyCode + SessionId`) → `Schema_AttendanceLogSessionId`.
- `PatrolSessionService.CreateAsync` ghi một dòng công cùng `SaveChanges` với ca (giờ vào = `StartedAt ?? now`, tuyến = `RouteCode ?? Route`). Replay offline trả ca cũ trước khi thêm → không trùng.
- Toạ độ: ca không có GPS → 0,0; điểm tuần đầu có GPS của ca điền vào (`CreateCheckInAsync`).
- **Giờ ra không lưu cột** (đổi khi lập plan): GET đọc ca → `checkOutAt = EndedAt ?? AutoEndedAt ?? CloseSignedAt`, vì ca có 4 đường kết thúc.
- GET `attendance-logs` trả thêm `sessionId`, `checkOutAt`, `patrolType`; nhận `audience=self`.

## Còn để builder

- Tên trường loại ca trên DTO, tên hàm service, tên migration.
- Mở ca thất bại giữa chừng (ca lưu được, ghi công lỗi): cùng transaction hay ghi bù — builder chọn, ưu tiên cùng transaction.
