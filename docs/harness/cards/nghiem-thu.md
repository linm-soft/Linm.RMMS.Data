# Harness — Nghiệm thu (`nghiem-thu`)

> schemaVersion 2 · updatedAt 2026-12-05T01:37:03Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-nghiem-thu` (context `docs/context/features/web-rmms-nghiem-thu.md` · specs `specs/web-rmms-nghiem-thu`) · chưa có `hangMucCode` trong `features.json`.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Màn «Nghiệm thu» (`/nghiem-thu`): danh sách phiếu theo **tháng** (tóm tắt tổng / không đạt / chưa ký, nhóm «Cần ký», lọc trạng thái · loại · tuyến, tìm kiếm) và form nhiều bước lập phiếu **2 loại**: **BDTX** (bước Thông tin) và **Công việc** (chọn phiếu giao việc đã hoàn thành) → **Kiểm tra** (chấm từng tiêu chí của mẫu, chọn kết quả) → **Ký số** (PIN + hash). Phiếu đã ký chỉ xem; tiêu chí «Không đạt» sinh **tồn tại** hạn 5 ngày, bổ sung ảnh sau khắc phục và xác nhận đã khắc phục. Người có `acceptance:write` lập / ký; `acceptance:read` chỉ xem.

## 2. Màn & route
Route — `src/index.tsx:1520`–`:1537`, alias `/web-rmms-cam-nghiem-thu` — `src/index.tsx:1479` (lazy chunk `nghiem-thu` — `src/index.tsx:249`–`:280`). Hằng — `src/pages/WebRmmsNghiemThu/paths.ts:6`–`:17` (`BASE_PATH_NGHIEM_THU` — `src/services/patrol/types.ts:1050`), shell `src/pages/WebRmmsShell/paths.ts:38`. Layout `WebRmmsNghiemThuLayout` (tiêu đề, `useFormOptions('web-rmms-nghiem-thu')`, khung 430) — `src/pages/WebRmmsNghiemThu/WebRmmsNghiemThuLayout.tsx:8`–`:21`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/nghiem-thu` | `NghiemThuListPage` — `src/pages/WebRmmsNghiemThu/NghiemThuListPage.tsx:56` | thanh tháng — `:266` · tìm + nút lọc — `:297` · nhóm «Cần ký» — `:352` · thẻ phiếu `renderCard` — `:179` · «Xem thêm» — `:367` · link đối chiếu (Ca tuần đường · Phiếu phát hiện đạt) — `:383` · dock `CreateSplitButton` — `src/pages/WebRmmsNghiemThu/CreateSplitButton.tsx:18` · sheet lọc — `NghiemThuListPage.tsx:409` |
| `/nghiem-thu/moi?kind=bdtx\|cong_viec` | `NghiemThuFormPage` — `src/pages/WebRmmsNghiemThu/NghiemThuFormPage.tsx:128` (bước 1 theo loại — `:58`–`:61`) | `Stepper` — `src/pages/WebRmmsNghiemThu/form/StepFrame.tsx:76` · `StepInfo` (BDTX) · `StepWorkOrder` (Công việc) — `form/StepWorkOrder.tsx:37` · `StepCriteria` · `StepSign` — `form/StepSign.tsx:70` |
| `/nghiem-thu/:id` | `NghiemThuFormPage` (cùng component, `isEdit`) — `NghiemThuFormPage.tsx:130` | phiếu chỉ xem → `SignedView` — `NghiemThuFormPage.tsx:422`–`:450` |
| `/field/nghiem-thu` · `/field/nghiem-thu/new` · `/field/nghiem-thu/:id` · `/web-rmms-cam-nghiem-thu` | `Navigate replace` / `NghiemThuFieldAliasRedirect` / `CamNghiemThuAliasRedirect` — `src/index.tsx:1525`–`:1537`, `src/pages/WebRmmsNghiemThu/aliasRedirects.tsx:6`–`:14` | — |

Lối vào: ô «Nghiệm thu» hub Field (`requireAuth`) — `src/pages/WebRmmsField/FieldHubPage.tsx:305`–`:306`; cửa `doorNghiemThu` (`requireStaff`) — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:149`–`:151`. Shell thắp tab theo `/nghiem-thu` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:81`, `:97`. Back: `/nghiem-thu` → entry, `/nghiem-thu/moi` · `/:id` → `/nghiem-thu` — `src/router/appBack.ts:145`–`:147`. URL công khai vai Cục: `/nghiem-thu…` → `/nghiem-thu/phieu…` — `src/router/cucPublicPaths.ts:33`. (`/cuc/nghiem-thu` là màn khác — `AcceptHubPage`, không thuộc card này.)

## 3. Luồng dữ liệu
**Danh sách:**
1. Mở `/nghiem-thu`, đợi profile; quyền `hidden` → không gọi API — `NghiemThuListPage.tsx:89`–`:97`, `:142`–`:146`. Còn lại → `GET api/v1/patrol/nghiem-thu?month=yyyy-MM&search&kind&status&route&page&pageSize=50` — `NghiemThuListPage.tsx:105`–`:113`, `src/services/patrol/endpoint.ts:759`–`:770`. Tháng mặc định theo giờ VN (UTC+7) — `src/pages/WebRmmsNghiemThu/nghiemThuRules.ts:9`–`:12`. Có `month` → server trả `summary` (total · fail · unsigned) — `NghiemThuListPage.tsx:123`, `:166`–`:171`.
2. Thẻ: mã · chip kết quả (ẩn khi draft) · mẫu · loại · tuyến · Km · ngày · chip trạng thái + «Chưa ký» — `NghiemThuListPage.tsx:179`–`:221`. «Xem thêm» → trang kế, gộp bỏ trùng `id`; request cũ bị bỏ qua (seq) — `:85`–`:88`, `:115`–`:119`, `:376`.
3. «Tạo nghiệm thu · {loại}» → `/nghiem-thu/moi?kind=…`, ghi `rmms.nt.lastKind` vào localStorage — `NghiemThuListPage.tsx:156`–`:164`, `nghiemThuRules.ts:5`, `:27`–`:41`.

**Form:**
4. Mở form → `GET api/v1/patrol/nghiem-thu/init-data` (mẫu + tiêu chí · statuses · resultCodes) song song `loadDefaultPatrolActor()` (người nghiệm thu = tài khoản đăng nhập) — `NghiemThuFormPage.tsx:229`–`:247`. Sửa → thêm `GET api/v1/patrol/nghiem-thu/{id}` — `:250`–`:267`, `endpoint.ts:779`–`:782`.
5. Loại Công việc, phiếu mới: `GET api/v1/patrol/nghiem-thu/work-orders/eligible?search` — `form/StepWorkOrder.tsx:61`–`:84`, `endpoint.ts:834`–`:842`. Chọn phiếu giao việc → gán mẫu, giờ kết thúc = `completedAt`, tuyến dò theo danh mục tuyến (khớp mã / tên, không khớp → chọn tay) — `form/StepWorkOrder.tsx:113`–`:139`, `nghiemThuRules.ts:363`–`:380`.
6. «Lưu nháp» / «Lưu»: lần đầu `POST api/v1/patrol/nghiem-thu`, sau đó `PUT api/v1/patrol/nghiem-thu/{id}`; giữ status hiện tại (draft / in_progress), không bao giờ gửi `signature` — `NghiemThuFormPage.tsx:311`–`:364`, `endpoint.ts:784`–`:795`. Body — `NghiemThuFormPage.tsx:287`–`:309`; chỉ gửi tiêu chí đã chấm, ảnh tiêu chí chỉ khi `fail` — `nghiemThuRules.ts:145`–`:162`.
7. «Ký nghiệm thu» (bước Kiểm tra) → `PUT` với status `in_progress` rồi sang bước Ký — `NghiemThuFormPage.tsx:367`–`:375`.
8. Bước Ký mount → `GET api/v1/patrol/nghiem-thu/{id}/sign/preview` (`payloadHash` · `pinLength` · `hasSignature`) — `form/StepSign.tsx:94`–`:112`. «Lưu ký» → `POST api/v1/patrol/nghiem-thu/{id}/sign` `{ pin, reviewed: true, payloadHash }` — `form/StepSign.tsx:176`–`:195`.
9. Phiếu đã ký (`SignedView`): ảnh sau khắc phục → `POST …/{id}/defects/{defectId}/after-media` (nối tiếp theo từng tồn tại, chỉ id mới) — `form/SignedView.tsx:108`–`:144`; «Xác nhận đã khắc phục» → `POST …/defects/{defectId}/confirm-fix` — `:146`–`:160`; «Xóa ký» → `POST …/{id}/unsign`, phiếu về nháp, writer mở lại form từ bước 1 — `:162`–`:176`, `NghiemThuFormPage.tsx:440`–`:447`.

State giữa màn: form host giữ toàn bộ dữ liệu qua các bước (`NtForm`, không store chung) — `NghiemThuFormPage.tsx:145`–`:147`; rời form khi có thay đổi → `useFormLeaveGuard` — `:179`–`:186`; header back đi lùi bước Ký → Kiểm tra → bước 1 rồi đóng — `:207`–`:212`. BE có `DELETE api/v1/patrol/nghiem-thu/{id}` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/NghiemThuController.cs:144`–`:149` — chưa thấy FE gọi.

## 4. Quyền & luật nghiệp vụ
- Quyền FE: `acceptance:write` → write · `acceptance:read` → view · không có → hidden; `UI_PERMISSION_OFF` → write — `src/pages/WebRmmsNghiemThu/camNghiemThuAccess.ts:9`–`:14` (mã — `src/services/auth/rmmsMobilePerm.ts:19`–`:22`).
- hidden → khối «không có quyền»; view → banner chỉ xem, không có dock Tạo — `NghiemThuListPage.tsx:245`–`:262`, `:407`. `/nghiem-thu/moi` không có write → về danh sách; role chỉ xem mở phiếu → `SignedView` — `NghiemThuFormPage.tsx:215`–`:218`, `:267`.
- Xác nhận khắc phục cần `acceptance:confirm-fix` (UI_PERMISSION_OFF mở) — `camNghiemThuAccess.ts:21`–`:24`; xóa ký cần role `admin` trên token hoặc `acceptance:unsign`, **không** mở theo UI_PERMISSION_OFF — `:30`–`:32`. Thêm ảnh sau khắc phục cần write, tồn tại chưa `fixed` — `form/SignedView.tsx:253`–`:254`.
- BE: `GET` list / `{id}` cần `rmms-field:patrol-sessions:read` \| `rmms-mobile:acceptance:read` — `NghiemThuController.cs:31`, `:82`; `POST` · `PUT` · `work-orders/eligible` · `sign/preview` · `sign` · `after-media` cần `acceptance:write` — `:63`, `:105`, `:125`, `:167`, `:181`, `:233`; `confirm-fix` cần `acceptance:confirm-fix` — `:243`; `init-data` chỉ cần đăng nhập — `:72`–`:73`; `unsign` kiểm admin claim hoặc `acceptance:unsign`, sai → 403 «Chỉ admin được xóa ký» — `:210`–`:214` (mã — `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs:24`–`:27`).
- BE: phiếu đơn vị khác → 403 «Bạn không có quyền truy cập dữ liệu đơn vị cơ sở này.» — `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuService.cs:262`–`:269`.
- Nhóm «Cần ký» = chưa ký **và** status draft / in_progress (cùng định nghĩa `unsigned` của server) — `nghiemThuRules.ts:253`–`:256`. Chỉ xem: đã ký (`signed` / `signedAt` / `signature` cũ) · `done` không chữ ký · `cancelled` — `:235`–`:247`.
- Lưu từ form chỉ giữ draft / in_progress, khác → cảnh báo `nt.readonly.status` — `nghiemThuRules.ts:266`–`:269`, `NghiemThuFormPage.tsx:355`–`:359`.
- Bắt buộc lưu nháp BDTX: mẫu · tuyến · thông tin hiện trường, không đang tải ảnh; «Tiếp» thêm giờ kết thúc ≥ bắt đầu và ≥ 1 ảnh — `nghiemThuRules.ts:187`–`:218`. Công việc: phiếu giao việc · mẫu · tuyến · thông tin hiện trường; «Tiếp» thêm ≥ 1 ảnh chụp tại chỗ — `:339`–`:354`. Tuyến + Km bắt buộc theo `profile.routeRequired` — `form/StepInfo.tsx:117`–`:121`.
- «Ký nghiệm thu» khoá khi đang tải ảnh / còn tiêu chí chưa chấm / chưa chọn kết quả — `nghiemThuRules.ts:272`–`:282`; kết quả gợi ý: có fail → fail, còn lại pass — `:165`–`:167`, `form/StepCriteria.tsx:88`. «Lưu ký» cần tick «Đã rà soát» + PIN đủ `pinLength` + đã xác thực — `nghiemThuRules.ts:285`–`:297`; chưa đăng ký chữ ký → nút sang `/toi/chu-ky` — `form/StepSign.tsx:19`, `:198`–`:226`.
- BE ký: phiếu hủy → «Phiếu đã hủy, không ký được.» — `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuSignService.cs:47`–`:48`; gate rà soát / đã ký / kết quả / đủ tiêu chí — `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuRules.cs:101`–`:112`; hash lệch → «Dữ liệu đã đổi, xem lại trước khi ký» — `NghiemThuSignService.cs:61`–`:63`; claim nguyên tử (chưa ký + `UpdatedAt` không đổi) → status `done` — `:72`–`:87`; mỗi tiêu chí fail sinh 1 tồn tại hạn = ký + 5 ngày — `:90`–`:104`, `NghiemThuRules.cs:56`. FE: hash lệch → bỏ tick, tải lại phiếu + preview; «Phiếu đã ký» → sang màn xem — `form/StepSign.tsx:125`–`:154`, `:190`–`:191`.
- Xóa ký: chặn khi đã có tồn tại được xác nhận (FE ẩn nút, hiện «nt.unsign.blocked» — `form/SignedView.tsx:363`–`:375`; BE 422 — `NghiemThuSignService.cs:121`). Xác nhận khắc phục cần ≥ 1 ảnh sau — `nghiemThuRules.ts:300`–`:309`.
- BE validate (mọi status kể cả draft): trạng thái · mẫu · tuyến · cán bộ · thông tin hiện trường · ngày — `NghiemThuService.cs:591`–`:602`; mẫu thuộc `mau-01…mau-10` — `:613`; tuyến phải có trong danh mục đang hiệu lực — `:619`; `mediaIds` ≤ 10, là guid FileService — `:675`–`:689`; verdict `pass/fail/n_a`, ghi chú tiêu chí ≤ 500 — `:932`–`:940`; `resultCode` `pass/fail/deduct` — `:917`. Loại / phiếu giao việc không đổi được sau khi tạo — `:372`–`:374`.
- BE Công việc: phiếu giao việc phải hoàn thành, chưa có phiếu nghiệm thu («Phiếu giao việc đã có phiếu nghiệm thu.») — `NghiemThuService.cs:805`–`:824`; ảnh nghiệm thu không trùng ảnh phiếu giao việc, ≥ 1 ảnh khi không phải draft — `NghiemThuRules.cs:75`–`:90`; ký Công việc chỉ qua Ký số, chữ ký tay bị từ chối — `NghiemThuRules.cs:125`–`:129`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `NghiemThuListPage`:
- Banner quyền (hidden / chỉ xem) → MonthBar ‹ Tháng MM/yyyy › + tóm tắt → SearchRow + nút lọc → Section «Cần ký · n» → Card phiếu → Section còn lại → «Xem thêm» → link đối chiếu → Dock split «Tạo nghiệm thu · {loại}» + BottomSheet chọn loại · BottomSheet lọc (trạng thái · loại · tuyến).

Cây block `NghiemThuFormPage`:
- Bước 1 BDTX (`StepInfo`): Stepper → chip trạng thái → chọn mẫu → `RouteChainageField` (tuyến + Km) → giờ bắt đầu / kết thúc → `RouteCaptureControl` ảnh (`purpose="patrol-nghiem-thu"`, tối đa `PATROL_MEDIA_MAX` — `form/StepInfo.tsx:187`–`:190`) → textarea thông tin hiện trường * (`:218`–`:234`) → Dock Lưu nháp · Tiếp + dòng lý do khoá.
- Bước 1 Công việc (`StepWorkOrder`): Stepper → search + list phiếu giao việc → mẫu tự map → tuyến (tự khớp / chọn tay) → ảnh chụp tại chỗ → Dock Lưu nháp · Tiếp: Kiểm tra.
- Bước 2 Kiểm tra (`StepCriteria`): card thông tin (bấm để sửa — `form/StepCriteria.tsx:135`) → list tiêu chí Đạt / Không đạt / N/A + ghi chú + ảnh khi Không đạt (`:173`–`:176`) → kết quả + ghi chú → Dock Lưu · Ký nghiệm thu.
- Bước 3 Ký (`StepSign`): alert hash lệch → `SignSummary` → `DigitalSignBlock` (tick rà soát · PIN · chữ ký đã đăng ký) → Dock Huỷ · Lưu ký \| Đăng ký chữ ký.
- `SignedView`: banner hủy / phiếu cũ / chỉ xem → chip trạng thái + kết quả → `SignSummary` → list tồn tại (chip mở / quá hạn / đã khắc phục · hạn · ảnh trước \| ảnh sau + chụp thêm · Xác nhận đã khắc phục) → Dock Xóa ký (admin) + xác nhận.

Native-only: camera chụp ảnh hiện trường / ảnh tồn tại / ảnh sau khắc phục + upload FileService · GPS / lý trình cho tuyến + Km · nhập PIN ký số (secure input) · lưu loại phiếu gần nhất (thay localStorage).

## 6. Bẫy đã biết
Chưa có

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/WebRmmsNghiemThuLayout.tsx` | `61a6aad4846271232d5e8cadd738bc5640330721` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/NghiemThuListPage.tsx` | `75fb6f5c37c2faec37d217023893246b9bc9d934` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/NghiemThuFormPage.tsx` | `df13aa4c0c6830f5d30341054931fd61d467b597` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/nghiemThuRules.ts` | `211bd4ced925adf984fcf06d0037154856585afd` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/camNghiemThuAccess.ts` | `c16b4d1d97d92a080685b80fb8196141e5c95342` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/CreateSplitButton.tsx` | `5e43cce762525db73edf20f3fba3a54cfa779bdf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/paths.ts` | `68ab6bd3b470b8bda7576500fe24d5902a88ad91` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/aliasRedirects.tsx` | `671b8ba3e691e6ba24df27ebeecd0106436aed79` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/form/StepFrame.tsx` | `3e809d550c00c768525bf5cb1756f6b0880e8851` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/form/StepInfo.tsx` | `7c74053e41a5ccf39f5df33f10e01605db8a85c3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/form/StepWorkOrder.tsx` | `d58236bb0723cf931104cc76cd71a287b2ca2b4a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/form/StepCriteria.tsx` | `0a693e3a1362d71d4c10483ae94190b184bce7cf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/form/StepSign.tsx` | `be5755db76e3718e8aff7a607a08ca70776a69fc` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsNghiemThu/form/SignedView.tsx` | `f6c572d1c8bec868f57a729d71624365cfa7e9b8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo route `nghiem-thu` · `field/nghiem-thu*` · `web-rmms-cam-nghiem-thu`, span 4) | `87ace10310623c51306d4399ddf4a4ac9d91dbe5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo `NGHIEM_THU_BASE` · `patrolNghiemThuEndpoint`, span 87) | `cef05a197d8b6d68cdd9fb8418abc79aedd48e6f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/types.ts` (neo `BASE_PATH_NGHIEM_THU`) | `e589c1ec699dfc54c2493c4ee5f3131f3bec941e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/rmmsMobilePerm.ts` (neo `acceptanceWrite`, span 4) | `05db835e5541919e96895e782b3fa9140cf2574e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo `nghiemThu`) | `46e5b681f968f23e591a8b4d9d4238199aad8b6b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo `/nghiem-thu` · `paths.nghiemThu`) | `d922fef041b3bfbfbe2fa7e2073ab975c8b94ddf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsField/FieldHubPage.tsx` (neo `tileNghiemThu`) | `213ed06809cc022ea0692ef2596345d802dbb303` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsField/paths.ts` (neo `nghiemThu`) | `46e5b681f968f23e591a8b4d9d4238199aad8b6b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/FieldDoorsPage.tsx` (neo `doorNghiemThu`) | `7c50982fe87b33d058a402e41b21d10140fabae0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo `/nghiem-thu`, span 3) | `4612389280bf158f54bc8226bbb0be760a27d5b0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/cucPublicPaths.ts` (neo `/nghiem-thu`) | `70cf78bca94d3a047b368680f9da536bb0baf7c9` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/NghiemThuController.cs` | `0e1c48d3329f79dea57d7630dc5e00353b971615` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuService.cs` | `8ec00d60299f8251a588e7db2079eb998b7af588` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuSignService.cs` | `2ca8d3fd458003b5d866e9e9607946f49de28f65` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuRules.cs` | `adc77f737a2d58577a193099215f813913e9d58c` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs` (neo `AcceptanceWrite`, span 4) | `86cdca3e59977c32a67a36db053616a2fb5b8ed8` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsNghiemThu` (20 file, gồm `form/`).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `c21b08dd88c07fbd3cfc634aba22fa4468b8b262` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-nghiem-thu.md` |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-nghiem-thu` (status `done`) · prototype `specs/web-rmms-nghiem-thu/ui/prototype/index.html` |
| L4 Real app | ✅ | `Linm.Web.RMMS.Mobile` — `src/pages/WebRmmsNghiemThu/` |
| L5 State | ✅ | `specs/web-rmms-nghiem-thu/STATUS.md` · state trong form host + localStorage `rmms.nt.lastKind` |
| L6 API | ✅ | `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Patrol/Controllers/NghiemThuController.cs` (`api/v1/patrol/nghiem-thu`) |

**Tài liệu:** `docs/context/features/web-rmms-nghiem-thu.md` · chưa có `hangMucCode` → chưa tra thư mục `docs/tinh-nang/{mã}-*/`.
