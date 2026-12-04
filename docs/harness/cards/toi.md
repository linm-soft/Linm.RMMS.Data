# Harness — Tôi (hồ sơ · tài khoản) (`toi`)

> schemaVersion 2 · updatedAt 2026-12-04T16:42:03Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `me` (context `docs/context/features/me.md` · specs `specs/me` = pack native dual `#sc-me`) · hạng mục Hợp đồng: chưa xác định (bỏ `hangMucCode`).
> Phạm vi card: `/toi` + 7 màn con. `/toi/gop-y*` → card riêng [`gop-y`](gop-y.md).

## 1. Tóm tắt
Tab 5 «Tôi» của web mobile RMMS: hero tên + chức vụ + tổ chức/tín hiệu, ô Views (admin thử vai), danh sách hàng điều hướng (Hàng đợi mất sóng · Tín hiệu · Thông báo · Góp ý · Lý trình · Thiết bị · Chữ ký · Mật khẩu · Thông tin · Tổ chức) và Đăng xuất có cảnh báo bản ghi chưa đồng bộ. Mọi nhân viên đã đăng nhập dùng; khách chỉ thấy phần chung + nút Đăng nhập.
Màn con lo tài khoản cá nhân: lý trình, đổi mật khẩu, chữ ký số (mã PIN), thiết bị đăng nhập, cập nhật thông tin, xác nhận tổ chức (shell ép vào khi `needsOrgConfirm`).

## 2. Màn & route
Route khai báo — `src/index.tsx:1229`–`:1236` (lazy `src/index.tsx:413`–`:436`, chunk `toi`).

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/toi` | `MeTabPage` — `src/pages/WebRmmsShell/MeTabPage.tsx:142` | `MeRow` — `:104` · `PhoneFrameConfirm` (Đăng xuất) — `:395` |
| `/toi/ly-trinh` | `MyChainagePage` — `src/pages/WebRmmsMe/MyChainagePage.tsx:39` | nút «Cập nhật lý trình» → `/xac-nhan-tuyen?cap-nhat=1` — `:84` |
| `/toi/doi-mat-khau` | `ChangePasswordPage` — `src/pages/WebRmmsMe/ChangePasswordPage.tsx:31` | `PasswordField` — `:158` · `RuleList` — `:203` |
| `/toi/chu-ky` | `RegisterSignaturePage` — `src/pages/WebRmmsMe/RegisterSignaturePage.tsx:28` | `SignaturePad` (từ `WebRmmsNghiemThu`) — `:205` · `SignatureImagePick` — `:207` · `SignPinPad` — `:244`, `:264` |
| `/toi/thiet-bi` | `MyDevicesPage` — `src/pages/WebRmmsMe/MyDevicesPage.tsx:34` | `PhoneFrameConfirm` — `:122` |
| `/toi/cap-nhat` | `UpdateInfoPage` — `src/pages/WebRmmsMe/UpdateInfoPage.tsx:14` | 3 input — `:72`–`:83` |
| `/toi/to-chuc` | `OrgConfirmViewPage` — `src/pages/WebRmmsOrgConfirm/OrgConfirmViewPage.tsx:25` | `StaffTotal` — `:123` · nút → `/toi/to-chuc/xac-nhan` — `:127` |
| `/toi/to-chuc/xac-nhan` | `OrgConfirmFormPage` — `src/pages/WebRmmsOrgConfirm/OrgConfirmFormPage.tsx:46` | `SearchInput` ×5 (cấp dữ liệu / quản lý / khu / văn phòng / phòng ban) — `:255`, `:273`, `:296`, `:314`, `:337` · `StaffTotal` — `:356` |

Hàng trên `/toi` (thứ tự) — `src/pages/WebRmmsShell/MeTabPage.tsx:281`–`:387`: Cấu hình chức vụ `/cau-hinh-chuc-vu` · Mimic user `/web-rmms-role-gate` · Hàng đợi mất sóng `/luu-tru` (số chờ + chấm đỏ số lỗi) · Tín hiệu (chỉ đọc) · Thông báo `/thong-bao` (số chưa đọc, > 99 → «99+») · Góp ý hệ thống `/toi/gop-y` · Xem lý trình · Thiết bị đăng nhập · Đăng ký chữ ký · Đổi mật khẩu · Cập nhật thông tin · Xem thông tin tổ chức (nhãn `orgInfo` — `src/services/shell/lookupStatic.ts:172`) · Đăng xuất. Dưới cùng: «Phiên bản {build}» — `:389`.

Back / tab bar:
- `appBack`: `/toi` → trang chủ theo vai · `/toi/to-chuc/xac-nhan` → `/toi/to-chuc` · `/toi/:page` → `/toi` — `src/router/appBack.ts:75`–`:81`; các form `/toi/to-chuc/xac-nhan`, `/toi/doi-mat-khau`, `/toi/cap-nhat`, `/toi/chu-ky` không bao giờ là đích back — `src/router/appBack.ts:168`–`:172`.
- `defaultShellBack`: `/xac-nhan-tuyen?cap-nhat=1` → `/toi/ly-trinh`; `/toi/to-chuc/xac-nhan` → `/toi/to-chuc` → `/toi` — `src/pages/WebRmmsShell/shellBack.ts:23`.
- `/toi/ly-trinh` là màn có action bar (ẩn tab bar) — `src/pages/WebRmmsShell/tabBarRules.ts:25`.
- Shell khoá cuộn mọi `/toi/*` (`.bodyMe { overflow: hidden }`) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:425`, `src/pages/WebRmmsShell/styles.module.css:226`.

## 3. Luồng dữ liệu
Base FE: mobile BFF (`…/mobile-bff/api/v1`); BE route SSOT dưới `api/v1/`.

1. Mở `/toi` → không gọi API riêng: hồ sơ vai từ `useRoleGateProfile` — `src/pages/WebRmmsShell/MeTabPage.tsx:155` (fallback `GET api/v1/integration/users/me` — `src/services/auth/roleGate.ts:324`); số hàng đợi `useOfflineCounts` — `:156`; tổ chức = `companyId` trong access token — `:162`; tín hiệu theo `navigator.onLine` + `connection.effectiveType` — `:42`–`:61`, nghe `online`/`offline`/`change` — `:165`.
2. Đăng xuất → `signOutSession()` → `markGuest()` → toast → về trang chủ — `MeTabPage.tsx:204`–`:221`.
3. `/toi/cap-nhat`: mở → `GET api/v1/auth/profile` — `src/services/auth/account.ts:37`; Lưu → `PUT api/v1/auth/profile` — `:60` rồi `PUT api/v1/integration/users/me/profile` (404 bỏ qua) — `:71`, `:80` · BE `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs:102` → làm mới hồ sơ vai (`resetRoleGateProfileCache` + `publishRoleGateProfile`) → `/toi` — `src/pages/WebRmmsMe/UpdateInfoPage.tsx:54`–`:61`.
4. `/toi/doi-mat-khau` → `POST api/v1/auth/change-password` — `src/services/auth/account.ts:50` → `/toi`.
5. `/toi/thiet-bi`: `GET api/v1/auth/sessions` — `src/services/auth/sessions.ts:57`; Đăng xuất thiết bị → `POST api/v1/auth/sessions/{deviceId}/revoke` — `:64`. Thiết bị hiện tại → xoá token, company, view role, mimic, cache hồ sơ → `/trang-chu` — `src/pages/WebRmmsMe/MyDevicesPage.tsx:58`–`:66`; khác → tải lại danh sách — `:88`.
   Controller `auth/*` (profile · change-password · sessions): **chưa thấy trong code** `Linm.RMMS.WebService` (Auth qua gói Platform).
6. `/toi/chu-ky`: `GET api/v1/patrol/sign-book/signature` → `GET …/signature/history` — `src/pages/WebRmmsMe/RegisterSignaturePage.tsx:49`–`:55`, FE `src/services/patrol/signBook.ts:85`, `:91`; Kiểm tra mã → `POST …/signature/verify` — `signBook.ts:97`; Lưu → `PUT …/signature` `{ imageData, pin, currentPin? }` — `RegisterSignaturePage.tsx:113`, `signBook.ts:107` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSignBookController.cs:9`, `:26`, `:40`, `:56`, `:74` (403 khi `UnauthorizedAccessException`, 422 khi `ArgumentException`).
7. `/toi/to-chuc`: `GET api/v1/integration/users/me/org-confirm` → hiện `latest ?? official` — `src/pages/WebRmmsOrgConfirm/OrgConfirmViewPage.tsx:38`, `:53`; `latest.isManager` → `GET …/me/org-confirm/staff?…&countOnly=true` — `:66`, FE `src/services/orgConfirm/endpoint.ts:124`.
8. `/toi/to-chuc/xac-nhan`: song song `GET …/me/org-confirm` + `GET api/v1/integration/org-units` (trang 500, tối đa 20 trang) + `GET api/v1/integration/departments` — `OrgConfirmFormPage.tsx:69`–`:73`, `endpoint.ts:130`, `:154`; tìm quản lý → `GET api/v1/integration/users?search=&pageSize=20` — `endpoint.ts:172`; đủ điều kiện → đếm nhân sự — `OrgConfirmFormPage.tsx:105`; Lưu → `POST …/me/org-confirm` — `:193` → `publishRoleGateProfile({ needsOrgConfirm: false })` → `/toi/to-chuc` — `:195`–`:196`. BE `AppUsersController.cs:129`, `:157`, `:173` · `OrgUnitsController.cs:13` · `DepartmentsController.cs:14`.

State giữa màn: không có store riêng. Hồ sơ vai dùng chung qua `useRoleGateProfile` / `publishRoleGateProfile`; cổng xác nhận tổ chức giữ cờ `seen` / `left` trong bộ nhớ — `src/services/auth/orgConfirmGate.ts:9`–`:10`.

## 4. Quyền & luật nghiệp vụ
- Khách: hero «Khách» + nút Đăng nhập — `src/pages/WebRmmsShell/MeTabPage.tsx:190`, `:240`; chỉ Hàng đợi / Tín hiệu / Thông báo; mọi hàng tài khoản + Đăng xuất chỉ khi `staff` — `:323`–`:387`.
- Badge dưới tên = chức vụ (`jobTitleName || jobTitleCode`), không phải view — `MeTabPage.tsx:194`.
- Ô Views: chỉ khi `canPickRole` và > 1 lựa chọn; chỉ `tuan-duong` / `tuan-kiem` / `quan-ly` — `MeTabPage.tsx:184`, `src/services/auth/viewRoleRules.ts:56`. Không pick được → view khoá theo `roleCaps` (`lockedView`) — `MeTabPage.tsx:74`.
- «Cấu hình chức vụ» khi `isLinmSoftSession()` — `MeTabPage.tsx:281`; «Mimic user» khi `isMimicHost()` — `:289` (`src/services/auth/mimicUser.ts:145`, `:170`).
- Đăng xuất: còn bản ghi chưa đồng bộ (`pending + failed`) → cảnh báo, nút «Đồng bộ trước» → `/luu-tru`, nút xác nhận «Vẫn đăng xuất» — `MeTabPage.tsx:197`, `:403`–`:423`.
- Mật khẩu: ≥ 6 ký tự, ≥ 1 chữ số, nhập lại khớp — `src/pages/WebRmmsMe/ChangePasswordPage.tsx:13`–`:28`, `:47`–`:53`.
- Cập nhật thông tin: họ tên bắt buộc; email có thì phải chứa `@` — `src/pages/WebRmmsMe/UpdateInfoPage.tsx:43`, `:48`.
- Chữ ký: ảnh phải `data:image/png`, ≤ 1.500.000 ký tự; mã ký đủ `pinLength` (mặc định 4, server < 4 → 4); đã có chữ ký → phải «Kiểm tra mã ký» đúng trước khi lưu; khối đăng ký mới chỉ mở khi chưa có chữ ký hoặc bấm «Đăng ký chữ ký mới» — `src/pages/WebRmmsMe/RegisterSignaturePage.tsx:51`, `:92`–`:110`, `:150`, `:180`.
- Xác nhận tổ chức: không phải quản lý → bắt buộc quản lý trực tiếp; luôn bắt buộc khu · văn phòng · phòng ban — `src/pages/WebRmmsOrgConfirm/orgConfirmForm.ts:84`; ô quản lý và checkbox quản lý loại trừ nhau — `:62`, `:67`; đổi khu → xoá văn phòng — `:76`; văn phòng = đơn vị `VP` dưới khu `REG` đã chọn — `:126`; tổ chức (ORG/HQ/ADV) chỉ hiển thị — `:136`; cấp dữ liệu lấy theo chức vụ, chỉ đọc — `src/pages/WebRmmsOrgConfirm/accessLock.ts:2`, `OrgConfirmFormPage.tsx:258`; không chọn chính mình làm quản lý — `src/pages/WebRmmsOrgConfirm/orgConfirmLookups.ts:94`; chỉ đếm nhân sự (không tải danh sách) khi là quản lý và đủ 3 ô — `orgConfirmForm.ts:142`.
- Cổng tổ chức: `needsOrgConfirm` → shell chuyển `/toi/to-chuc/xac-nhan` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:356`–`:358`; rời màn được, ép lại sau khi tải lại trang — `src/services/auth/orgConfirmGate.ts:19`. Bước xác nhận tuyến (`/xac-nhan-tuyen`) chạy trước — `WebRmmsShellLayout.tsx:345`.
- BE: `me/*` dựa claim `employee_id` (thiếu → 404) — `AppUsersController.cs:111`, `:137`; tìm user cần `rmms-integration:users:read` | `rmms-mobile:account:read` — `AppUsersController.cs:299`; org-units cần quyền đọc master | `rmms-mobile:account:read` — `OrgUnitsController.cs:23`; departments `rmms-integration:departments:read` | `rmms-mobile:account:read` — `DepartmentsController.cs:24`. Sign-book chữ ký: không có attribute quyền trên action (403 do service) — `PatrolSignBookController.cs:26`–`:92`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy). Spec native có sẵn: `specs/me/` (pack `#sc-me`, STATUS `done`) — web `/toi` hiện nhiều hàng hơn pack đó.

Cây block:
- `/toi`: Hero (pill tổ chức│tín hiệu → tên lớn → badge chức vụ → CTA Đăng nhập khi khách) → [Card Views lưới 3 ô] → List row (icon + nhãn + meta / chấm đỏ) → text phiên bản → Confirm sheet danger.
- `/toi/ly-trinh`: Card «Lý trình hiện tại» → Card «Lịch sử xác nhận» → ActionBar.
- `/toi/doi-mat-khau`: 3 SecureField (chung nút hiện/ẩn) + rule list xanh/đỏ → ActionBar.
- `/toi/chu-ky`: ảnh chữ ký hiện tại → link «Đăng ký chữ ký mới» → timeline lịch sử → Segment Ký tay | Chọn ảnh → canvas ký / chọn ảnh + cắt khung + bỏ nền → PIN pad (mã cũ, mã mới) → ActionBar.
- `/toi/thiet-bi`: hint → card mỗi thiết bị (tên, «Thiết bị này», giờ đăng nhập / dùng gần nhất, nút danger) → Confirm sheet.
- `/toi/cap-nhat`: 3 TextField → ActionBar.
- `/toi/to-chuc`: card label/value (+ chip trạng thái) → card quản lý trực tiếp | tổng nhân sự → nút Xác nhận / Cập nhật.
- `/toi/to-chuc/xac-nhan`: banner lỗi → checkbox quản lý → note gợi ý → ô tìm (cấp dữ liệu chỉ đọc | quản lý) → khu → văn phòng → tổ chức chỉ đọc → phòng ban → tổng nhân sự → ActionBar.

Native-only: trạng thái mạng (thay `navigator.connection`) · chọn ảnh từ thư viện / camera cho chữ ký · lưu token an toàn và xoá khi đăng xuất thiết bị · bàn phím số cho PIN.

## 6. Bẫy đã biết
- [toi] 2026-12-03 · Shell khóa cuộn mọi màn `/toi/*` (`.bodyMe { overflow: hidden }`) và ẩn thanh cuộn ở `.body` — màn dưới `/toi` phải tự có vùng cuộn (`root rootDock` → `dockScroll` → `actionBar`, mẫu `RegisterSignaturePage`), không thì nội dung dài bị cắt và nút cuối bị khuất (TK-20261202-0002).
- [toi] 2026-12-03 · `src/shared/chainage/routeChainage.ts` import không đuôi file nên `node --test` không nạp được — helper cần test thuần phải không import runtime từ file này (truyền `emptyRouteChainage` làm tham số).
- Dòng chung `[*]`: chưa có.
- `MyDevicesPage` và `OrgConfirmViewPage` chưa theo mẫu `rootDock` (dùng `styles.root` thường) — danh sách dài có thể bị cắt theo bẫy trên — `src/pages/WebRmmsMe/MyDevicesPage.tsx:95`, `src/pages/WebRmmsOrgConfirm/OrgConfirmViewPage.tsx:100`.

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/MeTabPage.tsx` | `5702aaa229c65f6ba68180210e1aef36aa727128` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMe/MyChainagePage.tsx` | `6c344ecc333def85a0f2f83375e1a722cecf6432` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMe/ChangePasswordPage.tsx` | `cdad9e9aa654712a4c41de6376be1584c9dc29c5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMe/MyDevicesPage.tsx` | `cb5f9ec667ff8f60a37d8e5f86450c4ed15372c1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMe/UpdateInfoPage.tsx` | `3ef570a99f4bc14571d15d28587cc094363c2b1c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMe/RegisterSignaturePage.tsx` | `e2ebfaec277dd0f10e33091a73e43dc5be8d272a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMe/lookupStatic.ts` | `7fe04dbb1b1b9a0facdd547c6cdae904c8446ce7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOrgConfirm/OrgConfirmViewPage.tsx` | `7ec75c0fd848602b10456faf603e7438805a28ce` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOrgConfirm/OrgConfirmFormPage.tsx` | `60d9b3fb4d557f0e16ae709903176c5910c15084` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOrgConfirm/orgConfirmForm.ts` | `97add45c34e44dd51d4d6f2a32bd2fe84e3bc519` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOrgConfirm/orgConfirmLookups.ts` | `8d0ffcff67ff8fd749aad4c122a3b82cfe45b72a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOrgConfirm/accessLock.ts` | `e333ba2c9d13cf9f30908113353f1ccf86d47da3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/orgConfirm/endpoint.ts` | `3f4fffb795966f761857fc6510a18e9674ccd676` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/account.ts` | `647c1618e1e1a8addfaeb0a1d518c1c4075e2348` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/sessions.ts` | `3d60ec5f9961532901420958790f1c7d7ba048e9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/orgConfirmGate.ts` | `6f4c122dd66e9327f7bd256c0178ac2b07254b64` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×9, 1 dòng) | `797c9be9957df86743f4a7990aba8138b8e1afa5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/signBook.ts` (neo ×4, 6 dòng) | `35b4c6989fbaf57b1f2fdedc395fe90e43395772` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×2, 6 dòng) | `1dafbfed10ea4e1a9f0f3cdfbed1332f18aa25c1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/styles.module.css` (neo ×1, 3 dòng) | `bb91baa8ba3306cf2f225458d001a0d8585ee5a1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/shellBack.ts` (neo ×1, 16 dòng) | `e05153522273f25702a93228bd2257d1a9b60458` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×2, 8 dòng) | `f1597283239e78ef5357ec508379720a2c39f78f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/tabBarRules.ts` (neo ×1, 1 dòng) | `e76ac81eb7e7891fb8c0cf7552acf08d1ba8ed99` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/viewRoleRules.ts` (neo ×1, 1 dòng) | `51350ae2a0969cf7187796b6c9106228deff4dbb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/mimicUser.ts` (neo ×2, 1 dòng) | `ae9611dd8ae2c5655fce322ca0e74e720d1133f0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/lookupStatic.ts` (neo ×2, 1 dòng) | `c0de565289df88d1d606da77c3ec560851b532b9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/roleGate.ts` (neo ×1, 10 dòng) | `dddaf372aa9150d787e8b0ba6e9f4abe59bd9ab5` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs` (neo ×6, 2 dòng) | `6478ca18b795c17dd4b49edc5c0b919f31424330` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSignBookController.cs` (neo ×5, 1 dòng) | `7b4468f7967c28ee5bf8fc818dc83930573dd3bb` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/OrgUnitsController.cs` (neo ×1, 2 dòng) | `1869b42b1c0fdd851359388cb0f2187739958a36` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/DepartmentsController.cs` (neo ×2, 2 dòng) | `e2ec55139a5e07b22b938199dafc9fc4cd178464` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `58dffb67a448b1455b5e0085affc7dd6f14a7258` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMe` (14 file) · `src/pages/WebRmmsOrgConfirm` (12 file)

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/me.md` |
| L2 Demo | không | — (prototype nằm trong L3 `specs/me/ui/prototype`) |
| L3 Specs | có | `specs/me` (STATUS `done`, pack native dual `#sc-me`) · plan MFE: `Linm.Web.RMMS.Mobile/docs/plan/web-rmms-me-logout/ux-design.md`, `Linm.Web.RMMS.Mobile/docs/plan/web-rmms-org-confirm/ux-design.md` (chưa đọc khi dựng card) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsShell/MeTabPage.tsx` + `src/pages/WebRmmsMe/` + `src/pages/WebRmmsOrgConfirm/` |
| L5 State | có | `specs/me/STATUS.md` · không có store (hồ sơ vai pub/sub + cổng tổ chức trong bộ nhớ) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Integration/Controllers/{AppUsers,OrgUnits,Departments}Controller.cs` · `Domains/Patrol/Controllers/PatrolSignBookController.cs` · `auth/*` ngoài repo |

**Tài liệu:** `docs/context/features/me.md` · `docs/context/features/me-profile.md` · `docs/context/features/me-settings.md` · `specs/me/`
