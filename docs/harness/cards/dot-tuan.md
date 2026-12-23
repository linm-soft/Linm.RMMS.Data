# Harness — Đợt D: Kết ca · Sổ kiến nghị (`dot-tuan`)

> schemaVersion 2 · updatedAt 2026-12-05T01:06:24Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-mobile-d` (context `docs/context/features/web-rmms-mobile-d.md` · specs `specs/web-rmms-mobile-d`) · chưa có `hangMucCode` trong `features.json`.
> Phạm vi card: mọi route dưới layout `WebRmmsMobileDLayout` — hub `/dot-tuan` + Sổ kiến nghị `/kien-nghi{,/moi,/:petitionId}` — và màn `CloseSessionPage` (TD-06) nằm trong thư mục `WebRmmsMobileD` nhưng được gắn ở `/tuan-duong/:id/ket-ca` · `/tuan-kiem/:id/ket-ca` (card `tuan-duong` / `tuan-kiem` cũng dẫn chứng màn này).

> 🆕 **2026-12-22 — Đoạn tuyến đặt tên** (`docs/plan/doan-tuyen-dat-ten/`): màn `ket-ca` (`CloseSessionPage`) và `StaffSessionsPanel` hiện «{tên đoạn} — {tuyến}» từ `session.segmentName` (tên chụp lúc mở ca — đổi tên danh mục sau không đổi ca cũ).

## 1. Tóm tắt
Hub đợt D cho nhân viên tuần đường: tìm ca tuần đường **đang mở của chính mình**, mở màn Kết ca / Bàn giao / Tạm dừng, và vào **Sổ kiến nghị** — danh sách (lọc trạng thái, tuyến), tạo kiến nghị (đơn vị gửi, tuyến + km, loại, nội dung, định vị hoặc «Không có mặt tại hiện trường»), xem chi tiết chỉ đọc. Tiêu đề shell «Kết ca». Chưa thấy route nào gắn cửa vào hub trong app (xem mục 6).

## 2. Màn & route
Route khai báo trong `WebRmmsShellLayout` (`src/index.tsx:968`) → layout `WebRmmsMobileDLayout` — `src/index.tsx:1467`–`:1471`; lazy chunk `dot-tuan` — `src/index.tsx:133`–`:157`. Layout = khung phone 430, `useShellPageTitle('Kết ca')` — `src/pages/WebRmmsMobileD/WebRmmsMobileDLayout.tsx:6`–`:12`. Hằng path — `src/pages/WebRmmsMobileD/paths.ts:1`–`:15`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/dot-tuan` | `WaveDHubPage` — `src/pages/WebRmmsMobileD/WaveDHubPage.tsx:17` | rỗng «Chưa có ca đang tuần» — `:52`–`:57` · thẻ ca (mã · chip · tuyến · lý trình) + nút «Kết ca / bàn giao / tạm dừng» — `:58`–`:82` · nút «Sổ kiến nghị» — `:83`–`:89` · nút «Tuần kiểm (phiếu / giao BDTX)» → `/tuan-kiem` — `:90`–`:96` |
| `/kien-nghi` | `PetitionListPage` — `src/pages/WebRmmsMobileD/PetitionListPage.tsx:22` | action header «+» — `:86`–`:93` · select Trạng thái — `:98`–`:113` · ô Tuyến — `:114`–`:123` · thẻ kiến nghị — `:54`–`:84` · rỗng — `:126`–`:131` · dock «Tạo kiến nghị» — `:135`–`:143` |
| `/kien-nghi/moi` | `PetitionFormPage` — `src/pages/WebRmmsMobileD/PetitionFormPage.tsx:40` | banner lỗi — `:211` · Đơn vị gửi — `:237` · `RouteChainageField` (mode point) — `:252` · Loại — `:275` · Nội dung — `:293` · «Không có mặt tại hiện trường» — `:309` · Định vị + nút ghim GPS — `:320`–`:346` · dock Huỷ / Lưu — `:348` · `LeaveConfirmModal` — `:365` |
| `/kien-nghi/:petitionId` | `PetitionDetailPage` — `src/pages/WebRmmsMobileD/PetitionDetailPage.tsx:20` | thẻ chỉ đọc (mã · trạng thái · loại · km/tuyến · đơn vị gửi · nội dung · định vị) — `:50`–`:78` |
| `/tuan-duong/:sessionId/ket-ca` · `/tuan-kiem/:sessionId/ket-ca` | `CloseSessionPage` — `src/pages/WebRmmsMobileD/CloseSessionPage.tsx:43` (route `src/index.tsx:1435`, `:1445`) | bottom sheet — `:243` · thẻ ca — `:285` · radio Việc cần làm — `:295`–`:313` · Bàn giao (Người nhận SearchInput · nội dung · dòng nhật ký còn mở) — `:315`–`:385` · Tạm dừng (lý do · ghi chú) — `:387`–`:424` · dock Huỷ / Lưu — `:428` |

Lối vào: cửa «Kết ca» (`doorWaveD`) → `paths.waveD` sau `requireStaff` — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:53`–`:59`, `:131`–`:145`, hằng `src/pages/WebRmmsShell/paths.ts:26` — **nhưng chưa thấy route nào render `FieldDoorsPage`**. `/kien-nghi/moi` mở từ chi tiết phiếu phát hiện phạm vi `vuot-bdtx` («Mở sổ kiến nghị») — `src/pages/WebRmmsMobileC/FindingDetailPage.tsx:445`. Trang dev «Wave D mobile» — `src/dev/devRoutes.ts:1131`–`:1141`.
Tab dưới: `/dot-tuan` · `/kien-nghi` thắp tab Tuần đường (FIELD_ROOTS) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:91`–`:103`. Ẩn tab ở `/kien-nghi` (dock) — `src/pages/WebRmmsShell/tabBarRules.ts:29` và ở form `/kien-nghi/moi` — `src/router/appBack.ts:193`.
Back (`appBack`): `/kien-nghi` → trang trước / trang chủ vai · `/kien-nghi/moi` và `/kien-nghi/:petitionId` → `/kien-nghi` — `src/router/appBack.ts:136`–`:138`. `/dot-tuan` không có dòng trong bảng → trang trước, không có thì trang chủ — `src/router/appBack.ts:286`–`:287`.

## 3. Luồng dữ liệu
Base FE: `…/mobile-bff/api/v1` (`VITE_MOBILE_API_URL`) + `/patrol/sessions` · `/patrol/petitions` — `src/services/patrol/endpoint.ts:66`–`:70`. BE `[Route("api/v1/patrol/petitions")]` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolPetitionsController.cs:14`; `[Route("api/v1/patrol/sessions")]` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:16`.

1. Mở `/dot-tuan` → `GET api/v1/patrol/sessions?status={PATROL_STATUS_ACTIVE}&audience=self&page=1&pageSize=50` — `WaveDHubPage.tsx:28`–`:33`, FE `endpoint.ts:244`–`:259` · BE `PatrolSessionsController.cs:30`–`:33`. Lấy ca đầu tiên `patrolType === PATROL_TYPE_ROAD` — `WaveDHubPage.tsx:34`. Thẻ hiện `code` · chip («Tạm dừng» khi `isPaused`, còn lại `status` thô) · `route` · lý trình tách từ `note` (`sessionChainageText`) — `:59`–`:72`. Lỗi → chữ lỗi — `:35`–`:37`.
2. Bấm «Kết ca / bàn giao / tạm dừng» → `/tuan-duong/{id}/ket-ca` — `WaveDHubPage.tsx:77`, `paths.ts:10`. Màn ket-ca gọi song song `GET api/v1/patrol/sessions/{id}` + `GET api/v1/patrol/sessions/{id}/journal-lines?open=true&pageSize=100` — `CloseSessionPage.tsx:102`–`:105`, FE `endpoint.ts:274`–`:277`, `:392`–`:404` · BE `PatrolSessionsController.cs:85`–`:90`, `:198`–`:202`. Mọi dòng còn mở được chọn sẵn — `CloseSessionPage.tsx:108`.
3. Bàn giao — Người nhận qua `SearchInput` `USER_LOOKUP_CONFIG` → `GET api/v1/integration/users?search&page=1&pageSize=50` — `CloseSessionPage.tsx:324`–`:340`, `src/services/patrol/lookups.ts:208`–`:222`, `:299`–`:311` · BE `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs:299`–`:300`.
4. Lưu → `PUT api/v1/patrol/sessions/{id}` gửi lại toàn bộ field ca (`userName` · `route` · `routeCode` · `assigneeCode` · `patrolType` · `plannedDate` · `startedAt` · `checkInCount` · `coveragePercent` · `offlineQueued` · `note` · `mediaIds`) + phần theo loại — `CloseSessionPage.tsx:182`–`:227`, FE `endpoint.ts:292`–`:295` · BE `PatrolSessionsController.cs:129`–`:135`. Xong → toast tên hành động + `replace` về `/tuan-kiem` (path TK) hoặc `/tuan-duong` — `CloseSessionPage.tsx:229`–`:234`.
5. Bấm «Sổ kiến nghị» → `/kien-nghi` — `WaveDHubPage.tsx:86` → `GET api/v1/patrol/petitions?status&route&page=1&pageSize=50`, gọi lại mỗi khi đổi select / gõ ô tuyến — `PetitionListPage.tsx:31`–`:52`, FE `endpoint.ts:546`–`:556` · BE `PatrolPetitionsController.cs:24`–`:38`, `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolPetitionService.cs:48`–`:102`. Thẻ: `code` · nhãn trạng thái · nhãn loại · `route` · km (`chainageSpanText(kmText)`) · nội dung cắt 120 ký tự — `PetitionListPage.tsx:56`–`:81`.
6. Bấm thẻ → `/kien-nghi/{id}` → `GET api/v1/patrol/petitions/{id}` — `PetitionDetailPage.tsx:32`, FE `endpoint.ts:558`–`:561` · BE `PatrolPetitionsController.cs:40`–`:52`, `PatrolPetitionService.cs:104`–`:112`. Định vị hiện «Không có mặt tại hiện trường» / «Định vị · ±N m» / «Không có tọa độ» — `PetitionDetailPage.tsx:70`–`:76`.
7. `/kien-nghi/moi`: tự đọc GPS ngay khi mở (`readFormLocation`) — `PetitionFormPage.tsx:85`–`:110`; Đơn vị gửi điền sẵn `userName` từ `loadProfileLite` — `:112`–`:117`; tuyến + km từ `RouteChainageField` → `route = routeCode`, `kmText = chainageStampText(...)` — `:265`–`:271`.
8. Lưu → `POST api/v1/patrol/petitions` body `{ senderUnit, route, kmText, content, kind, noFace, status: 'moi', lat?, lng?, accuracyM? }` (tọa độ chỉ khi có mặt + GPS ok) — `PetitionFormPage.tsx:186`–`:197`, FE `endpoint.ts:563`–`:566` · BE `PatrolPetitionsController.cs:54`–`:71`, `PatrolPetitionService.cs:114`–`:162`. Xong → toast «Đã tạo kiến nghị» + `replace` về `/kien-nghi` — `PetitionFormPage.tsx:198`–`:200`; lỗi → `alert.error` — `:201`–`:202`.

State giữa màn: không có store; id qua `:sessionId` / `:petitionId`; `?action=tam-dung` chọn sẵn Tạm dừng — `CloseSessionPage.tsx:124`–`:128`. Bộ lọc list chỉ trong màn (`useState`) — `PetitionListPage.tsx:28`–`:29`.

## 4. Quyền & luật nghiệp vụ
- FE: chưa thấy trong code kiểm tra quyền / cổng khách ở `/dot-tuan`, `/kien-nghi*`, `ket-ca` — trang gọi API thẳng. `MobilePerm.petitionWrite` (`rmms-mobile:petition:write`) khai báo nhưng không nơi nào dùng — `src/services/auth/rmmsMobilePerm.ts:17`. Cửa `doorWaveD` chặn khách bằng `requireStaff` (mở hộp đăng nhập) — `FieldDoorsPage.tsx:53`–`:59`.
- BE kiến nghị: list / chi tiết `rmms-field:patrol-sessions:read` | `rmms-mobile:petition:read` (Any) — `PatrolPetitionsController.cs:24`, `:40`; tạo `rmms-field:patrol-sessions:write` | `rmms-mobile:petition:write` (Any) — `:54`.
- BE phạm vi kiến nghị (`IPatrolDataScope`): `RestrictsRoutes` → chỉ kiến nghị có `Route` được phép (lọc trong bộ nhớ sau khi tải hết) · chi tiết ngoài phạm vi → `null` → 404 «Kiến nghị {id} không tồn tại» — `PatrolPetitionService.cs:60`, `:77`–`:83`, `:109`–`:110`, `PatrolPetitionsController.cs:49`–`:50`.
- BE ca: `GET sessions` / `{id}` cần `rmms-field:patrol-sessions:read` | `rmms-mobile:patrol:read` | `rmms-mobile:supervise:read` — `PatrolSessionsController.cs:30`, `:85`; `PUT {id}` cần `rmms-field:patrol-sessions:write` | `rmms-mobile:patrol:open` | `rmms-mobile:patrol:check-in` — `:129`; `journal-lines` cần `rmms-field:patrol-sessions:read` | `rmms-mobile:journal:read` — `:198`. Tìm người nhận cần `rmms-integration:users:read` | `rmms-mobile:account:read` — `AppUsersController.cs:299`.
- Hub: chỉ ca `audience=self`, đang mở, loại tuần đường; không có → «Chưa có ca đang tuần — Mở ca tuần đường trước khi kết ca / bàn giao», không có nút kết ca — `WaveDHubPage.tsx:28`–`:34`, `:52`–`:57`.
- Ket-ca: Kết ca → `status = PATROL_STATUS_DONE`, xoá pause / handover — `CloseSessionPage.tsx:197`–`:206`; Bàn giao → `status = ACTIVE` + `receiverName` + `handoverNote` + `handoverOpenLineIds` — `:207`–`:216`; Tạm dừng → `ACTIVE` + `isPaused = true` + `pauseReason` (+ ghi chú vào `handoverNote`) — `:217`–`:226`.
- Ket-ca bắt buộc: Bàn giao cần Người nhận + Nội dung bàn giao; Tạm dừng cần Lý do — `CloseSessionPage.tsx:130`–`:145`. Lý do tạm dừng: bộ TK khi path chứa `/tuan-kiem/`, còn lại bộ TĐ — `:48`–`:49`, `src/services/patrol/lookupStatic.ts:145`–`:164`. Nút Lưu tắt khi đang tải / lưu — `CloseSessionPage.tsx:439`.
- Tạo kiến nghị (FE) bắt buộc: Đơn vị gửi · Tuyến · Km · Loại · Nội dung · (GPS ok **hoặc** tích «Không có mặt tại hiện trường») → banner liệt kê lỗi + cuộn tới ô đầu tiên — `PetitionFormPage.tsx:119`–`:183`. Ô tuyến bắt buộc theo `profile.routeRequired` — `:255`. Loại mặc định `hu-hong` — `:60`; danh sách Hư hỏng · Hành lang · ATGT · Tuần đường · Khác — `lookupStatic.ts:171`–`:177`.
- BE validate tạo: `SenderUnit` · `Route` · `KmText` · `Content` bắt buộc; `Kind` ∈ {hu-hong, hanh-lang, atgt, tuan-duong, khac}; `NoFace = false` thì bắt buộc `Lat` / `Lng` → `ArgumentException` → 422 — `PatrolPetitionService.cs:32`–`:35`, `:118`–`:134`, `PatrolPetitionsController.cs:67`–`:70`. `NoFace` → bỏ tọa độ; `Status` trống → `moi` — `PatrolPetitionService.cs:148`–`:152`. Mã `KN-yyyyMMdd-NNN` theo công ty (ngày UTC) — `:164`–`:180`.
- BE list: `pageSize` chỉ 20/50/100/200 (khác → 50); `status` · `route` · `kind` so khớp bằng nhau; `search` tìm theo từ trên mã / tuyến / km / nội dung / đơn vị gửi; sắp `CreatedAt` giảm dần — `PatrolPetitionService.cs:30`, `:57`–`:73`, `:88`.
- Trạng thái kiến nghị: FE chỉ có nhãn `moi` «Mới» — `lookupStatic.ts:179`–`:181`.
- Rời form (kiến nghị / ket-ca) khi đã sửa → `LeaveConfirmModal`; nút back shell đi qua cùng guard — `PetitionFormPage.tsx:68`–`:83`, `CloseSessionPage.tsx:74`–`:93`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

- `WaveDHubPage`: Loading / ErrorText → EmptyState «Chưa có ca đang tuần» → SessionCard (mã · chip trạng thái · tuyến · lý trình) + PrimaryButton «Kết ca / bàn giao / tạm dừng» → GhostButton «Sổ kiến nghị» → GhostButton «Tuần kiểm (phiếu / giao BDTX)».
- `PetitionListPage`: Header action «+» → Select Trạng thái → TextInput Lọc tuyến → List card (mã · chip trạng thái · loại · tuyến · km · nội dung rút gọn) / Loading / EmptyState → BottomDock «Tạo kiến nghị».
- `PetitionFormPage`: ValidationBanner (đóng được) → TextInput Đơn vị gửi → RouteChainageField (tuyến + 1 điểm km, định vị gợi ý từ GPS) → Select Loại → TextArea Nội dung → Checkbox «Không có mặt tại hiện trường» → khối Định vị (trạng thái · lỗi quyền `GeoPermissionError` · nút ghim GPS) → BottomDock Huỷ / Lưu → LeaveConfirm dialog.
- `PetitionDetailPage`: Card chỉ đọc (mã · chip · loại · km / tuyến · đơn vị gửi · nội dung · định vị).
- `CloseSessionPage`: BottomSheet → ValidationBanner → SessionCard → RadioGroup Kết ca / Bàn giao / Tạm dừng → (Bàn giao) SearchInput Người nhận + TextArea + CheckboxList dòng nhật ký còn mở → (Tạm dừng) Select Lý do + TextArea Ghi chú → BottomDock Huỷ / Lưu → LeaveConfirm.

Native-only: GPS + quyền vị trí của OS (tự xin khi mở form, nút đọc lại, thông báo khi bị từ chối) — `PetitionFormPage.tsx:85`–`:110`, `:320`–`:346`, `src/shared/device/webDevicePermission.ts` (import `PetitionFormPage.tsx:25`–`:29`) · phím back phần cứng phải đi qua leave guard (`useShellBack`) — `PetitionFormPage.tsx:83`, `CloseSessionPage.tsx:93`.

## 6. Bẫy đã biết
- Chưa có dòng `[dot-tuan]` / `[*]` trong `docs/harness/LEARNINGS.md`.
- Thấy khi dựng card: cửa vào hub duy nhất là `doorWaveD` trong `FieldDoorsPage`, nhưng chưa thấy route nào render `FieldDoorsPage` (chỉ export ở `src/pages/WebRmmsShell/index.ts:3`) — `/dot-tuan` hiện chỉ vào được bằng URL trực tiếp / trang dev (`FieldDoorsPage.tsx:131`–`:135`, `devRoutes.ts:1137`).
- Thấy khi dựng card: hub chỉ nhận ca **tuần đường** (`PATROL_TYPE_ROAD`) — đang có đợt tuần kiểm thì vẫn báo «Chưa có ca đang tuần»; nút «Tuần kiểm» chỉ chuyển sang `/tuan-kiem` (`WaveDHubPage.tsx:34`, `:93`).
- Thấy khi dựng card: chip trạng thái ở hub và ket-ca hiện giá trị **thô** `session.status` (không qua nhãn); danh sách dòng nhật ký còn mở cũng hiện `kind · status` thô (`WaveDHubPage.tsx:64`, `CloseSessionPage.tsx:289`, `:376`).
- Thấy khi dựng card: ô «Lọc tuyến» là chữ tự do, gọi lại API mỗi phím (không debounce), còn BE lọc `Route == route` khớp **chính xác**; form lưu `route = routeCode` — phải gõ đúng mã tuyến mới ra kết quả (`PetitionListPage.tsx:48`, `:116`–`:122`, `PatrolPetitionService.cs:64`–`:65`, `PetitionFormPage.tsx:267`).
- Thấy khi dựng card: list chỉ tải trang 1, `pageSize` 50, không có «tải thêm» (`PetitionListPage.tsx:35`–`:40`).
- Thấy khi dựng card: comment màn ghi «GPS deny after click» nhưng form tự gọi GPS ngay khi mở → trình duyệt / OS hỏi quyền vị trí lúc vào màn (`PetitionFormPage.tsx:39`, `:101`–`:110`).
- Thấy khi dựng card: «Đơn vị gửi» điền sẵn bằng `profile.userName` (tên đăng nhập), không phải tên đơn vị (`PetitionFormPage.tsx:112`–`:117`).
- Thấy khi dựng card: mã kiến nghị sinh bằng `NextCodeAsync` (đọc mã lớn nhất trong ngày UTC rồi +1), không qua `IIdCodeService`; hai lần tạo đồng thời có thể trùng số (`PatrolPetitionService.cs:142`, `:164`–`:180`).
- Thấy khi dựng card: BE list khi `RestrictsRoutes` tải **toàn bộ** kiến nghị rồi lọc / phân trang trong bộ nhớ (`PatrolPetitionService.cs:77`–`:83`).
- Thấy khi dựng card: ket-ca `PUT` gửi lại cả bản ca đã tải (`note` · `checkInCount` · `coveragePercent` …) — ca thay đổi ở nơi khác trong lúc mở màn sẽ bị ghi đè bằng bản cũ (`CloseSessionPage.tsx:182`–`:195`).
- Thấy khi dựng card: `CloseSessionPage` dùng chung với card `tuan-duong` / `tuan-kiem`; nhánh TK nhận diện bằng `pathname.includes('/tuan-kiem/')` — đổi route phải giữ chuỗi này (`CloseSessionPage.tsx:48`, `:234`).
- Thấy khi dựng card: `/dot-tuan` không có dòng trong bảng back → back theo lịch sử, không có thì về trang chủ vai (`appBack.ts:286`–`:287`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/WaveDHubPage.tsx` | `55c99d6decbd63c78ad7f3e94d3f913719a38099` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/PetitionListPage.tsx` | `3c228791d7d2fbb792b9aaaa0a917df1523d565b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/PetitionFormPage.tsx` | `0877a741c933fc1b956f4dcd8cf4935a459e6aba` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/PetitionDetailPage.tsx` | `e4e970d5616ba31bc48db13bfc838548ea57a007` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/CloseSessionPage.tsx` | `2c8372706c6e3c3ab73f0b979ab7f7ba30db4720` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/paths.ts` | `0958a7c9c8fcd23ba2d9844e7583d75f94ceeb4b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/WebRmmsMobileDLayout.tsx` | `9d51d518d7c0e986d051c960158a97f11fe89d6f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×3, 5 dòng) | `3364145ea769749d5f08cba7a8e9d7901d32dc83` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×6, 23 dòng) | `eb3773851a5aaf1f4ac301771f92c97d7774a1a9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookupStatic.ts` (neo ×2, 20 dòng) | `8c9993696b7c789ff0804840bcb442be4eb1f7b1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookups.ts` (neo ×2, 15 dòng) | `20d26adefe79ddc2732e64684cbf2fa8d8f610dd` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/FieldDoorsPage.tsx` (neo ×2, 15 dòng) | `cc8d065dbb3a4acc065f8124b8f71e8175113f92` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×1, 1 dòng) | `8b3884e477828024436b11b7b3c1e7f1e2706d82` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 2 dòng) | `75415e7f483ad87246d90936b51a5e093ed45bcf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×2, 3 dòng) | `d6e3c4b1f8b03425504752f4c1aa03ebd6e65e3a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/tabBarRules.ts` (neo ×1, 1 dòng) | `b3c47fcbafeadbd6d702ae7370243a0014883014` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileC/FindingDetailPage.tsx` (neo ×1, 1 dòng) | `23d660bfe6108751283e8b09f49a95a2b59ac47f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/dev/devRoutes.ts` (neo ×1, 7 dòng) | `893bc9eff6026fb23bb5b471668b89a82e9354a6` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolPetitionsController.cs` | `49c2513c5fbc6484c24db356f8d08e0d9a221481` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolPetitionService.cs` | `4dd222be8a21e7d294bd551a81327057e4aef2d8` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×6, 2 dòng) | `6e3d821fbcdb1443c15f6dee97d2c95c7f46cf6f` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppUsersController.cs` (neo ×1, 2 dòng) | `3a7cff257406b4f470e3b647c97684fbe12a0a99` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `c21b08dd88c07fbd3cfc634aba22fa4468b8b262` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileD` (8 file).
Ghi chú: `Linm.RMMS.WebService` có thay đổi chưa commit ở `Domains/Patrol/Services/PatrolSessionService.cs` lúc dựng — file đó không nằm trong nguồn card.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-mobile-d.md` |
| L2 Demo | không | — (STATUS / context ghi «demo: N/A») |
| L3 Specs | có | `specs/web-rmms-mobile-d` (STATUS `done`) · prototype `specs/web-rmms-mobile-d/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileD/*` + `src/services/patrol/endpoint.ts` (`patrolPetitionsEndpoint` · `patrolSessionsEndpoint`) |
| L5 State | có | `specs/web-rmms-mobile-d/STATUS.md` · không có store (state cục bộ + URL) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Patrol/Controllers/PatrolPetitionsController.cs` (+ `Services/PatrolPetitionService.cs`) · `Domains/Patrol/Controllers/PatrolSessionsController.cs` · `Domains/Integration/Controllers/AppUsersController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-mobile-d.md` · `specs/web-rmms-mobile-d/`
