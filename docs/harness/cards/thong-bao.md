# Harness — Thông báo (`thong-bao`)

> schemaVersion 2 · updatedAt 2026-12-05T01:53:14Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-ops` (context `docs/context/features/web-rmms-ops.md` · specs `specs/web-rmms-ops`) · hangMucCode `09`.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Màn «Thông báo» (`/thong-bao`, alias cũ `/ops`) là hộp thư của web mobile. Người đã đăng nhập thấy 50 thông báo mới nhất: tiêu đề, chấm «Chưa đọc», chip mức ưu tiên / loại, giờ gửi. Bấm dòng chưa đọc để đánh dấu đã đọc; chưa có màn chi tiết. Chuông trên header shell và hàng «Thông báo» ở tab Tôi hiện số chưa đọc, bấm vào thì mở màn này.

## 2. Màn & route
Route `thong-bao` → `WebRmmsOpsLayout` + index `OpsInboxPage` — `src/index.tsx:1243`–`:1245` (lazy chunk `thong-bao` — `src/index.tsx:464`–`:472`). `/ops` → `Navigate` sang `/thong-bao` — `src/index.tsx:1399`. Hằng: `OPS_BASE = '/thong-bao'` — `src/pages/WebRmmsOps/paths.ts:2`; `ops: '/thong-bao'` — `src/pages/WebRmmsShell/paths.ts:17`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/thong-bao` | `OpsInboxPage` — `src/pages/WebRmmsOps/OpsInboxPage.tsx:26` trong `WebRmmsOpsLayout` — `src/pages/WebRmmsOps/WebRmmsOpsLayout.tsx:8`–`:21` (khung 430, tiêu đề shell «Thông báo», `useFormOptions('web-rmms-ops')`) | khối khách `opsGuestGate` — `OpsInboxPage.tsx:116`–`:128` · loading — `:130`–`:134` · lỗi + Làm mới — `:136`–`:148` · empty — `:150`–`:154` · dòng thông báo — `:156`–`:203` |

Lối vào:
- Chuông header shell (`notifyBadge`), có badge số chưa đọc (> 99 → `99+`) — `src/pages/WebRmmsShell/ShellHeader.tsx:92`–`:105`.
- Ở header kiểu `me`, chuông là `ShellNotifyButton` — `ShellHeader.tsx:91`. Root bật `__LINM_ENABLE_NOTIFICATION__` và có parcel runtime → mount parcel `@linm/notification` `NotificationCenterParcel` (`surface: 'mobile'`, `inboxPath: '/thong-bao'`). Ngược lại hoặc mount lỗi → link `/thong-bao` — `src/pages/WebRmmsShell/NotifyBell.tsx:20`–`:22`, `:96`–`:141`, `src/pages/WebRmmsShell/notificationParcelConfig.ts:5`–`:14`.
- Hàng `meNotify` ở tab Tôi — `src/pages/WebRmmsShell/MeTabPage.tsx:316`–`:322`.

Tab Tôi sáng khi đang ở `/thong-bao` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:160`.

## 3. Luồng dữ liệu
1. Shell refresh chrome (có token, phiên được phép) → `GET api/v1/notification/overview`. Kết quả `unreadCount` vào `notifyUnread` (badge chuông + hàng tab Tôi). Lỗi → 0 — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:289`–`:296`, `src/services/shell/chrome.ts:7`, `:193`–`:220`.
2. Mở `/thong-bao`: không có access token → xoá list, không gọi API — `src/pages/WebRmmsOps/OpsInboxPage.tsx:37`–`:43`. Có token → `GET api/v1/notification/inbox?page=1&pageSize=50`; lỗi → thông báo lỗi tại chỗ + toast — `OpsInboxPage.tsx:44`–`:70`, `src/services/notification/endpoint.ts:27`–`:40`. Response không có dạng `{items}` thì coi mảng thô là trang 1 — `endpoint.ts:12`–`:24`.
3. «Làm mới» (action header shell, tắt khi khách / đang tải) hoặc nút Làm mới ở khối lỗi → gọi lại bước 2 — `OpsInboxPage.tsx:102`–`:110`, `:139`–`:146`.
4. Bấm dòng chưa đọc → `POST api/v1/notification/inbox/{id}/mark-read`, cập nhật `isUnread` của dòng đó; lỗi → toast — `OpsInboxPage.tsx:76`–`:100`, `endpoint.ts:42`–`:47`. Badge chuông **không** tự làm mới sau khi đánh dấu.
5. Hiển thị: `title` · chip `priority` · chip `type` · giờ `sentAt ?? createdAt` (`formatIctDisplay`) — `OpsInboxPage.tsx:176`–`:200`.

Endpoint FE tương đối `VITE_MOBILE_API_URL` (`…/mobile-bff/api/v1`) — `endpoint.ts:9`–`:10`.
State giữa màn: không có (state cục bộ của `OpsInboxPage`; `notifyUnread` nằm trong `ShellChromeContext`).

Thông báo nền tảng (parcel) điều hướng qua `phoneNotifyTarget`: `/su-co/{id}` → `/van-de/{id}`, hash `chat` / `comments*` → `/van-de/trao-doi?id=` — `src/pages/WebRmmsShell/notifyTarget.ts:6`–`:24`. Đích `/cv`, `/notifications`, `/messages`, `/platform-task` đi `navigateToUrl` của host — `NotifyBell.tsx:100`–`:116`.

## 4. Quyền & luật nghiệp vụ
- FE: chỉ kiểm có access token. Khách thấy «Đăng nhập để xem thông báo.» và nút «Đăng nhập». Nút này điều hướng `/trang-chu`, không mở trang đăng nhập — `OpsInboxPage.tsx:116`–`:127`, `src/pages/WebRmmsOps/paths.ts:3`. Không kiểm permission code.
- Chế độ chọn vai (`menuMode === 'pick'`, không mimic): `/thong-bao` được miễn chuyển về `/web-rmms-role-gate` — `WebRmmsShellLayout.tsx:368`–`:377`.
- BE: `GET api/v1/notification/inbox` và `GET api/v1/notification/overview` là `[AllowAnonymous]` — `api/src/RMMS.Service.Api/Domains/Notification/Controllers/NotificationInboxController.cs:25`–`:43`, `api/src/RMMS.Service.Api/Domains/Notification/Controllers/NotificationOverviewController.cs:25`–`:32`. `mark-read` không có attribute quyền — `NotificationInboxController.cs:120`–`:129`.
- BE: list và overview **không lọc theo người nhận**: lấy mọi bản ghi `IsActive` của công ty (`NotificationEntity : TenantEntity`). `IsUnread` là cờ trên bản ghi, nên mark-read đổi trạng thái cho mọi người cùng công ty — `api/src/RMMS.Service.Api/Domains/Notification/Services/NotificationInboxService.cs:49`, `:237`–`:246`, `:258`–`:261`, `api/shared/RMMS.Service.Persistence/Entities/NotificationEntity.cs:8`. Comment controller ghi «self-scoped», nhưng code service chưa làm vậy.
- BE overview: `StaffOnline` / `OpenIncidents` / `WoInProgress` đang là số cố định (stub P1) — `NotificationInboxService.cs:263`–`:270`. Màn này chỉ dùng `unreadCount`.
- BE `pageSize` chỉ nhận 50 / 100 / 200 / 500, giá trị khác → 50. Sắp theo `SentAt ?? CreatedAt` giảm dần — `NotificationInboxService.cs:46`–`:47`, `:97`–`:102`. Mark-read id không tồn tại → 404 — `NotificationInboxController.cs:125`–`:128`.
- Dòng đã đọc bị `disabled`. Trong lúc một dòng đang mark-read thì không nhận click khác — `OpsInboxPage.tsx:77`, `:171`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block **OpsInboxPage**:
- Header shell «Thông báo» + action Làm mới → (khách) EmptyState + nút Đăng nhập → (đang tải) Status → (lỗi) Status + Retry → (rỗng) EmptyState «Không có thông báo» → List dòng: tiêu đề + chấm chưa đọc · chip ưu tiên · chip loại · giờ gửi — `OpsInboxPage.tsx:102`–`:203`.

Cây block **chuông shell / tab Tôi**:
- Icon chuông + badge số chưa đọc (`99+`) — `ShellHeader.tsx:92`–`:105` · MeRow «Thông báo» + meta số — `MeTabPage.tsx:316`–`:322`.

Native-only: push notification OS (chưa thấy trong code web) · deep link từ thông báo vào màn sự cố theo `phoneNotifyTarget`. Màn này không dùng GPS, camera hay offline.

## 6. Bẫy đã biết
Chưa có

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOps/OpsInboxPage.tsx` | `e9a01c202e622844d0bf4980f5dc8b4c09ad4e3e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOps/WebRmmsOpsLayout.tsx` | `8e49b4376b779bbce42d4b7748b3359b9bf66848` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOps/lookupStatic.ts` | `a8a57cab7e2e611786a55069289f742e39f81394` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOps/paths.ts` | `a1d715560332fc29dea997073df5c01b18bebccf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/notification/endpoint.ts` | `7fab4fb0dc8c15307a284b6ba2ecfe9c6f6b1c27` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/notification/types.ts` | `02542494c9ab35fbf42c3e99a1274499238fdb74` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/NotifyBell.tsx` | `89e2618eb82dd70bf0caf621b8e1be7b6e6c943d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/notificationParcelConfig.ts` | `59a077100fe1a84520dc378c848791bd0680dd15` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/notifyTarget.ts` | `f55e8dccc546e3ce4705a785cff98b352401f238` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo route `thong-bao` · redirect `ops` · 2 chunk `thong-bao`, span 3) | `ce0495ffba1480a075386f5311edce0547ad3d60` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo `ops: '/thong-bao'`) | `ac2595a29285aba422f889ed50e510fa13e06baa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/ShellHeader.tsx` (neo `ShellNotifyButton key="bell"`, span 16) | `26fe69eccd86d7b164949f0961d46f016bcd400d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/MeTabPage.tsx` (neo `id="meNotify"`, span 6) | `e3534e25e84a5e348f1a3bd8a2e5c9f695efa58c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo `paths.ops` ×2 · `fetchNotificationOverview`, span 8) | `7bf1b5bf64ad68e0809f6ad511c9ca19d6a481d4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/chrome.ts` (neo `OVERVIEW` · `requestNotificationOverview`, span 19) | `48460833a5ced2c3e701eaeb289cce2c920ac509` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Notification/Controllers/NotificationInboxController.cs` | `c660f5747af56000978be686cd4e0e05d1f2014b` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Notification/Controllers/NotificationOverviewController.cs` | `fe5f8cddd811f5e648764218d4886a24975fee0a` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Notification/Services/NotificationInboxService.cs` (neo `GetListAsync` · `MarkReadAsync` · `GetOverviewAsync`, span 79) | `8037b331415d90f0981dd3d37fa4123d6780cab8` |
| `Linm.RMMS.WebService` | `dev` | `api/shared/RMMS.Service.Persistence/Entities/NotificationEntity.cs` (neo `NotificationEntity : TenantEntity`) | `479f9e04756732e547eeb9f160308387b52558e6` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsOps` (6 file).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `c21b08dd88c07fbd3cfc634aba22fa4468b8b262` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-ops.md` (vẫn ghi route `/ops`; code hiện dùng `/thong-bao`, `/ops` chỉ còn redirect) |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-ops` (status `done`) · prototype `specs/web-rmms-ops/ui/prototype/index.html` |
| L4 Real app | ✅ | `Linm.Web.RMMS.Mobile` — `src/pages/WebRmmsOps/` + `src/services/notification/` |
| L5 State | ✅ | `specs/web-rmms-ops/STATUS.md` · state cục bộ `OpsInboxPage` + `notifyUnread` trong `ShellChromeContext` |
| L6 API | ✅ | `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Notification/Controllers/NotificationInboxController.cs` (`api/v1/notification/inbox`) · `NotificationOverviewController.cs` (`api/v1/notification/overview`) |

**Tài liệu:** `docs/context/features/web-rmms-ops.md` · hangMucCode `09` nhưng chưa có thư mục `docs/tinh-nang/09-*/` hay `ky-hop-bo/*/tinh-nang/09-*/`.
