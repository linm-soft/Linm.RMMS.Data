# Harness — Đề nghị biên bản (`bien-ban`)

> schemaVersion 2 · updatedAt 2026-12-05T03:31:37Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-bien-ban` (context `docs/context/features/web-rmms-bien-ban.md` · specs `specs/web-rmms-bien-ban`) · chưa có `hangMucCode` trong `features.json`.
> Phạm vi card: mọi route dưới layout `WebRmmsBienBanLayout` — `/bien-ban{,/td/new,/tk/new,/:id}`. API kiến nghị dùng chung với Sổ kiến nghị `/kien-nghi` → card [`dot-tuan`](dot-tuan.md).

## 1. Tóm tắt
Sổ «Đề nghị biên bản» cho cán bộ tuần đường / tuần kiểm: danh sách kiến nghị **loại hành lang** (`kind=hanh-lang`) có ô tìm; tạo đề nghị từ **một dòng nhật ký tuần đường** (`?journalLineId`) hoặc **một phiếu phát hiện tuần kiểm** (`?findingId`) — Lưu = tạo kiến nghị rồi cập nhật bản ghi cha; xem chi tiết chỉ đọc (nút «Mở sổ 07» tắt vì Mobile chưa host sổ 07). Lối vào chính: hub Tuần kiểm › Báo cáo › «Biên bản».

## 2. Màn & route
Route trong `src/index.tsx:1294`–`:1299` → layout `WebRmmsBienBanLayout` (khung phone 430, tiêu đề «Đề nghị biên bản», `useFormOptions('web-rmms-bien-ban')`) — `src/pages/WebRmmsBienBan/WebRmmsBienBanLayout.tsx:8`–`:24`; lazy chunk `bien-ban` — `src/index.tsx:561`–`:590`. Hằng path (kể cả `createTdWithParent` / `createTkWithParent`, `SO07_HOSTED`) — `src/pages/WebRmmsBienBan/paths.ts:1`–`:28`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/bien-ban` | `BienBanListPage` — `src/pages/WebRmmsBienBan/BienBanListPage.tsx:32` | ô tìm — `:114` · pill «Từ tuần đường» / «Từ tuần kiểm» → form tạo — `:124`–`:141` · rỗng «Chưa có đề nghị hành lang» — `:149` · thẻ (mã · chip trạng thái · loại · tuyến · km · nội dung ≤ 120 ký tự) → chi tiết — `:158`–`:190` |
| `/bien-ban/td/new?journalLineId=` | `BienBanCreateTdPage` — `src/pages/WebRmmsBienBan/BienBanCreateTdPage.tsx:82` | Nguồn (chỉ đọc «Tuần đường») — `:422` · nút cờ «Đề nghị lập biên bản» — `:430` · Đơn vị gửi — `:451` · `RouteChainageField` (mode point) — `:472` · Loại (select khoá) — `:500` · Nội dung `TextArea` — `:513` · «Không có mặt tại hiện trường» — `:533` · Định vị + nút ghim — `:547` · «Mở nhật ký Field» → `/nhat-ky/{sessionId}/{lineId}` — `:586` · dock Huỷ / Lưu — `:595` · `LeaveConfirmModal` — `:616` |
| `/bien-ban/tk/new?findingId=` | `BienBanCreateTkPage` — `src/pages/WebRmmsBienBan/BienBanCreateTkPage.tsx:57` | Nguồn («Tuần kiểm») — `:408` · select «Hành động vi phạm» — `:416` · Đơn vị gửi — `:450` · `RouteChainageField` — `:464` · Loại (khoá) — `:492` · Nội dung — `:505` · «Không có mặt» — `:525` · Định vị — `:539` · «Mở phiếu phát hiện Field» → `/phat-hien/{sessionId}/{findingId}` — `:578` · dock — `:587` · `LeaveConfirmModal` — `:608` |
| `/bien-ban/:id` | `BienBanDetailPage` — `src/pages/WebRmmsBienBan/BienBanDetailPage.tsx:31` | thẻ chỉ đọc (mã · trạng thái · loại · km/tuyến · đơn vị gửi · nội dung · định vị ±m) — `:112`–`:138` · nút «Mở sổ 07» (disabled) — `:139`–`:166` |

Lối vào: hub Tuần kiểm hàng «Biên bản» — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:474`–`:477` · nhóm việc `bao-ve`: «Danh sách biên bản» — `src/pages/WebRmmsMobileA/InspectGroupPage.tsx:53`–`:56`, nút «Lập biên bản» trên từng phiếu → `/bien-ban/tk/new?findingId=` — `:210` · menu module Cục «Biên bản» — `src/pages/WebRmmsCuc/moduleMenu.ts:97`. Back: `/bien-ban` là entry, màn con back về `/bien-ban` — `src/router/appBack.ts:141`–`:144`; `/bien-ban/td/new` · `/tk/new` là màn form — `src/router/appBack.ts:194`–`:195`.

## 3. Luồng dữ liệu
1. Mở `/bien-ban` / gõ tìm (debounce 300 ms — `BienBanListPage.tsx:78`) → `GET api/v1/patrol/petitions?kind=hanh-lang&search&page=1&pageSize=50` — `src/pages/WebRmmsBienBan/BienBanListPage.tsx:55` (`src/services/patrol/endpoint.ts:555`)
2. Bấm thẻ → `/bien-ban/{id}` → `GET api/v1/patrol/petitions/{id}` — `src/pages/WebRmmsBienBan/BienBanDetailPage.tsx:51`
3. Mở form TD có `journalLineId` → `GET api/v1/patrol/journal-lines/{id}` — `BienBanCreateTdPage.tsx:188`; điền sẵn Km (`kmText`) + Nội dung (`narrative`) — `:190`–`:191`
4. Mở form TK có `findingId` → `GET api/v1/patrol/findings/{id}` — `BienBanCreateTkPage.tsx:163`; tra tuyến theo `sessionRoute` qua `ROAD_ROUTE_LOOKUP_CONFIG.api.getDetail` → `GET api/v1/integration/road-routes/search` — `BienBanCreateTkPage.tsx:167`, `src/services/patrol/lookups.ts:89`; điền sẵn Km (`kmFrom–kmTo`) · Nội dung (`description`) · Hành động (`violationAction`) — `BienBanCreateTkPage.tsx:176`–`:181`
5. Cả hai form khi mở: Đơn vị gửi = `userName` hồ sơ (`loadProfileLite`) + tự đọc GPS — `BienBanCreateTdPage.tsx:160`–`:167`
6. TD bấm Lưu → `POST api/v1/patrol/petitions` (`kind=hanh-lang`, `status=moi`, lat/lng/accuracyM khi có GPS và không tích «Không có mặt») — `BienBanCreateTdPage.tsx:317` → `PUT api/v1/patrol/journal-lines/{id}` (gửi lại **toàn bộ** dòng nhật ký với `violationFlag=true`) — `:329`, body `:56`–`:79`
7. TK bấm Lưu → `POST api/v1/patrol/petitions` (kèm `findingId`) — `BienBanCreateTkPage.tsx:305` → `PUT api/v1/patrol/findings/{id}` `{ violationAction }` — `:318`
8. Lưu xong → toast «Đã tạo đề nghị biên bản» → `navigate(/bien-ban/{id}, replace)` — `BienBanCreateTdPage.tsx:334`–`:338`

State giữa màn: chỉ qua URL (`?journalLineId` · `?findingId` · `:id`) — `src/pages/WebRmmsBienBan/paths.ts:20`–`:23`; không store.

## 4. Quyền & luật nghiệp vụ
- Thấy màn (FE): chỉ kiểm token `hasAccessToken()` — khách thấy «Đăng nhập để xem đề nghị biên bản» + nút → `/dang-nhap` — `BienBanListPage.tsx:87`–`:104` (form `BienBanCreateTdPage.tsx:351`, chi tiết `BienBanDetailPage.tsx:83`). Không kiểm permission code; `MobilePerm.petitionWrite` có khai báo — `src/services/auth/rmmsMobilePerm.ts:17` — nhưng màn này không dùng.
- BE kiến nghị: list / chi tiết cần `rmms-field:patrol-sessions:read` | `rmms-mobile:petition:read`; tạo cần `rmms-field:patrol-sessions:write` | `rmms-mobile:petition:write` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolPetitionsController.cs:24`, `:40`, `:54`.
- BE phạm vi: `IPatrolDataScope.RestrictsRoutes` → chỉ thấy kiến nghị có Route được phép; chi tiết ngoài phạm vi → 404 — `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolPetitionService.cs:77`, `:110`.
- BE bản ghi cha: `GET journal-lines/{id}` cần `patrol-sessions:read` | `rmms-mobile:journal:read`; `PUT` cần `patrol-sessions:write` | `journal:write` | `book:sign` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolJournalLinesController.cs:73`, `:118`. `GET findings/{id}` cần `patrol-sessions:read` | `finding:read` | `inspect:read`; `PUT findings/{id}` chỉ `rmms-mobile:finding:write` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFindingsController.cs:73`, `:122`.
- Danh sách cố định `kind=hanh-lang`, 50 dòng đầu, không phân trang — `BienBanListPage.tsx:55`–`:60`. Nhãn trạng thái chỉ có «Mới» (`moi`), khác → «Chưa phân loại» — `BienBanListPage.tsx:28`, `src/services/patrol/lookupStatic.ts:179`.
- Loại khoá «Hành lang» (select disabled) — `BienBanCreateTdPage.tsx:500`; `PETITION_KIND_OPTIONS` chỉ có `hanh-lang` — `src/pages/WebRmmsBienBan/lookupStatic.ts:103`.
- Bắt buộc TD: bản ghi cha tải được · cờ «Đề nghị lập biên bản» bật · Đơn vị gửi · Tuyến · Km · Nội dung · GPS OK **hoặc** tích «Không có mặt tại hiện trường» — banner lỗi + cuộn tới ô đầu — `BienBanCreateTdPage.tsx:206`–`:313`. Tuyến `required={profile.routeRequired}` — `:475`.
- Bắt buộc TK: như TD, thay cờ bằng «Hành động vi phạm» (`lap-bien-ban` | `de-nghi-vphc`) — `BienBanCreateTkPage.tsx:294`, `src/pages/WebRmmsBienBan/lookupStatic.ts:98`–`:101`.
- BE validate tạo: `SenderUnit` · `Route` · `KmText` · `Content` bắt buộc; `Kind` ∈ {hu-hong, hanh-lang, atgt, tuan-duong, khac}; `NoFace=false` thì bắt buộc Lat/Lng → 422 — `PatrolPetitionService.cs:119`–`:134`. Search khớp từng từ trên Code · Route · KmText · Content (không dấu) — `:68`.
- Chi tiết: `SO07_HOSTED = false` → «Mở sổ 07» disabled + dòng «Sổ 07 chưa có trên Mobile — mở trên Web.» — `src/pages/WebRmmsBienBan/paths.ts:12`, `BienBanDetailPage.tsx:139`–`:166`.
- Lưu ý từ code (chưa có trong LEARNINGS):
  - Pill «Từ tuần đường» / «Từ tuần kiểm» ở danh sách mở form **không** kèm `journalLineId` / `findingId` — `BienBanListPage.tsx:128`, `:136` → form báo «Thiếu dòng nhật ký hoặc phiếu phát hiện…» và không lưu được — `BienBanCreateTdPage.tsx:170`–`:181`. `paths.createTdWithParent` chưa thấy nơi gọi trong code; chỉ nhánh TK có lối vào kèm cha (`InspectGroupPage.tsx:210`).
  - Lưu là 2 call không nguyên tử: POST kiến nghị thành công rồi PUT bản ghi cha lỗi → kiến nghị đã tạo nhưng màn báo lỗi — `BienBanCreateTdPage.tsx:317`–`:345`.
  - TD không gửi id dòng nhật ký trong POST (TK có `findingId`) — `BienBanCreateTdPage.tsx:317`–`:328` vs `BienBanCreateTkPage.tsx:313`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `BienBanListPage`:
- SearchInput → PillRow (Từ tuần đường · Từ tuần kiểm) → Loading / ErrorText / EmptyState → List(Card: mã · chip · loại · tuyến · km · nội dung)

Cây block `BienBanCreateTdPage` / `BienBanCreateTkPage`:
- ValidationBanner → ReadOnlyField(Nguồn) → ToggleButton(cờ TD) **hoặc** Select(Hành động vi phạm, TK) → TextInput(Đơn vị gửi) → RouteChainageField(point) → Select(khoá) → TextArea → Checkbox(Không có mặt) → GpsStatus + Retry → GhostButton(mở bản ghi cha) → ActionBar(Huỷ · Lưu) → LeaveConfirmModal

Cây block `BienBanDetailPage`:
- Loading / ErrorText → Card chỉ đọc → SecondaryButton(disabled · Mở sổ 07)

Native-only: GPS (đọc khi mở form, deny/timeout/unavailable → thông báo + nút ghim lại — `BienBanCreateTdPage.tsx:135`–`:158`). Không dùng camera / offline.

## 6. Bẫy đã biết
Chưa có (LEARNINGS chưa có dòng `[bien-ban]` hay `[*]`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/BienBanListPage.tsx` | `d17e614b7c4b3361eb60fa9f2dd0e5cbdc79ed2e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/BienBanCreateTdPage.tsx` | `514ddb91d5e48c6e42733506e803098be54556aa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/BienBanCreateTkPage.tsx` | `0c99602b1b4fbe4a6e1e968428887bee90992f33` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/BienBanDetailPage.tsx` | `4f9a6ea119a02a6cbec59e96661cb3bacef9e408` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/WebRmmsBienBanLayout.tsx` | `07e7c5c19bd7dbf08d4697f2859849756b9b1097` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/paths.ts` | `3170a13d841df3177b9dbfbb8c418e68ad20201b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsBienBan/lookupStatic.ts` | `0136b69b741b783b16cd96e3101309e60f5f0941` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 6 dòng) | `6f90286b3cbfc5d9896c0e0f763001d4608a8135` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×6, 23 dòng) | `822996de68f1f1ac0aa54ff1384653a8748fe98c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookupStatic.ts` (neo ×1, 3 dòng) | `285d990bcd405e888c2adab9d0136a6a848cf618` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectHubPage.tsx` (neo ×2, 6 dòng) | `64bc313854367302efa1cea97ffe487f890bf210` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectGroupPage.tsx` (neo ×2, 4 dòng) | `ef744275a024bf9c164cba3837e8808c159bddac` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/moduleMenu.ts` (neo ×1, 1 dòng) | `e8b6dc05261f2af60e3914723130998a67a17fb5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×2, 4 dòng) | `d8a03cb3d4d8e5e2904cf1f9269e161a793b766c` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolPetitionsController.cs` (neo ×1, 60 dòng) | `e7ddbb6c2d59380a532a1285652a33a599427f11` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolPetitionService.cs` (neo ×3, 16 dòng) | `26be33748bf18489647e4525036c40e7553a9a90` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolJournalLinesController.cs` (neo ×3, 3 dòng) | `326a999998c49aa1d4c2549137509ab411df8ac3` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFindingsController.cs` (neo ×3, 5 dòng) | `3eff5c092f716beb1eed2beb2f30b0a405b2f4af` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsBienBan` (9 file).

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-bien-ban.md` |
| L2 Demo | không | — (STATUS ghi «demo: N/A») |
| L3 Specs | có | `specs/web-rmms-bien-ban` (STATUS `done`) · prototype `specs/web-rmms-bien-ban/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsBienBan/*` + `src/services/patrol/endpoint.ts` (`patrolPetitionsEndpoint` · `patrolJournalLinesEndpoint` · `patrolFindingsEndpoint`) |
| L5 State | có | `specs/web-rmms-bien-ban/STATUS.md` · không có store (state cục bộ + URL) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Patrol/Controllers/PatrolPetitionsController.cs` (+ `Services/PatrolPetitionService.cs`) · `PatrolJournalLinesController.cs` · `PatrolFindingsController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-bien-ban.md` · `specs/web-rmms-bien-ban/`
