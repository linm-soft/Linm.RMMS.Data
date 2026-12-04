# Harness — Góp ý hệ thống (`gop-y`)

> schemaVersion 2 · updatedAt 2026-11-28T00:00:00Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`main`). Path mục 2–3, 5 tương đối MFE; path `api/…` / `bff/…` tương đối BE.

## 1. Tóm tắt
Màn **Góp ý hệ thống** (tab Tôi) trên web mobile RMMS: người dùng gửi góp ý (màn hình + nội dung + ảnh chụp có ghim) và xem góp ý của mình.
Phiên quản trị (Linm) thấy mọi góp ý, chuyển trạng thái từng bước (xác nhận → tạo ticket, đang làm, hoàn thành + phản hồi, loại bỏ) và trao đổi với Dev qua luồng tin nhắn riêng (chip **Dev hỏi**, cờ `devPending`).

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/toi/gop-y` (`paths.ts` `feedbackSystem`) — `src/pages/WebRmmsShell/paths.ts:16` · `src/index.tsx:1268` | `FeedbackListPage` — `src/pages/WebRmmsFeedback/FeedbackListPage.tsx:27` | `devPendingRows` / `devPendingCount` — `src/pages/WebRmmsFeedback/devList.ts:24` |
| `/toi/gop-y/moi` — `src/index.tsx:1269` | `FeedbackFormPage` — `src/pages/WebRmmsFeedback/FeedbackFormPage.tsx:46` | `LinImageUpload` (common) — `FeedbackFormPage.tsx:150` · `FeedbackMentionImage` — `src/pages/WebRmmsFeedback/FeedbackMentionImage.tsx:19` |
| `/toi/gop-y/:id` — `src/index.tsx:1270` | `FeedbackDetailPage` — `src/pages/WebRmmsFeedback/FeedbackDetailPage.tsx:132` | `DevThreadPanel` — `src/pages/WebRmmsFeedback/DevThreadPanel.tsx:17` |

Lối vào: hàng “Góp ý hệ thống” ở tab Tôi — `src/pages/WebRmmsShell/MeTabPage.tsx:311`.

## 3. Luồng dữ liệu
Base FE: `/integration/feedbacks` trên mobile BFF (`…/mobile-bff/api/v1`) — `src/services/feedback/endpoint.ts:12`. BE route SSOT `api/v1/integration/feedbacks` — `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppFeedbacksController.cs:12`. Web BFF proxy (không logic) `web-bff/api/v1/integration/feedbacks` — `bff/domains/integration/LINM.RMMS.Integration.Bff/Controllers/AppFeedbacksBffController.cs:12`. Proxy mobile-bff cho route này: chưa thấy controller trong repo BE.

1. Mở list / bấm chip → `GET api/v1/integration/feedbacks?page=1&pageSize=50[&status=][&devPending=true]` — `src/services/feedback/endpoint.ts:81`, gọi ở `FeedbackListPage.tsx:42` → card: screenName, badge status, người gửi, ticket, hạn, ghi chú, ngày gửi (`FeedbackListPage.tsx:109`). BE: `AppFeedbacksController.cs:27` → `AppFeedbackService.cs:56`.
2. Admin mở list → thêm 1 `GET …?devPending=true` để đếm badge chip **Dev hỏi** — `FeedbackListPage.tsx:60`. Đếm dùng `totalCount` khi server đã lọc, ngược lại đếm hàng có cờ — `devList.ts:28`. Khi bật chip, list sort tăng dần theo thời điểm xác nhận — `devList.ts:24`.
3. Gửi form → mỗi ảnh `POST api/v1/files/commit` (uploadId → attachmentId) — `endpoint.ts:104`, gọi ở `FeedbackFormPage.tsx:83`.
4. → `POST api/v1/integration/feedbacks` `{screenName, body, mediaIds}` — `endpoint.ts:114`, gọi ở `FeedbackFormPage.tsx:87`. BE `AppFeedbacksController.cs:63`.
5. → ghim ảnh `POST api/v1/incident/image-marks` (kind `Pin`) — `src/services/incident/endpoint.ts:366`, gọi ở `FeedbackFormPage.tsx:92`; lỗi ghim chỉ toast, không chặn — `FeedbackFormPage.tsx:98`. Xong → điều hướng detail — `FeedbackFormPage.tsx:108`.
6. Mở detail → `GET api/v1/integration/feedbacks/{id}` — `endpoint.ts:98`, gọi ở `FeedbackDetailPage.tsx:163`. Ảnh: commit-rồi-đọc, cache `sessionStorage` key `rmms.feedback.fileCache` — `FeedbackDetailPage.tsx:32`, `FeedbackDetailPage.tsx:62`; ghim `GET api/v1/incident/image-marks?photoId=` — `src/services/incident/endpoint.ts:356`, gọi ở `FeedbackDetailPage.tsx:187`.
7. Admin đổi trạng thái → `POST api/v1/integration/feedbacks/{id}/status` `{status, replyBody, replyMediaIds[, ticketName, confirmNote, ticketDueOn]}` — `endpoint.ts:123`; gọi ở `FeedbackDetailPage.tsx:250` (bước kế / loại bỏ), `:275` (hoàn thành + phản hồi), `:298` (xác nhận ticket). BE `AppFeedbacksController.cs:84` → `AppFeedbackService.cs:263`.
8. Admin tab **Trao đổi với Dev** (bố cục chat, ux-design B 2026-12-02) → `GET api/v1/integration/feedbacks/{id}/messages?take=30` (tin mới nhất) · `?before={oldestId}&take=30` (kéo lên đầu) — `endpoint.ts` `messages(id, opts)`, gọi ở `DevThreadPanel.tsx` `loadNewer` / `loadOlder`; không tham số = toàn bộ (tương thích); trả lời/gửi tự do → `POST …/{id}/messages` `{text, replyTo?, decision?, choice?}` — `endpoint.ts:157`, gọi ở `DevThreadPanel.tsx:65`, `:71`. BE `AppFeedbacksController.cs:145`, `:155` → `AppFeedbackMessageService.cs:38`, `:50`.
9. Phía Dev worker (không gọi từ màn này): `POST …/{id}/messages/dev` — `AppFeedbacksController.cs:166`; `GET …/dev-sync?since=` — `AppFeedbacksController.cs:176` → `AppFeedbackMessageService.cs:126`.

State giữa màn: không có store chung; mỗi màn tự tải lại theo `id` từ URL — `FeedbackDetailPage.tsx:135`. Badge số tin Dev đang mở ở tab Dev = `openCount` từ `onLoaded` — `FeedbackDetailPage.tsx:155`.

## 4. Quyền & luật nghiệp vụ
- FE “admin” = `isLinmSoftSession()` (cờ host trong storage, không đang mimic) — `src/services/auth/mimicUser.ts:144`. Dùng ở `FeedbackListPage.tsx:37`, `FeedbackDetailPage.tsx:152`.
- BE “admin” = `AppFeedbackAdmin.IsPlatformAdmin(claim employee_id)` — `api/…/Integration/Services/AppFeedbackAdmin.cs:6`. FE và BE kiểm khác nguồn; BE là nơi chặn thật (403).
- List: non-admin chỉ thấy góp ý có `UserId` = employee_id của mình — `AppFeedbackService.cs:69`.
- Detail: non-admin mở góp ý người khác → 403 — `AppFeedbackService.cs:428`.
- Đổi trạng thái: chỉ admin, ngược lại 403 — `AppFeedbackService.cs:268`.
- Dev thread (`messages`, `messages/dev`, `dev-sync`): chỉ admin, ngược lại 403 — `AppFeedbackMessageService.cs:165`. FE chỉ render tab Dev khi admin — `FeedbackDetailPage.tsx:335`, `:346`.
- `devPending`: query chỉ lọc khi admin (`AppFeedbackListRules.AppliesDevPending`) — `AppFeedbackService.cs:17`, `:81`; cờ `DevPending` trên DTO = có tin `open` — `AppFeedbackService.cs:110`. Chip **Dev hỏi** + chấm đỏ chỉ hiện khi admin — `FeedbackListPage.tsx:90`, `:119`.
- Trạng thái đi đúng 1 bước: `sent|pending → confirmed → doing → done`; `rejected` từ `sent|pending|confirmed|doing` — BE `AppFeedbackStatusRules.cs:9`, `:18`; BE ép 1 bước `AppFeedbackService.cs:289`. FE mirror `lookupStatic.ts:112`, `:119`.
- Nút admin ở detail: Copy luôn có; Loại bỏ khi `canReject`; nút bước kế khi `upcoming` ≠ `done`; `confirmed` mở form ticket — `FeedbackDetailPage.tsx:428`–`:454`. Hoàn thành / “Phản hồi” (done mà chưa có reply) mở form phản hồi — `FeedbackDetailPage.tsx:494`; BE cho reply-only khi đã `done` và chưa có reply — `AppFeedbackService.cs:277`.
- Xác nhận: FE bắt buộc tên ticket (≤128) — `FeedbackDetailPage.tsx:291`, `:462`; BE fallback screenName → body — `AppFeedbackStatusRules.cs:43`; số ticket `TK-yyyyMMdd-####` sinh ở BE — `AppFeedbackStatusRules.cs:24`, FE chỉ hiện `nextTicketId` readOnly — `FeedbackDetailPage.tsx:471`.
- Hoàn thành bắt buộc nội dung phản hồi — FE `FeedbackDetailPage.tsx:263`, BE `AppFeedbackService.cs:312`.
- Form gửi: bắt buộc màn hình + nội dung; chặn khi ảnh đang tải — `FeedbackFormPage.tsx:64`, `:68`, `:72`. Giới hạn: screenName ≤256 (`FeedbackFormPage.tsx:123`, BE `AppFeedbackService.cs:200`), body ≤4000 (`FeedbackFormPage.tsx:136`), ảnh JPEG/PNG/WebP ≤10MB, 0–10 ảnh (`FeedbackFormPage.tsx:156`–`:159`, BE `AppFeedbackService.cs:492`).
- Dev thread: tin Dev kind `question|approval|error` → `open`, `message` → `none` — `AppFeedbackMessageRules.cs:54`. Nút theo kind: approval → approve/revise · error → retry/skip · question → các option + “Khác” — `devThread.ts:21`. `revise` cần ghi chú — `devThread.ts:14`. Admin text rỗng bị BE từ chối (422), nên nút gửi label làm text — `DevThreadPanel.tsx:60`, BE `AppFeedbackMessageService.cs:59`. Trả lời hợp lệ → target `answered` — `AppFeedbackMessageRules.cs:57`.
- Permission code dạng `integration.feedbacks.*`: mới là TODO, chưa gắn `[RequirePermission]` — `AppFeedbacksController.cs:9`, `:24`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../docs/html-to-native-map.md) (link, không copy).

Cây block mỗi màn (tên block theo bảng map):
- **List** `/toi/gop-y`: TopBar → PrimaryButton “Gửi góp ý mới” → hàng Chip (Tất cả, 5 trạng thái, + “Dev hỏi” có badge số khi admin) → danh sách Card/ListRow (tiêu đề + chấm đỏ devPending · Badge trạng thái · meta người gửi/ticket/hạn/ghi chú/ngày).
- **Form** `/toi/gop-y/moi`: TopBar → Input màn hình → TextArea nội dung → khối upload ảnh (0–10) + ảnh chạm-để-ghim → PrimaryButton `isBusy` → Toast thành công/lỗi ghim.
- **Detail** `/toi/gop-y/:id`: TopBar → Segment “Chi tiết góp ý | Trao đổi với Dev” (admin) → Card nội dung + ảnh có ghim → Badge trạng thái → Card ticket + timeline gập/mở → Card phản hồi → (admin) SecondaryButton Copy / Loại bỏ + PrimaryButton bước kế → Sheet xác nhận ticket (tên, số readOnly, ngày, ghi chú) / Sheet phản hồi (text + ảnh).
- **Dev thread** (trong Detail, chat): ChatThread (bubble theo `authorKind`, tin Dev gập 6 dòng, meta bước + nhãn trạng thái, thẻ link `claude.ai`, attachment gập; kéo lên đầu = tin cũ, vuốt ở đáy = tin mới) → PinnedBar tin `open` mới nhất (Duyệt / Xem thiết kế · Chạy lại / Bỏ qua · chip lựa chọn) → ChatComposer (gợi ý «Cần sửa: …» / «Khác: …» + dải ngữ cảnh).

Native-only: chọn ảnh/chụp màn hình (camera / thư viện ảnh, OS permission) cho upload; clipboard cho Copy. Không cần GPS / offline (chưa thấy trong code).

## 6. Bẫy đã biết
Chưa có (`docs/harness/LEARNINGS.md` chưa tồn tại).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×1, 1 dòng) | `f5264ab62e1b4a30c496cfd1efaa12eaa4a0fe6b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×2, 3 dòng) | `a02d57dfad42309f3938dcee38c18e8c7e19a568` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/MeTabPage.tsx` (neo ×1, 3 dòng) | `4d880c85df5c84cbaa4c267bffd9fcfa29d11b54` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/FeedbackListPage.tsx` | `1406734f61c28b4dfdfcd80f99a3745645adf7b2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/FeedbackFormPage.tsx` | `0cd5ea84fcede565be9a2b99af8b7ed6c3f2fa38` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/FeedbackDetailPage.tsx` | `b446cecf6a1a6b4574510d99efa65513a828e3c1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/DevThreadPanel.tsx` | `9ccafc51e10c5359456c42c92a0b317ad02c263c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/FeedbackMentionImage.tsx` | `b9b0d2cb6ce4ad76a8671dcdffe69dbf3bd14a88` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/devList.ts` | `46dc138035778dfc15d1e995f0d5566d00a78b9a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/devThread.ts` | `5097fbfe9570b7029450f9438065e1de6b7ddce5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFeedback/lookupStatic.ts` | `0733157c9d867df25f9f11c4e9ab1b9169e23d2d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/feedback/endpoint.ts` | `76c833ca233537c41100a53610c459dfba0cfa84` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/feedback/types.ts` | `c156613e77f45236159719da68d902aae3e00ed3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/mimicUser.ts` (neo ×1, 12 dòng) | `73702b5f31382e5e7b32f38e6a96e0d94171ccc4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/incident/endpoint.ts` (neo ×1, 6 dòng) | `3d8b3210f5f1eaf882e50d72ede9d281cb7e5e14` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppFeedbacksController.cs` | `b077d65eaade74a7c603dbe1a884fa9c81b36cb5` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Integration/Services/AppFeedbackMessageService.cs` | `a6b1dd15e528970b6407a995d571388d4abe806d` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Integration/Services/AppFeedbackService.cs` | `d0da8a536bbce9cc15850fa20939703f667b5bd2` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Integration/Services/AppFeedbackAdmin.cs` | `44ee9067b62b4d0c22375dda9e0c8d972bf99c66` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Integration/Services/AppFeedbackMessageRules.cs` | `61e67ada207c1fcf15a7a1def53b230357eef535` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Integration/Services/AppFeedbackStatusRules.cs` | `fc8beacdf2ecc9a951effb79dc0814acfac106ad` |
| `Linm.RMMS.WebService` | `main` | `bff/domains/integration/LINM.RMMS.Integration.Bff/Controllers/AppFeedbacksBffController.cs` | `5df7478d99b1a82dc04d316d695284760e68b948` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `936b6b3b6dfd69cb1ded101b86b6130284e02694` · `Linm.RMMS.WebService` @ `88684c306edb862e77fc37cb3470e6a940c19404`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | yes | `docs/context/features/feedback.md` |
| L2 Demo | yes | `Linm.RMMS.Demo/src/demo/features/feedback-demo.html` |
| L3 Specs | yes | `specs/feedback/` (STATUS `done`) · prototype `specs/feedback/ui/prototype/feedback-list-prototype.html` |
| L4 App | yes | MFE `Linm.Web.RMMS.Mobile` · `src/pages/WebRmmsFeedback/*` · `src/services/feedback/*` |
| L5 State | yes | `specs/feedback/STATUS.md` · `sessionStorage` `rmms.feedback.fileCache` |
| L6 API | yes | `AppFeedbacksController` `api/v1/integration/feedbacks` · web BFF `AppFeedbacksBffController` |

GAP-HARNESS-02 (ghi nhận, không sửa): `specs/feedback/STATUS.md` ghi `mfe` = `Linm.Web.RMMS.Integration` (`/integration/feedback`), còn card này là màn web mobile `Linm.Web.RMMS.Mobile` `/toi/gop-y`.
