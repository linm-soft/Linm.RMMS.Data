# Harness — Dữ liệu lưu trữ · hàng đợi offline (`luu-tru`)

> schemaVersion 2 · updatedAt 2026-12-05T01:28:42Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-offline` (context `docs/context/features/web-rmms-offline.md` · specs `specs/web-rmms-offline`) · chưa có `hangMucCode` trong `features.json`.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Màn «Dữ liệu lưu trữ» (`/luu-tru`) cho nhân viên đã đăng nhập: xem và xử lý hàng đợi các bản ghi **điểm tuần** / **sự cố** đã lưu trên máy khi mất sóng, tách theo từng tài khoản. Có 3 nhóm: «Cần xử lý» (server từ chối, hoặc bản cũ v1), «Đang chờ», «Đã gửi» (nhật ký chỉ lưu trên máy). Nút «Đồng bộ» ở header; mỗi thẻ có Sửa và gửi lại / Gửi lại / Gửi vào ca khác / Xoá. Shell tự đồng bộ ở nền. Cùng thư mục có **trang chủ offline** thay `/trang-chu` và `/cuc` khi mất mạng và đã đăng nhập.

## 2. Màn & route
Route — `src/index.tsx:1246`–`:1248` (lazy chunk `luu-tru` — `src/index.tsx:473`–`:490`). Hằng — `src/pages/WebRmmsOffline/paths.ts:2`–`:9`, shell `src/pages/WebRmmsShell/paths.ts:18`. Layout `WebRmmsOfflineLayout` (tiêu đề «Dữ liệu lưu trữ», `useFormOptions('web-rmms-offline')`, khung 430) — `src/pages/WebRmmsOffline/WebRmmsOfflineLayout.tsx:8`–`:23`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/luu-tru` | `OfflineQueuePage` — `src/pages/WebRmmsOffline/OfflineQueuePage.tsx:190` | cổng khách — `:336` · banner mạng — `:347` · empty — `:367` · nhóm Cần xử lý — `:378` · nhóm Đang chờ — `:389` · nhóm Đã gửi — `:406` · `RowCard` — `:116` · `SentCard` — `:89` · xác nhận xoá `PhoneFrameConfirm` — `:426` |
| `/offline` · `/field/offline` | `OfflineAliasRedirect` → `Navigate replace` sang `/luu-tru` (giữ query/hash) — `src/pages/WebRmmsOffline/aliasRedirects.tsx:6`–`:9`, `src/index.tsx:1397`–`:1398` | — |
| `/trang-chu` · `/cuc` (khi offline + có token) | `OfflineHomeGate` bọc trang chủ — `src/index.tsx:970`–`:971`, `src/pages/WebRmmsOffline/OfflineHomeGate.tsx:13`–`:34` | `OfflineHomePage` — `src/pages/WebRmmsOffline/OfflineHomePage.tsx:67` (import tĩnh, không lazy — `src/index.tsx:25`) |

Lối vào `/luu-tru`: ô ở `/cong-tac` — `src/pages/WebRmmsCongTac/CommonTiles.tsx:28`–`:29`; dòng ở hub Tuần đường (khi không ở layout `role-tab`) — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:640`–`:641`; hub Tuần kiểm — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:540`–`:541`; tab Tôi (dòng + cảnh báo «n bản ghi cần xử lý») — `src/pages/WebRmmsShell/MeTabPage.tsx:303`–`:308`; hộp đăng xuất «Đồng bộ trước» khi còn bản chưa gửi — `MeTabPage.tsx:412`–`:418`; nút sync hub Field — `src/pages/WebRmmsField/FieldHubPage.tsx:142`; `FieldDoorsPage` (khách → mở đăng nhập) — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:61`–`:66`; «Hàng chờ đồng bộ» ở trang chủ offline — `OfflineHomePage.tsx:161`–`:189`. Shell coi `/luu-tru` là FIELD_ROOT (thắp tab Hoạt động) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:99`.
Back (`appBack`): chưa thấy luật riêng cho `/luu-tru` trong `src/router/appBack.ts`.

## 3. Luồng dữ liệu
**Màn hàng đợi (không gọi API khi mở):**
1. Mở `/luu-tru` (có token) → `offlineQueue.list()` đọc localStorage, chạy migrate v1 → v2 trước khi đọc; nghe `subscribe` + sự kiện `storage` — `OfflineQueuePage.tsx:212`–`:229`, `src/services/offlineQueue/store.ts:199`–`:205`. Khoá `linm.offline.queue.v2.{userId}` (secure item có hash) — `src/services/offlineQueue/types.ts:41`, `store.ts:77`–`:83`.
2. `buildQueueView`: «Cần xử lý» = `failed` rồi `legacy`, «Đang chờ» = `pending`, cả hai cũ trước — `src/pages/WebRmmsOffline/queueView.ts:72`–`:81`. Thẻ: loại (Sự cố / Điểm tuần) · tiêu đề · vị trí · giờ chụp · số ảnh · «Lỗi: …» · «Bị từ chối lúc …» — `OfflineQueuePage.tsx:131`–`:153`; trạng thái «Chờ gửi» / «Đang gửi…» / «đã thử n lần, chưa có mạng» — `:156`–`:163`.
3. «Đã gửi (n)»: `useSyncLog` → `linm.offline.syncLog.v1.{userId}`, mới trước, ≤ 50 bản, ≤ 7 ngày — `src/services/offlineQueue/syncLog.ts:8`, `src/services/offlineQueue/syncTrack.ts:33`–`:34`, `:60`–`:67`.

**Đồng bộ** (`requestSync` → `runSync`, mỗi lượt một lần — `src/services/offlineQueue/syncBind.ts:512`–`:555`, `src/services/offlineQueue/syncEngine.ts:299`–`:306`). Lấy item `pending` cũ nhất lần lượt — `syncEngine.ts:259`–`:288`:
4. Ảnh chờ (IndexedDB `linm-rmms-photo-upload` — `src/services/photoGeo/uploadQueue.ts:15`): `POST api/v1/files/init` → `PUT api/v1/files/{uploadId}/object` → `POST api/v1/files/commit` — `src/services/photoGeo/endpoint.ts:111`–`:153`; giới hạn 60 s — `syncBind.ts:69`, `:260`–`:267`. Ghép attachmentId vào body (`photoLocalIds` / `mediaIds`, trỏ lại pin + cột Km) — `syncEngine.ts:109`–`:125`, `:145`–`:180`.
5. Điểm tuần chưa có ca: `GET api/v1/patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50`, khớp loại + `route`/`routeCode` + ngày — `syncBind.ts:317`–`:329`. Không thấy → `POST api/v1/patrol/sessions` (`offlineQueued: true`, `clientRequestId` ổn định theo `sessionKey` = `{loại}|{tuyến}|{ngày ICT}`, `startedAt` = item sớm nhất; tuần kiểm thêm `fromKm`/`toKm` + giờ ca từ `GET api/v1/patrol/sessions/start-options`) — `syncBind.ts:350`–`:389`, `:332`–`:348`, `syncEngine.ts:183`–`:234`, `src/services/offlineQueue/queueModel.ts:12`–`:14`. 409 → tìm lại ca — `syncBind.ts:383`–`:386`. Người tuần: `formSeed` hoặc `GET api/v1/patrol/actors` — `syncBind.ts:288`–`:309`, `src/services/patrol/lookups.ts:141`–`:147`.
6. Gửi: điểm tuần `POST api/v1/patrol/sessions/{id}/check-ins` (+ `clientRequestId` = clientId, `capturedAt`) — `syncEngine.ts:238`–`:243`, `syncBind.ts:472`–`:475`, FE `src/services/patrol/endpoint.ts:375`–`:381`; sự cố `POST api/v1/incident/incidents` (+ `clientRequestId`, `requestedAt`; thiếu người giao → gán người tuần) rồi `POST api/v1/incident/image-marks` từng Pin (lỗi bỏ qua) — `syncEngine.ts:245`, `syncBind.ts:394`–`:429`, `src/services/camPatrol/endpoint.ts:21`, `:89`–`:92`, `src/services/incident/endpoint.ts:366`–`:370`. 2xx → xoá khỏi hàng đợi + ghi nhật ký «Đã gửi» — `syncBind.ts:447`–`:455`.
7. Lượt có `sent > 0` → `POST api/v1/integration/sync/offline-batch` (biên nhận, lỗi bỏ qua) — `syncBind.ts:488`–`:502`, `src/services/integration/endpoint.ts:6`–`:19`; sau đó dọn `sessionKeys` không còn dùng — `syncBind.ts:212`–`:229`.

Kích hoạt tự động (shell gọi `bindOfflineSync` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:195`–`:223`): mạng có lại · mount · ghi hàng đợi khi online (debounce 1,5 s) · đổi người đăng nhập — `syncBind.ts:603`–`:660`. Toast mỗi lượt: «Đã đồng bộ %d» / «Đã đồng bộ %d · %d lỗi» / «%d bản ghi cần xử lý» — `syncBind.ts:598`–`:600`. Banner shell «Đang đồng bộ %d/%d bản ghi…» — `WebRmmsShellLayout.tsx:170`–`:179`. Khi online, shell tải trước chunk các màn offline (Tuần đường check-in · `luu-tru` · tạo sự cố · phản ánh) — `src/services/offline/preloadOfflineScreens.ts:8`–`:23`.

**Trang chủ offline:** đếm `pending`/`failed` (`useOfflineCounts` — `src/services/offlineQueue/useOfflineCounts.ts:19`–`:37`), «Gửi gần nhất» từ nhật ký, dữ liệu đã nhớ (`formSeed`: tuyến · ca hôm nay · lý trình điểm gần nhất) — `OfflineHomePage.tsx:71`–`:97`, `src/pages/WebRmmsOffline/offlineHome.ts:91`–`:108`. «Ghi điểm tuần» đi thẳng tới form của ca hôm nay, không có thì form nháp — `offlineHome.ts:69`–`:73`.

State giữa màn: không có redux store cho hàng đợi; tất cả nằm ở localStorage theo user + IndexedDB ảnh + biến module `progress` trong `syncBind.ts:147`–`:170`. «Sửa và gửi lại» truyền `location.state.resend = clientId` sang form — `OfflineQueuePage.tsx:273`–`:275`.

## 4. Quyền & luật nghiệp vụ
- Không có token → chỉ hiện cổng khách «Đăng nhập để đồng bộ hàng đợi mất sóng.», nút «Đăng nhập» → `/trang-chu` — `OfflineQueuePage.tsx:336`–`:343`, `paths.ts:3`. FE **không** kiểm permission code ở màn này.
- Hàng đợi theo user (claim `sub`): bản ghi có `ownerId` khác không bao giờ được liệt kê / đếm / gửi — `store.ts:199`–`:216`, `src/services/offlineQueue/ownerModel.ts:16`. Đăng nhập tài khoản khác → xoá mọi dữ liệu offline của user khác trên máy (queue · syncLog · photoResults · sessionKeys · formSeed · ảnh chờ) — `syncBind.ts:645`–`:659`, `src/services/offlineQueue/ownerCleanup.ts:11`–`:34`, `ownerModel.ts:7`–`:13`. Lượt sync dừng nếu user đổi giữa chừng — `syncBind.ts:122`–`:130`, `:433`–`:435`.
- Nút «Đồng bộ» (header) disabled khi đang đồng bộ (tay hoặc tự động) · chưa đăng nhập · offline; offline thì nhãn thêm «Chưa có mạng» — `OfflineQueuePage.tsx:253`–`:262`. Lượt bị 401 → toast «Phiên đăng nhập hết hạn — đăng nhập lại để đồng bộ.» — `:244`–`:247`.
- Thao tác theo trạng thái — `queueView.ts:40`–`:48`: `pending` / `legacy` → chỉ «Xoá»; `failed` sự cố → «Gửi lại» · «Xoá» (không có Sửa: form sự cố chưa nạp lại được từ body); `failed` điểm tuần → «Sửa và gửi lại» · «Gửi lại» · «Xoá», thêm «Gửi vào ca khác» khi message lỗi khớp regex về ca (đã ký / không tồn tại / đã kết thúc / đang tuần / trùng ca) — `queueView.ts:25`–`:34`.
- «Gửi vào ca khác» → bỏ `sessionId`, gắn lại `sessionKey`, về `pending` — `src/services/offlineQueue/queueModel.ts:177`–`:184`, `OfflineQueuePage.tsx:305`.
- «Gửi lại»: lỗi không phải ảnh → gửi y nguyên; lỗi ảnh → giữ ảnh còn trên máy, bỏ pin / cột Km trỏ ảnh mất; hết ảnh → điểm tuần mở form sửa, sự cố toast «Ảnh của bản ghi không còn — xoá và ghi lại.» — `queueView.ts:103`–`:124`, `OfflineQueuePage.tsx:280`–`:303`.
- «Xoá» cần xác nhận «Xoá bản ghi này khỏi hàng đợi? Bản ghi chưa gửi sẽ mất.»; xoá kèm ảnh chờ — `OfflineQueuePage.tsx:269`–`:271`, `:318`–`:331`, `:426`–`:431`.
- Engine: lỗi mạng → dừng lượt, item giữ `pending`, `attempts + 1`; 401 (hoặc đổi user) → dừng, giữ `pending`; HTTP khác → `failed` + `{status, message, at}` — `syncEngine.ts:137`–`:142`, `:247`–`:251`, `queueModel.ts:155`–`:162`. Lỗi mở ca → fail **mọi** item cùng `sessionKey` — `syncEngine.ts:214`–`:225`.
- Kho hỏng (JSON / hash sai): sao lưu `{key}.corrupt.{ts}` rồi xoá; không sao lưu được → từ chối ghi — `store.ts:93`–`:148`. Ghi xong đọc lại xác nhận, không thấy → lỗi «Không ghi được hàng đợi offline (bộ nhớ đầy?)» — `store.ts:207`–`:216`.
- Bản v1: sự cố → `legacy` (chỉ Xoá); điểm tuần → `failed` «Thiếu cột Km — mở để bổ sung» — `queueModel.ts:116`–`:153`.
- BE quyền: `GET patrol/sessions` + `GET patrol/actors` cần `rmms-field:patrol-sessions:read` | `rmms-mobile:patrol:read` | `rmms-mobile:supervise:read` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:30`, `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolActorsController.cs:23`. `POST patrol/sessions` + `POST {id}/check-ins` cần `rmms-field:patrol-sessions:write` | `rmms-mobile:patrol:open` | `rmms-mobile:patrol:check-in` — `PatrolSessionsController.cs:105`, `:268`. `start-options` không có attribute quyền — `:66`. `POST incident/incidents` cần `rmms-mobile:incident:create` — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:82`, `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs:17`. `incident/image-marks` không có attribute quyền — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs:8`–`:9`. `offline-batch` cần `rmms-integration:hub:write` | `rmms-mobile:patrol:check-in` | `rmms-mobile:journal:write` | `rmms-mobile:incident:create`, trả «Offline batch mock done» — `api/src/RMMS.Service.Api/Domains/Integration/Controllers/IntegrationEndpointsController.cs:126`–`:137`.
- BE chống trùng: cùng `ClientRequestId` → trả bản đã lưu (ca theo company — `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs:609`–`:617`; điểm tuần phải cùng ca, khác ca → 422 «Mã yêu cầu đã dùng cho bản ghi khác.» — `:1387`–`:1396`; sự cố theo company — `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentRecordService.cs:383`–`:399`). Người khác replay cùng id → 422 cùng message — `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolOfflineRules.cs:153`–`:161`.
- BE ca offline (`OfflineQueued` + `ClientRequestId`): ngày sổ theo giờ bắt đầu thật; mở quá `OfflineMaxBackdateDays` (mặc định 7) → 422 «Ca ghi offline quá cũ, không đồng bộ được.» — `PatrolSessionService.cs:622`–`:628`, `PatrolOfflineRules.cs:146`–`:150`, `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolOptions.cs:61`. Luật offline khác (ảnh bắt buộc, giới hạn số điểm / giờ): `PatrolOfflineRules.cs:23`–`:29`.
- Trang chủ offline: chỉ khi `useNetState() === 'offline'` (hoặc còn trong 3 s giữ sau khi có mạng) **và** có token — `OfflineHomeGate.tsx:30`–`:32`, `offlineHome.ts:147`–`:163`. Dòng hành động theo quyền v2 / v1 / dữ liệu nhớ lần online cuối; profile chưa xác định → hiện đủ dòng (server kiểm khi sync); đang tải profile → không hiện dòng nào — `offlineHome.ts:22`–`:60`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

- `OfflineQueuePage`: Header action «Đồng bộ» → Banner mạng (icon wifi-off · «Chưa có mạng · …» / «Có mạng — …») → EmptyState → Section «Cần xử lý (n)» (tiêu đề đỏ) → QueueCard (thumb · loại · tiêu đề · dòng vị trí · giờ · số ảnh · dòng lỗi · bị từ chối lúc) + hàng nút (Sửa và gửi lại chính · Gửi lại · Gửi vào ca khác · Xoá đỏ) → Section «Đang chờ (n)» → QueueCard + dòng trạng thái → Section «Đã gửi (n)» + hint → SentCard (Lưu trên máy lúc · Đã gửi lúc) → ConfirmDialog xoá. Khách: Guest gate + nút.
- `OfflineHomePage`: Header (tag «Offline» · tiêu đề · phụ đề) → SectionLabel «Tính năng dành cho offline» → ActionRow «Ghi điểm tuần» × loại (dòng phụ: loại · tuyến · nhập Km bằng tay) → ActionRow «Ghi sự cố» → ActionRow «Hàng chờ đồng bộ» (n chờ · n cần xử lý · gửi gần nhất · badge lỗi) → Card «Đã lưu trên máy» (Tuyến · Ca đang mở · Điểm tuần gần nhất) → Expander «Các tính năng khác sẽ hiển thị khi bạn có kết nối mạng» + list.

Native-only: kho hàng đợi bền theo user (thay localStorage secure item) · kho ảnh + upload nền (thay IndexedDB) · lắng nghe trạng thái mạng + đồng bộ nền khi có sóng · sự kiện đổi đăng nhập → dọn dữ liệu user khác · không cần preload chunk (`preloadOfflineScreens.ts`) trên native.

## 6. Bẫy đã biết
- Chưa có dòng `[luu-tru]` / `[*]` trong `docs/harness/LEARNINGS.md`.
- Thấy khi dựng card: đăng nhập **tài khoản khác** trên cùng máy xoá sạch bản ghi chưa gửi của tài khoản trước (`syncBind.ts:654`, `ownerCleanup.ts:21`–`:24`). Chỉ hộp đăng xuất ở tab Tôi nhắc «Đồng bộ trước» (`MeTabPage.tsx:412`–`:418`).
- Thấy khi dựng card: «Gửi vào ca khác» dựa vào regex trên **câu chữ** message lỗi của server (`queueView.ts:25`) — đổi câu chữ BE là mất nút. Lỗi «Ca ghi offline quá cũ…» không khớp regex nên chỉ có Sửa / Gửi lại / Xoá, và Gửi lại sẽ lại bị từ chối (`PatrolOfflineRules.cs:29`).
- Thấy khi dựng card: lỗi mở ca làm fail **mọi** item cùng `sessionKey`, không chỉ item đang gửi (`syncEngine.ts:219`–`:224`).
- Thấy khi dựng card: tìm ca đang mở chỉ xét 50 ca đầu `audience=self` (`syncBind.ts:319`); ca khớp theo `route` **hoặc** `routeCode` và `plannedDate` ICT.
- Thấy khi dựng card: `offline-batch` chỉ là biên nhận mock — không ghi dữ liệu (`IntegrationEndpointsController.cs:137`, comment `src/services/integration/endpoint.ts:5`). Dữ liệu thật đi qua `check-ins` / `incidents`.
- Thấy khi dựng card: nhật ký «Đã gửi» chỉ trên máy, theo user, 50 bản / 7 ngày (`syncTrack.ts:33`–`:34`) — không phải nguồn đối soát với server.
- Thấy khi dựng card: cổng khách «Đăng nhập» chỉ về `/trang-chu` (`paths.ts:3`), không mở form đăng nhập.
- Thấy khi dựng card: trang chủ offline chỉ bọc `/trang-chu` và `/cuc` (`src/index.tsx:970`–`:971`); vào URL khác lúc offline sẽ cần chunk đã preload hoặc lỗi tải.
- Thấy khi dựng card: `STATUS.md` của specs còn ghi `mfeStdRoute` `/web-rmms-offline`, route thật là `/luu-tru` (`paths.ts:2`) — **GAP-HARNESS-02** (STATUS lệch code, không sửa ở đây).
- Thấy khi dựng card: form tạo bản ghi offline nằm ở feature khác — điểm tuần `src/pages/WebRmmsMobileA/CheckInSheet.tsx` (`offlineQueue.add`), sự cố `src/pages/WebRmmsIncident/IncidentCreatePage.tsx`; sửa `QueueItemV2.body` phải khớp cả hai phía (card này không băm 2 file đó).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/OfflineQueuePage.tsx` | `65842e3d2167865dde24095681ecc380e2a02361` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/queueView.ts` | `8d681978c0f8545713c2e8396a09c9710af358b4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/paths.ts` | `c43fb91d5f13d6f9b5afafd5d4a28d7382a38394` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/WebRmmsOfflineLayout.tsx` | `a6829d9dfbb5fcb1fd058ed0986cda47eeddaed5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/aliasRedirects.tsx` | `211cfec7b71b46851829436a69a4fa9639dbeaeb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/OfflineHomeGate.tsx` | `f1e5577168e11aeaeb45c3ede55707de0033aab0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/OfflineHomePage.tsx` | `b84e0c30c95279a72764a57a61833c1d3e1bb134` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/offlineHome.ts` | `26206913b80fb81f53a8844de90a7107130d4262` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/store.ts` | `9b967468f6f54698298277b64efd25ba553637de` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/syncEngine.ts` | `1d15c9d2a8b9fb14f13b134dbf4234bff6976c26` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/syncBind.ts` | `ac0ba7fb7ea792764896afd48be0626692db9083` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/queueModel.ts` | `8b294f91f2b35036d2fff5e320b4ea1a1ee5a876` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/types.ts` | `9b9648431765a370ad5ccbd71db96acf496bbf01` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/syncTrack.ts` | `9b62ddc226e08b96f675c441c4b76ea83e84b006` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/syncLog.ts` | `9446ae01cc4e6bdda4da719640e80ab04e67979c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/ownerCleanup.ts` | `21efebdd57a348ab1bdfd181995f8e4c903e50cc` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/ownerModel.ts` | `a26161ed05ab9004d5f8455aaa7fa8d64852ec15` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/useOfflineCounts.ts` | `4527281c4878f709fb5f0fa64ebe6161627de74a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offline/preloadOfflineScreens.ts` | `62d831dd173264ab6261ef361477d366ce2f67fa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/integration/endpoint.ts` | `bd0b7a8674f2d4553d53097ea654f3f9c02f9637` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×4, 2 dòng) | `5ec4dafc9076c8625e934657b51cb70fc776e511` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×1, 1 dòng) | `34b0d2ba80661fdb91f11b3294a5980506a2c445` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×3, 25 dòng) | `1c696d8c2ced681c4a7670bd446da56af9674380` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCongTac/CommonTiles.tsx` (neo ×1, 2 dòng) | `929d7edd54ba63cc8da28fcf50faa8b22efbeef9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` (neo ×1, 2 dòng) | `53a025e17211f6be4ade8b99d6a33cc4d9d3e1bc` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectHubPage.tsx` (neo ×1, 2 dòng) | `4f7aafe7cb5d3ec81519d22f299990c63027db22` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/MeTabPage.tsx` (neo ×2, 1 dòng) | `d792382048aea7cf490b621d6c582fa7a0e43691` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsField/FieldHubPage.tsx` (neo ×1, 1 dòng) | `99774a8efb47d4a61d1d2ed0f451676db83a869c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/FieldDoorsPage.tsx` (neo ×1, 6 dòng) | `e74971636790ee2a155f7cea96dcdf83500f0d20` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×5, 4 dòng) | `780546c8058c8bc8768a95817671cd01f2a3de40` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/lookups.ts` (neo ×2, 7 dòng) | `a2b272bc5ad1c4e8de688a23f02ddf062838afc6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/camPatrol/endpoint.ts` (neo ×2, 3 dòng) | `4d261983bbe66640ec158325c48150d497787d2d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/incident/endpoint.ts` (neo ×1, 4 dòng) | `d986524dd11e30b01b4bb2f1f3b985db3c341772` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/endpoint.ts` (neo ×1, 43 dòng) | `7357b7e32231702e49fc84f2e2618cd3da5fe108` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/uploadQueue.ts` (neo ×1, 1 dòng) | `cbcb3adaf249f660952c1809239405a407e48a4f` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×4, 2 dòng) | `2cb7698442445a1d1354eeee5f3142580103b4f3` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (neo ×2, 1 dòng) | `af48b272dee377c90fc941e4a4cd8a29024a2e33` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs` (neo ×1, 2 dòng) | `1ab3fcddccf17131935f33b300cc40d74fdb8611` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolActorsController.cs` (neo ×2, 2 dòng) | `59526ddbd39ed265805b53f8bb38d6a4c30265a1` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/IntegrationEndpointsController.cs` (neo ×2, 2 dòng) | `3584ed2fcf4ee1dac1f995bedaad1b7c7d8f38a1` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs` (neo ×1, 1 dòng) | `adf0fb663780fcee73c17ab60a0bcd4c5815260a` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs` (neo ×3, 5 dòng) | `a0d78b1d72eb276223f755db78fabd83175b0bbc` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentRecordService.cs` (neo ×1, 12 dòng) | `8f2c5997a8ac74940d82add59254b606555f9443` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolOptions.cs` (neo ×1, 1 dòng) | `37215132f4e80181a2a36832c54a3c52d97e18aa` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolOfflineRules.cs` | `fa48380dd9fd8906320c6b509122ba3cc8a91710` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `c21b08dd88c07fbd3cfc634aba22fa4468b8b262` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsOffline` (13 file) · `src/services/offlineQueue` (25 file) · `src/services/offline` (6 file).

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-offline.md` |
| L2 Demo | không | — (STATUS ghi «Demo: N/A») |
| L3 Specs | có | `specs/web-rmms-offline` (STATUS `done`) · prototype `specs/web-rmms-offline/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsOffline/*` + `src/services/offlineQueue/*` + `src/services/offline/*` |
| L5 State | có | `specs/web-rmms-offline/STATUS.md` · localStorage theo user (`linm.offline.*.{userId}`) + IndexedDB `linm-rmms-photo-upload` + state module `syncBind.ts` |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Patrol/Controllers/PatrolSessionsController.cs` · `PatrolActorsController.cs` · `Domains/Incident/Controllers/IncidentsController.cs` · `ImageMarksController.cs` · `Domains/Integration/Controllers/IntegrationEndpointsController.cs` · `files/*` qua mobile BFF (không có trong repo BE này) |

**Tài liệu:** `docs/context/features/web-rmms-offline.md` · `specs/web-rmms-offline/`
