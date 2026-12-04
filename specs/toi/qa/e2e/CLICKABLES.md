# Clickables — toi (Review Step 5d)

method: inventory + QA PNG (roleOnly=review · **cấm** live `yarn e2e-qa-mobile` / start:std) · action-tree SSOT · store `qa/store/toi/` A3/P6 Aligned  
parent: `/agent-review-mobile` · feature `toi` · packKind=shell · at `2026-11-18T11:40:11.000Z`

| id | label | expectId | result | gap |
|----|-------|----------|--------|-----|
| meRoot | Hub Tôi | meRoot | PASS | A3-CORE · DES-MOB-ME |
| orgSignal | companyId + signal | orgSignal | PASS | RMMS · Tốt |
| views.* | Views tiles | viewsGrid | PASS | local viewRole · **không** enqueue |
| meOffline | Hàng đợi mất sóng | meOffline → luu-tru | SKIP | sibling `luu-tru` **pending_confirm** (analy 0b) |
| meNotify | Thông báo | meNotify → thong-bao | SKIP | sibling `thong-bao` **pending_confirm** |
| meFeedback | Góp ý hệ thống | meFeedback → toi-gop-y | SKIP | sibling `toi-gop-y` **pending_confirm** |
| meChainage | Lý trình của tôi | meChainage → toi-ly-trinh | SKIP | sibling `toi-ly-trinh` **pending_confirm** |
| meDevices | Thiết bị đăng nhập | meDevices → toi-thiet-bi | SKIP | sibling `toi-thiet-bi` **pending_confirm** |
| mePassword | Đổi mật khẩu | mePassword → toi-doi-mat-khau | SKIP | sibling `toi-doi-mat-khau` **pending_confirm** |
| meInfo | Cập nhật thông tin | meInfo → toi-cap-nhat | SKIP | sibling `toi-cap-nhat` **pending_confirm** |
| meLogout | Đăng xuất | meLogout + confirm | PASS | reuse login-logout · **không** enqueue |
| meLoginCta | Đăng nhập (guest) | meLoginCta → login | PASS | reuse login pack · A11 guest |
| tab-me | Tab Tôi | tab-me | PASS | shell-tabs shared_kit · **không** enqueue |

**GAP-MOB-ACT-03:** none open — sibling rows SKIP + already `pending_confirm` (task/toi.md · action-tree) · **cấm** start sibling trước Approve (`GAP-MOB-ACT-06`).  
**GAP-MOB-ACT-07:** no form submit on hub.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.15.2 · status=done
