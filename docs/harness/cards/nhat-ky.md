# Harness — Sổ nhật ký (`nhat-ky`)

> schemaVersion 2 · updatedAt 2026-12-05T03:53:58Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-mobile-b` (context `docs/context/features/web-rmms-mobile-b.md` · specs `specs/web-rmms-mobile-b`, màn TD-04 sổ · TD-05 dòng; code gắn `JL-01` / `JL-02`) · chưa có `hangMucCode` trong `features.json`.
> Phạm vi card: route `/nhat-ky` + con dưới layout `WebRmmsMobileBLayout` (thư mục `src/pages/WebRmmsMobileB`). **Khác** `/tuan-duong/nhat-ky-tuan` (card [`tuan-duong`](tuan-duong.md)) và `/tuan-kiem/nhat-ky` (card [`tuan-kiem`](tuan-kiem.md)).

## 1. Tóm tắt
Sổ nhật ký **theo một ca tuần đường**: `/nhat-ky` tự tìm ca tuần đường đang mở của chính mình rồi chuyển sang sổ của ca (TD-04: danh sách dòng, mới nhất trước); từ sổ «Thêm dòng» / bấm dòng mở form ghi / sửa dòng (TD-05: giờ · GPS bắt buộc · lý trình · chiều · thời tiết · loại · diễn biến bắt buộc · trường riêng theo loại / thời tiết · ảnh · xử lý tại chỗ · báo tuần kiểm · đề nghị biên bản · trạng thái). Người dùng: nhân viên tuần đường; vai không có `journal:write` chỉ xem (hiện đang tắt cổng quyền UI, xem mục 4).

## 2. Màn & route
Route trong `src/index.tsx:1453`–`:1458` → layout `WebRmmsMobileBLayout` (khung phone 430, `data-feature="web-rmms-mobile-b"`, tiêu đề shell «Sổ nhật ký») — `src/pages/WebRmmsMobileB/WebRmmsMobileBLayout.tsx:6`–`:13`; lazy chunk `nhat-ky` — `src/index.tsx:83`–`:103`. Hằng path — `src/pages/WebRmmsMobileB/paths.ts:1`, `:7`–`:12`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/nhat-ky` | `JournalEntryPage` — `src/pages/WebRmmsMobileB/JournalEntryPage.tsx:15` | «Đang tải…» — `:51` · rỗng «Chưa có ca» + nút «Về tuần đường» (`/tuan-duong`) — `:52`–`:65` · lỗi — `:66`–`:68` |
| `/nhat-ky/:sessionId` | `JournalListPage` — `src/pages/WebRmmsMobileB/JournalListPage.tsx:35` | banner chế độ xem — `:129`–`:144` · «Ca {mã}» — `:145`–`:149` · rỗng «Chưa ghi việc» — `:160`–`:167` · thẻ dòng (loại · chip trạng thái · giờ · người ghi · lý trình · 120 ký tự diễn biến) — `:79`–`:105` · action header «+» — `:107`–`:118` · dock «Thêm dòng» — `:171`–`:183` |
| `/nhat-ky/:sessionId/moi` | `JournalFormPage` (tạo) — `src/pages/WebRmmsMobileB/JournalFormPage.tsx:94` | xem cây block mục 5 · dock «Huỷ» / «Lưu» — `:942`–`:963` |
| `/nhat-ky/:sessionId/:lineId` | `JournalFormPage` (sửa, `isEdit` khi `lineId !== 'moi'`) — `JournalFormPage.tsx:96` | như trên |
| `/web-rmms-cam-journal` | `CamJournalAliasRedirect` → `Navigate('/nhat-ky', replace)` — `src/pages/WebRmmsMobileB/aliasRedirects.tsx:6`–`:8`; route `src/index.tsx:1451` | — |

Lối vào:
- trực tiếp `/nhat-ky` (không thấy ô menu / hub nào trỏ `/nhat-ky` gốc trong code; tab dưới «Tuần đường» sáng khi ở `/nhat-ky*` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:100`)
- biên bản TĐ, nút «Mở nhật ký Field» → `/nhat-ky/{sessionId}/{lineId}` — `src/pages/WebRmmsBienBan/BienBanCreateTdPage.tsx:588`; path `src/pages/WebRmmsBienBan/paths.ts:6`–`:7`
- `peerJournal` → `/nhat-ky/{roadSessionId}` khai trong `src/pages/WebRmmsMobileC/paths.ts:13` — chưa thấy chỗ gọi trong code

Back (`src/router/appBack.ts`): `/nhat-ky/:sessionId` → entry của app; form → `/nhat-ky/:sessionId` — `:115`–`:117`; hai route form nằm trong `FORM_PATTERNS` (không bao giờ là đích back) — `:183`–`:184`. Ẩn tab dưới trên sổ (`ACTION_SCREENS`) — `src/pages/WebRmmsShell/tabBarRules.ts:28`.

## 3. Luồng dữ liệu
1. Mở `/nhat-ky` → `GET api/v1/patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50` — `src/pages/WebRmmsMobileB/JournalEntryPage.tsx:25`–`:30` (`src/services/patrol/endpoint.ts:244`–`:259`) → lấy ca đầu tiên có `patrolType == 'Tuần đường'` — `:31` (`src/services/patrol/types.ts:877`, `:879`) → `navigate('/nhat-ky/{id}', replace)` — `:33`; không có → «Chưa có ca» — `:36`, `:52`–`:65`.
2. Mở sổ `/nhat-ky/:sessionId` → song song `GET api/v1/patrol/sessions/{id}` (lấy `code`) + `GET api/v1/patrol/sessions/{id}/journal-lines?page=1&pageSize=50` — `JournalListPage.tsx:55`–`:60` (`endpoint.ts:274`–`:277`, `:401`–`:413`). BE xếp `At` giảm dần rồi `CreatedAt` giảm dần — `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolJournalLineService.cs:96`–`:101`. Dòng `PatrolJournalLineDto` — `src/services/patrol/types.ts:337`–`:390`; nhãn loại / trạng thái từ `JOURNAL_KIND_LOOKUP_STATIC` / `JOURNAL_STATUS_LOOKUP_STATIC` — `src/services/patrol/lookupStatic.ts:23`, `:61`; giờ qua `formatIctDisplay` — `JournalListPage.tsx:30`–`:32`.
3. Mở form → song song `loadProfileLite()` + `GET api/v1/patrol/sessions/{id}` — `JournalFormPage.tsx:201`–`:204`: người ghi = tên trên ca, rỗng thì tên hồ sơ (`:206`–`:209`); tuyến mặc định = `routeCode`/`route` của ca (`:210`–`:215`); chiều lấy từ token `chieu` trong `session.note` (`:216`–`:219`). Lỗi ở bước này bị nuốt — `:220`–`:222`.
4. Sửa (`isEdit`) → `GET api/v1/patrol/journal-lines/{lineId}` — `JournalFormPage.tsx:226` (`endpoint.ts:441`–`:444`) → đổ mọi trường + GPS cũ + ảnh — `:228`–`:277`. Tạo → tự đọc GPS khi mở (chỉ khi `canWrite`) — `:297`; nút ghim GPS đọc lại — `:181`–`:195`, `:544`–`:552`.
5. Bấm «Lưu» → validate (mục 4) → tạo: `POST api/v1/patrol/journal-lines` body + `sessionId` — `JournalFormPage.tsx:419` (`endpoint.ts:446`–`:449`); sửa: `PUT api/v1/patrol/journal-lines/{id}` — `:413` (`endpoint.ts:451`–`:457`) → toast «Đã ghi / Đã cập nhật dòng nhật ký» → `navigate('/nhat-ky/{sessionId}', replace)` — `:414`–`:426`, `:169`–`:171`. Body — `:377`–`:411`.
6. Ảnh: `RouteCaptureControl` (`purpose="patrol-journal"`, `entityType="patrol_journal_line"`, tối đa `PATROL_MEDIA_MAX = 10`) — `JournalFormPage.tsx:780`–`:789`; chỉ id ảnh đã upload xong vào `mediaIds` — `:346`–`:356`.

State giữa màn: chỉ `sessionId` / `lineId` trên URL — `paths.ts:7`–`:12`; không store. Toast qua Redux `dispatchAppToast` — `JournalFormPage.tsx:414`.

## 4. Quyền & luật nghiệp vụ
- Ghi hay chỉ xem (FE): `camJournalAccess` → `write` khi giữ `rmms-mobile:journal:write`, ngược lại `view` — `src/pages/WebRmmsMobileB/camJournalAccess.ts:8`–`:11`, `src/services/auth/rmmsMobilePerm.ts:11`. **Hiện** `UI_PERMISSION_OFF = true` → luôn `write` — `src/services/auth/uiPermission.ts:6`. Chế độ xem: banner «Chế độ xem — chỉ tuần đường được ghi nhật ký và chụp ảnh.», ẩn «+» / dock «Thêm dòng» / «Lưu», trường read-only, ảnh `mode="view"` — `JournalListPage.tsx:107`–`:144`, `:171`; `JournalFormPage.tsx:461`–`:475`, `:781`, `:950`.
- FE không có cổng đăng nhập riêng cho `/nhat-ky` (route nằm dưới shell) — `src/index.tsx:1453`; khách → API lỗi → hiện message.
- BE quyền: danh sách / chi tiết ca cần `rmms-field:patrol-sessions:read` | `rmms-mobile:patrol:read` | `rmms-mobile:supervise:read` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:30`, `:85`; sổ dòng của ca cần `rmms-field:patrol-sessions:read` | `rmms-mobile:journal:read` — `:197`–`:199`; `GET journal-lines/{id}` cùng quyền đọc — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolJournalLinesController.cs:73`–`:74`; `POST` / `PUT` cần `rmms-field:patrol-sessions:write` | `rmms-mobile:journal:write` | `rmms-mobile:book:sign` (Any) — `:95`–`:96`, `:118`–`:119`.
- BE phạm vi: ca phải `IsActive` và `IPatrolDataScope.AllowsActor(UserId, EmployeeCode|AssigneeCode, CreatedAt)` — `PatrolJournalLineService.cs:450`–`:455`; không thấy → `404` — `:85`, `:147`, `:240`, `:306`. Dòng thuộc đơn vị khác trong `allowed_company_ids` → `403` «Bạn không có quyền truy cập dữ liệu đơn vị cơ sở này.» — `:124`–`:141`. Tạo: ca phải cùng `CompanyCode` hiện tại — `:243`–`:245`.
- **Ca đã ký sổ → khoá**: tạo / sửa dòng ném «Ca đã ký. Không sửa sổ.» (422) khi có `PatrolSignDocuments` `Signed` — `PatrolJournalLineService.cs:241`, `:307`; `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSignBookStore.cs:14`–`:21`. FE không kiểm trước, chỉ hiện lỗi khi Lưu — `JournalFormPage.tsx:427`–`:431`.
- Bắt buộc (FE, chặn Lưu + banner đỏ + cuộn tới lỗi đầu): GPS `ok` · diễn biến không rỗng · loại `hanh-lang` + «Chưa lập biên bản» thì phải chọn lý do — `JournalFormPage.tsx:311`–`:344`, `:360`–`:373`. Nút Lưu chỉ khoá khi đang lưu hoặc ảnh đang upload, **không** khoá vì thiếu GPS — `:445`–`:446`. Lý trình bắt buộc khi `profile.routeRequired` — `:558`.
- Validate BE (`ValidateWrite`): toạ độ không NaN và khác (0,0) · diễn biến bắt buộc · `direction ∈ {chieu-di, chieu-ve, hai-chieu}` · `weather ∈ {nang, mua, mu, lu, bao, khac}` · `kind ∈ {kcht, hanh-lang, tngt, un-tac, xe-hong, chuong-ngai, chay, thoi-tiet, atgt}` · `status ∈ {phat-hien, dang-xu-ly, cho-kiem-tra, xong}` · `reportedTo` chỉ `tuan-kiem` — `PatrolJournalLineService.cs:18`–`:36`, `:413`–`:438`.
- Trường theo loại / thời tiết (FE hiện, BE xoá khi không khớp — `ApplyPl8`): `hangMuc` chỉ khi `kind=kcht` (`JournalFormPage.tsx:640`, `:389`; BE `:545`–`:547`) · `caseRecord`/`caseReason` + nút «Đề nghị biên bản» chỉ khi `kind=hanh-lang` (`:864`–`:920`, `:390`–`:391`; BE `:531`–`:543`) · khối ngập khi `weather ∈ {lu, bao}` hoặc `hangMuc=ngam` (`:358`, `:657`–`:684`; BE `:549`–`:565`) · khối tai nạn khi `kind=tngt` (`:731`–`:776`, `:397`–`:403`; BE `:567`–`:586`). Đổi loại thì FE xoá trường của loại cũ — `JournalFormPage.tsx:619`–`:633`.
- Giới hạn BE: `sketchNote` · tai nạn ≤ 500 ký tự · `floodSpeed` ≤ 64 · `floodCause` ≤ 200 · số không âm — `PatrolJournalLineService.cs:529`–`:617`; `mediaIds` phải là guid, ≤ 10 — `:622`–`:636`.
- Người ghi: BE gán `UserId`/`EmployeeCode` của **ca** (không phải người gọi); `UserName` = request, rỗng thì tên trên ca — `PatrolJournalLineService.cs:258`–`:260`, `:440`–`:445`. «Người ký» trên form = người ghi, chỉ đọc — `JournalFormPage.tsx:922`–`:925`.
- «Báo tuần kiểm»: bấm đánh dấu → `reportedTo='tuan-kiem'` + giờ hiện tại, sửa được giờ — `JournalFormPage.tsx:437`–`:442`, `:822`–`:862`.
- Rời form khi có thay đổi → `LeaveConfirmModal` «Rời trang?» — `JournalFormPage.tsx:160`–`:167`, `:173`–`:179`, `:964`.
- Phân trang BE `pageSize ∈ {20, 50, 100, 200}`, khác → 50 — `PatrolJournalLineService.cs:16`, `:87`–`:88`. FE luôn trang 1 / 50 dòng.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - `/nhat-ky` chỉ dò 50 ca `Đang tuần` của mình rồi lấy ca **Tuần đường đầu tiên**; người chỉ có đợt Tuần kiểm luôn thấy «Chưa có ca» — `JournalEntryPage.tsx:25`–`:36`.
  - Sổ > 50 dòng → các dòng cũ hơn bị cắt, không có nút trang sau — `JournalListPage.tsx:57`.
  - Sửa dòng **không** tự đọc lại GPS (giữ toạ độ cũ); chỉ đọc khi bấm nút ghim — `JournalFormPage.tsx:258`–`:265`, `:297`.
  - Giờ `datetime-local` dùng helper cục bộ `toLocalInputValue` / `localInputToIso` theo múi giờ máy, không dùng `utcToLocalInputValue` chung — `JournalFormPage.tsx:81`–`:91`.
  - `useFormOptions('web-rmms-mobile-b')` được gọi nhưng bỏ giá trị trả về; nhãn lấy từ `JOURNAL_LOOKUP_STATIC` — `JournalFormPage.tsx:102`, `src/pages/WebRmmsMobileB/lookupStatic.ts:8`–`:79`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `JournalEntryPage`:
- Loading → (redirect) | EmptyState(«Chưa có ca» + Button «Về tuần đường») | ErrorText

Cây block `JournalListPage`:
- Header (tiêu đề «Sổ nhật ký» · action «+») → InfoBanner (chế độ xem) → Meta «Ca {mã}» → Loading / ErrorText / EmptyState → List(Card bấm được: loại · Chip trạng thái · giờ · người ghi · lý trình · diễn biến rút gọn) → BottomDock(Button «Thêm dòng»)

Cây block `JournalFormPage`:
- Header (tiêu đề «Ghi nhật ký» / «Sửa dòng» · Back có leave-guard) → InfoBanner (chế độ xem) → ErrorBanner (danh sách lỗi, đóng được) → DateTimeField(Giờ) → ReadOnlyField(Người ghi) → GpsField(trạng thái + Button ghim) → RouteChainageField(tuyến + lý trình điểm) → Select(Chiều) → Select(Thời tiết) → Select(Loại) → [Select(Hạng mục) khi kcht] → [Flood group: số giờ · số ngày · sâu · vận tốc · nguyên nhân] → TextArea(Diễn biến*) → TextArea(Vị trí, kích thước) → [Accident group khi tngt: số xe · chết · bị thương · TextArea×3 · Toggle ùn tắc] → PhotoCapture(≤10) → Toggle(Xử lý tại chỗ) + Input(kết quả) → Button(Đánh dấu báo tuần kiểm) + DateTimeField → [Select(Tình trạng vụ) · Select(Lý do) · ToggleButton(Đề nghị BB) khi hanh-lang] → ReadOnlyField(Người ký) → Select(Trạng thái) → BottomDock(Huỷ · Lưu) → LeaveConfirmModal

Native-only:
- GPS: đọc vị trí khi mở form tạo + nút ghim lại; từ chối quyền → `GeoPermissionError` theo `reason` — `JournalFormPage.tsx:181`–`:195`, `:536`–`:538` (`src/shared/device/webDevicePermission.ts:345`, `:415`)
- Camera: chụp ảnh nhiều tấm có toạ độ tuyến, upload FileService — `JournalFormPage.tsx:780`–`:789`
- OS permission: định vị + camera. Offline: chưa thấy trong code.

## 6. Bẫy đã biết
- [*] 2026-12-05 · Vai Cục (`cuc`) và view v2 (`VITE_ENABLE_VIEW_V2`) **đã bỏ** (quyết định user). Code MFE/BE còn nhánh `cuc` / `v2` chờ dọn (`docs/plan/drop-cuc-v2/plan.md` repo MFE) — card không mô tả chúng như luồng đang dùng; ghi «code cũ còn sót». Trang chủ `/trang-chu` (= `CucPublicHomePage`) và trang công khai `/cuc/*` vẫn dùng.

(Chưa có dòng `[nhat-ky]`.)

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/JournalEntryPage.tsx` | `db41a065f83692d98c114689104b76f3eafb8692` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/JournalListPage.tsx` | `d905447a436eadf13aabe9b28884e05c3b96372d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/JournalFormPage.tsx` | `35aaa1d7a249b33e57471c41435cb6b294fed5b5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/WebRmmsMobileBLayout.tsx` | `e69c2d4fe2cbf34e464264966d046e73f77bb1ba` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/paths.ts` | `bb506128d82ea5f9b75f2970efef57d2c96e9c50` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/camJournalAccess.ts` | `af6ca04f951c0016fccc18924c69661cf7160573` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/lookupStatic.ts` | `6b7a0a602dc4294bb13fcfbeb7c5ce9b4cd0ff13` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/aliasRedirects.tsx` | `dd9c0334efd5fd31baa86f4bfe31b60d019dc317` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileB/index.ts` | `cf7473888fd8ea7e9f35bee59e7d30ebff11d09b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 6 dòng) | `b4eaa6adcdc177b24dde7bbda6a9f66d997f134f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×5, 10 dòng) | `a53a867352482fd8f1fd76c44789bb8d91d19f3d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookupStatic.ts` (neo ×8, 12 dòng) | `8981dacac9393dcc490ba5afeb95ef34a2576f44` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/types.ts` (neo ×1, 54 dòng) | `32705239e8066e85411e25b45c600a161ac099bf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/rmmsMobilePerm.ts` (neo ×1, 1 dòng) | `990d263976806398045e67915ec13364a5a40e02` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/uiPermission.ts` (neo ×1, 1 dòng) | `212f38cc2b1091b3b9cc724808218e1ce8a8f96f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×1, 3 dòng) | `5c629fecbcfd73b079742b12e166fcd10c42acd9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/tabBarRules.ts` (neo ×1, 1 dòng) | `ec5967a0e47c286a0f9179efe36146140df2a429` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 1 dòng) | `32175907efaefe3c74457a6c1735ba222da5fc8c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/paths.ts` (neo ×1, 2 dòng) | `5ab0e96a4651a5b9f6d8878f3d17c4ff580d8c78` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/BienBanCreateTdPage.tsx` (neo ×1, 1 dòng) | `6c352c001948ab68fd08ad26f05df3a3d060edab` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileC/paths.ts` (neo ×1, 1 dòng) | `26e50f3d1429b610b080ae39ea2b59a05038cc48` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolJournalLinesController.cs` (neo ×2, 2 dòng) | `f8fd3b032f634b183fe67a079ac1ae5c7faa54b0` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×1, 3 dòng) | `4d648ecad65f4559983e87b4ec668b66ce54fc5a` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolJournalLineService.cs` (neo ×6, 80 dòng) | `90bd68f964004decdbe53399aebfd6a6cef36ca2` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSignBookStore.cs` (neo ×1, 8 dòng) | `5ae5281abf136689d719bd299561a76a935df71c` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời. Dòng dẫn chứng ngoài đoạn neo (vd `endpoint.ts:244` list ca, `PatrolSessionsController.cs:30`) không được băm.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileB` (9 file).

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-mobile-b.md` |
| L2 Demo | không | — (context + STATUS ghi «Demo: N/A») |
| L3 Specs | có | `specs/web-rmms-mobile-b` (STATUS `done`; STATUS còn ghi `mfeStdRoute /web-rmms-mobile-b`, live là `/nhat-ky`) · prototype `specs/web-rmms-mobile-b/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileB/*` + `src/services/patrol/endpoint.ts` (`patrolSessionsEndpoint` · `patrolJournalLinesEndpoint`) |
| L5 State | có | `specs/web-rmms-mobile-b/STATUS.md` · không có store (state cục bộ + URL) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Patrol/Controllers/PatrolJournalLinesController.cs` · `PatrolSessionsController.cs` (+ `Services/PatrolJournalLineService.cs` · `PatrolSignBookStore.cs`) |

**Tài liệu:** `docs/context/features/web-rmms-mobile-b.md` · `specs/web-rmms-mobile-b/`
