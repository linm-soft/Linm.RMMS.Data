# Harness — Trang chủ (`trang-chu`)

> schemaVersion 2 · updatedAt 2026-12-05T02:01:37Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`). Path `src/…` tương đối MFE. Không có controller BE riêng (L6 không có).
> slug `web-rmms-home` (context `docs/context/features/web-rmms-home.md` · specs `specs/web-rmms-home`) · chưa có `hangMucCode` trong `features.json`.
> Phạm vi card: route `/trang-chu` + mọi chỗ coi nó là «trang chủ» (route index, đích sau đăng nhập, back, tab Trang Chủ, URL `/m/…`). **Nội dung màn** là `PublicHomePage` dùng chung với `/cuc` — chi tiết 3 cửa và các màn con `/cuc/*` xem card [`cuc`](cuc.md); trang chủ offline xem card [`luu-tru`](luu-tru.md).
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
`/trang-chu` là đích mặc định của app web mobile: route index `/`, đích sau đăng nhập ở chế độ `default`, đích back khi màn không có cha. Từ 2026-12-02 màn này render **cùng `PublicHomePage` của Cục như `/cuc`** (nền sky, logo Cục + AI-RMMS, 3 cửa Thông tin · Hoạt động · Đường dây nóng), bọc `OfflineHomeGate` (mất mạng + có token → trang chủ offline). Khách và cán bộ đều vào được; màn không gọi API riêng. `HomePage` cũ (`WebRmmsHome`: hero, lưới ô, ví tài sản) vẫn còn trong code nhưng **không gắn route**.

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/` (index) | `<Navigate to="/trang-chu" replace />` khi không phải dev nav hoặc khi standalone — `src/index.tsx:965`–`:967` | — |
| `/trang-chu` | `OfflineHomeGate` → `CucPublicHomePage` (lazy, chunk `cuc`) — `src/index.tsx:970`, `:335`–`:337` · page `PublicHomePage` — `src/pages/WebRmmsCucPublic/PublicHomePage.tsx:20` | `SkyLayout` — `src/pages/WebRmmsCucPublic/SkyLayout.tsx:19` · cửa Thông tin — `PublicHomePage.tsx:30` · cửa Hoạt động — `:37` · cửa Đường dây nóng — `:45` · `OfflineHomePage` khi offline — `src/pages/WebRmmsOffline/OfflineHomeGate.tsx:32` |
| URL trình duyệt | v1: memory `/`, `/trang-chu` ↔ `/m/trang-chu` — `src/router/mobilePublicBase.ts:47`–`:48`, `:124`–`:125` · v2: `/trang-chu` canonical thành `/cuc`, URL `/m/v2/trang-chu` — `src/router/viewV2Paths.ts:61`, `:84`, `:111` | — |

Hằng: `paths.home` = `paths.shell` = `/trang-chu` — `src/pages/WebRmmsShell/paths.ts:1`, `:10`–`:11`; `WebRmmsHome/paths.ts:2`–`:4` (cũ). Trang 404 có nút về `/trang-chu` — `src/index.tsx:1543`.

Chrome shell trên `/trang-chu`:
- Layout sky (không header shell, không thanh sóng/tab shell; tab bar nằm trong `SkyLayout`) — `src/pages/WebRmmsCucPublic/skyChrome.ts:4`–`:7`, `src/pages/WebRmmsShell/shellHeaderPreset.ts:20`, `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:507`, `:514`; body thêm class `bodyCuc` — `WebRmmsShellLayout.tsx:429`, `:495`.
- `data-feature="trang-chu"` trên khung phone khi ở `/trang-chu` **hoặc** `/toi*` — `WebRmmsShellLayout.tsx:420`–`:424`, `:443`–`:447`. Màn con vẫn gắn `data-feature="web-rmms-layout"` — `PublicHomePage.tsx:29`.
- Tiêu đề shell «AI-RMMS» — `PublicHomePage.tsx:22`.

Back (`appBack`): `/`, `/trang-chu` và trang chủ vai là gốc → back trả về chính trang chủ vai — `src/router/appBack.ts:15`, `:252`–`:254`, `:280`–`:284`.

## 3. Luồng dữ liệu
1. Mở `/trang-chu` → **không gọi API**; `hasAccessToken()` chọn đích cửa: có token → `/cuc/thong-tin`, `/cuc/dbvn`; khách → `/dang-nhap?next=/cuc/thong-tin`, `/dang-nhap?next=/cuc/dbvn` — `PublicHomePage.tsx:23`–`:25`, `src/pages/WebRmmsCucPublic/paths.ts:3`–`:5`, `:13`–`:14`. Cửa Đường dây nóng luôn → `/cuc/duong-day-nong` — `PublicHomePage.tsx:45`.
2. Mất mạng (`useNetState() === 'offline'`) + có token → `OfflineHomePage` thay nội dung ngay trong render; có mạng lại vẫn giữ `ONLINE_HOLD_MS` (3 s) — `OfflineHomeGate.tsx:14`–`:33`, `src/pages/WebRmmsOffline/offlineHome.ts:147`. Chi tiết trang chủ offline: card `luu-tru`.
3. Dữ liệu shell (hồ sơ nhẹ, cửa sổ phiên, tổng quan thông báo) do `WebRmmsShellLayout.refreshChrome` tải cho **mọi** màn, không riêng trang chủ — `WebRmmsShellLayout.tsx:250`–`:303`.
4. Đăng nhập xong → `next` (chỉ nhận đường dưới `/cuc/`) hoặc `roleEntryPath(mode)` — `src/pages/LoginPage/LoginPage.tsx:224`–`:225`, `src/services/auth/viewRoleRules.ts:133`–`:154`. Mở `/dang-nhap` khi đã có token → về `location.state.from`, mặc định `/trang-chu` — `LoginPage.tsx:102`–`:105`, `:259`–`:261`.

State giữa màn: không có store; chỉ token + `useNetState` + `menuMode` (shell nhớ qua `rememberMenuMode` cho `roleHomePath`) — `WebRmmsShellLayout.tsx:416`–`:418`, `src/router/appHistory.ts:25`–`:32`.

## 4. Quyền & luật nghiệp vụ
- Khách và cán bộ đều xem `/trang-chu`; FE **không** kiểm permission code ở màn này — `PublicHomePage.tsx:20`–`:26`.
- Tab bar (sóng) trong `SkyLayout` chỉ hiện khi đã đăng nhập: `showSkyMenu` — `skyChrome.ts:9`–`:11`, `SkyLayout.tsx:70`–`:71`. `PublicHomePage` gọi `showSkyMenu('/cuc', signedIn)` (path cố định `/cuc`) — `PublicHomePage.tsx:28`.
- Đích «trang chủ» theo vai sau đăng nhập — `viewRoleRules.ts:133`–`:145`: `default` → `/trang-chu` · `v2`, `cuc` → `/cuc` · `tuan-duong` → `/tuan-duong` · `tuan-kiem` → `/tuan-kiem` · `quan-ly` → `/cong-tac` · `pick` → `/web-rmms-role-gate`. Back/Hủy dùng `roleHomePath()` (giống, trừ `quan-ly` → `/trang-chu`) — `appHistory.ts:25`–`:32`.
- Tab «Trang Chủ»: `to` = `/trang-chu`; vai `cuc` và `v2` → `/cuc` — `WebRmmsShellLayout.tsx:116`–`:121`, `:140`–`:143`. Sáng khi ở `/trang-chu` (hoặc `/cuc`) và tab 2 không sáng (v1); với `cuc`/`v2` theo `cucHomeOn` (không gồm `/trang-chu`) — `WebRmmsShellLayout.tsx:146`–`:153`, `:402`–`:405`, `:74`–`:85`.
- Mất mạng: shell chỉ giữ tab Trang Chủ — `WebRmmsShellLayout.tsx:386`–`:391`.
- Vai Cục (v1 `menuMode === 'cuc'`): `foreignRolePath` đẩy `/trang-chu` → `/cuc` — `viewRoleRules.ts:184`, `:193`–`:195`; nhưng shell `return` trước bước này khi `UI_PERMISSION_OFF` (đang `true`) — `WebRmmsShellLayout.tsx:381`–`:383`, `src/services/auth/uiPermission.ts:6`.
- Cửa sổ phiên không cho phép → đăng xuất + mở `/dang-nhap`; chỉ `/cuc` và `/cuc/duong-day-nong` được miễn, **`/trang-chu` không miễn** — `WebRmmsShellLayout.tsx:279`–`:285`, `:298`–`:300`.
- Luồng xác nhận tuyến xong (`/xac-nhan-tuyen` không có `cap-nhat=1`) → `navigate(paths.home)` = `/trang-chu` — `WebRmmsShellLayout.tsx:362`–`:366`.
- PWA đã cài, mở thẳng `/dang-nhap` lần đầu (chưa token, history = 1) → chèn `/m/trang-chu` phía sau để back thoát về trang chủ khách — `src/pages/LoginPage/installedLoginHistory.ts:3`, `:5`–`:27`, `LoginPage.tsx:129`–`:144`; pop về `/m/trang-chu` từ login → đồng bộ lại memory — `installedLoginHistory.ts:35`–`:39`, `src/router/MemoryRouterSync.tsx:51`–`:53`.
- `HomePage` cũ (không route) còn luật riêng: khách → `GuestHome`; ô theo mã quyền `rmms-mobile:patrol:read` / `inspect:read` / `asset:read` / `acceptanceRead` (mở hết khi `UI_PERMISSION_OFF`) — `src/pages/WebRmmsHome/HomePage.tsx:41`–`:48`, `:131`–`:135`. Chỉ dùng khi gắn lại route.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `/trang-chu` (= `/cuc`):
- Sky header (logo Cục trong khung + vạch + tên Cục + tên tiếng Anh + vạch cờ) → Stage: nền bản đồ + logo AI-RMMS → 3 DoorRow (ô màu icon · tiêu đề màu · [dòng phụ có icon khoá cho cửa Hoạt động] · chevron) → Wave → TabBar dạng sóng (chỉ khi đăng nhập).
- Offline + có token: thay cả màn bằng trang chủ offline (cây block ở card `luu-tru`).

Native-only: theo dõi trạng thái mạng để đổi trang chủ offline (giữ 3 s khi có lại) · đọc token an toàn để chọn đích cửa · deep link `/m/trang-chu` (và `/m/v2/trang-chu`) · nút back hệ thống ở trang chủ = thoát app / về trang chủ vai.

## 6. Bẫy đã biết
- Chưa có dòng `[trang-chu]` / `[*]` trong `docs/harness/LEARNINGS.md`.
- Thấy khi dựng card: `/trang-chu` và `/cuc` cùng render `PublicHomePage` — sửa trang công khai Cục là sửa trang chủ mọi vai (`src/index.tsx:970`–`:971`). Ngược lại, card `cuc` cũng băm `PublicHomePage.tsx` / `SkyLayout.tsx`.
- Thấy khi dựng card: `HomePage` (`WebRmmsHome`) **không còn route** (comment `src/index.tsx:969`); `docs/context/features/web-rmms-home.md` và `specs/web-rmms-home` vẫn mô tả màn cũ (hero, lưới 6 ô, ví, badge) — đọc code, không đọc spec. `OfflineHomePage` vẫn import `HOME_LOOKUP_STATIC` từ `WebRmmsHome/lookupStatic` (`src/pages/WebRmmsOffline/OfflineHomePage.tsx:22`) — xoá thư mục cũ sẽ vỡ trang chủ offline.
- Thấy khi dựng card: `STATUS.md` ghi `mfeStdRoute` `/web-rmms-home`, route thật `/trang-chu` — **GAP-HARNESS-02** (không sửa ở đây).
- Thấy khi dựng card: ở `/trang-chu` khung phone gắn `data-feature="trang-chu"`, nhưng màn con gắn `data-feature="web-rmms-layout"` (`PublicHomePage.tsx:29`) — selector e2e theo feature cần chọn đúng tầng.
- Thấy khi dựng card: với `menuMode` `cuc`/`v2`, tab Trang Chủ dùng `cucHomeOn` không gồm `/trang-chu` (`WebRmmsShellLayout.tsx:74`–`:85`); v2 không gặp vì canonical `/trang-chu` → `/cuc`, còn v1 vai Cục đang không bị đẩy khỏi `/trang-chu` do `UI_PERMISSION_OFF` → tab Trang Chủ có thể không sáng.
- Thấy khi dựng card: phiên bị chặn trên `/trang-chu` sẽ bật màn đăng nhập (không như `/cuc`) — `WebRmmsShellLayout.tsx:299`.

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/PublicHomePage.tsx` | `88f98fc65986e32cfc65faa44cfcda6cb825e758` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/SkyLayout.tsx` | `1e00eeefcd460d6f3dc5b49df83b7056fdfad694` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/skyChrome.ts` | `c3650502a4a414826d305b4a161e6481c27aa35e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsOffline/OfflineHomeGate.tsx` | `f1e5577168e11aeaeb45c3ede55707de0033aab0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsHome/HomePage.tsx` | `516d3c37b19584f9986db79caf48a15f0077a4c5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsHome/paths.ts` | `9d6f761edff5c179551d81570bb1357589b80699` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×3, 1 dòng) | `d5a19df54d65bb5f48b4ab3baf6d1e2663d076a9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×4, 1 dòng) | `cb864c20c8073bf68e3a49a6a5752b620f760db9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×7, 8 dòng) | `6188218726daf6b4d985412052b3ed467aaad327` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/shellHeaderPreset.ts` (neo ×1, 2 dòng) | `4bd8da45749a272f255e26e197ff6da93ab46fca` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/waveSurface.ts` (neo ×1, 1 dòng) | `6c463ea62e143ce8646102047e5371cb4d391e41` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appHistory.ts` (neo ×1, 8 dòng) | `c9afdbf5145590dfac540f12f191dc972c68f8bc` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×3, 3 dòng) | `b205266aac9e8245898ca30d6f46f2f7547076eb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/viewRoleRules.ts` (neo ×3, 13 dòng) | `34bb60e7397f44424e305927707d0b6be6af285e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/viewV2Paths.ts` (neo ×4, 1 dòng) | `9e87288e9959b34f22858eff0823f65eaa21280a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/mobilePublicBase.ts` (neo ×3, 3 dòng) | `c8cf0ee2dbdb5b2f1c5e4e62d9a4e24568ca5eb5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/LoginPage/LoginPage.tsx` (neo ×2, 4 dòng) | `b5bb0b514222b034976380c99743314b9976d759` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/LoginPage/installedLoginHistory.ts` (neo ×1, 1 dòng) | `4828e935a21432ce9ac0dc4f179090e51d819ec8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/paths.ts` (neo ×5, 1 dòng) | `9bbbd47ab5310cba614d8a9e4485be189eb60e19` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `c21b08dd88c07fbd3cfc634aba22fa4468b8b262`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsHome` (9 file — màn cũ không route). Không khai `src/pages/WebRmmsCucPublic` (thư mục của card `cuc`).

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-home.md` (mô tả `HomePage` cũ) |
| L2 Demo | không | — (STATUS ghi «demo N/A») |
| L3 Specs | có | `specs/web-rmms-home` (STATUS `done`) · prototype `specs/web-rmms-home/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCucPublic/PublicHomePage.tsx` + `SkyLayout.tsx` · `src/pages/WebRmmsOffline/OfflineHomeGate.tsx` · `src/pages/WebRmmsHome/*` (cũ, không route) |
| L5 State | có | `specs/web-rmms-home/STATUS.md` · không có store (token + net state + `menuMode`) |
| L6 API | không | màn không gọi API; dữ liệu chrome do shell tải cho mọi màn |

**Tài liệu:** `docs/context/features/web-rmms-home.md` · `specs/web-rmms-home/`
