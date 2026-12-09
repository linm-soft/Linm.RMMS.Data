# Harness — Hoạt động (hub theo vai) (`cong-tac`)

> schemaVersion 2 · updatedAt 2026-12-02T18:21:02Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`feat/osm-route-mapref`) · BE = `Linm.RMMS.WebService` (`feat/osm-route-mapref`). Path `src/…` · `docs/plan/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-hub-hoat-dong` · hạng mục Hợp đồng `04` (Tuần đường / tuần kiểm). Spec: `docs/plan/hub-hoat-dong/ux-design.md` (§9 = trạng thái đã implement) + `plan.md`. Prototype phương án B: `claude.ai/artifact/FPXAAfvkpboBSYC7ncryLm`.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
Hub «Hoạt động» `/cong-tac` là **tab 2 thanh đáy** của web mobile RMMS: mỗi vai một tab (Tuần đường · Tuần kiểm · Quản lý), chỉ hiện vai user có, mở sẵn vai mặc định hoặc `?vai=td|tk|ql`. Tab TD / TK tái dùng thân hub cũ (`layout="role-tab"`); tab QL gồm Nhân sự ca hôm nay, Sổ cần tôi ký (Mẫu 2 · 1 · 3 · 8), Đã xử lý, Giám sát. Nhóm «Chung» (Lưu trữ · Chấm công) nằm dưới mọi tab.
Hub cũ `/tuan-duong`, `/tuan-kiem`, `/cuc/tuan/*` **vẫn chạy** (Top 17 #16) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:128`.

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/cong-tac` — `src/index.tsx:1419` (lazy `src/index.tsx:38`) · hằng `CONG_TAC_PATH` `src/pages/WebRmmsCongTac/roleTabs.ts:35` | `CongTacPage` — `src/pages/WebRmmsCongTac/CongTacPage.tsx:23` (trong `WebRmmsMobileALayout`) | `RoleTabBar` — `src/pages/WebRmmsCongTac/RoleTabBar.tsx:9` · `PatrolHubPage layout="role-tab"` — `src/pages/WebRmmsCongTac/CongTacPage.tsx:63` · `InspectHubPage layout="role-tab" managerTab` — `src/pages/WebRmmsCongTac/CongTacPage.tsx:68` · `ManagerTabPanel` — `src/pages/WebRmmsCongTac/CongTacPage.tsx:73` · `CommonTiles` — `src/pages/WebRmmsCongTac/CongTacPage.tsx:76` |

Lối vào:
- Tab 2 thanh đáy `tabField` → `/cong-tac` cho mọi mode trừ `pick` / `cuc` — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:152`, `:156`, `:157`.
- Vai Quản lý: `roleEntryPath('quan-ly')` = `/cong-tac` — `src/services/auth/viewRoleRules.ts:129`. Hub cũ `/quan-ly` → `RetiredRedirect` `/cuc/tuan/tuan-duong` — `src/index.tsx:1493`.

### Tab vai
| Hàm | Luật | Dẫn chứng |
|-----|------|-----------|
| `hubRoleTabs(caps, staff)` | `td` khi `tuanDuong` \| mode `quan-ly` \| role `cuc`; `tk` khi `tuanKiem` \| `quan-ly` \| `cuc`; `ql` khi `staff` \| `quan-ly`; thứ tự td · tk · ql; rỗng → `['td']` | `src/pages/WebRmmsCongTac/roleTabs.ts:39` |
| `seesStaff(profile)` | `rmms-mobile:supervise:read` \| `isManager` \| `isDeclaredManager` \| `viewAllSystem/Org/Khu/VanPhong` | `src/pages/WebRmmsCongTac/roleTabs.ts:14` |
| `defaultRoleTab(tabs, caps, ?vai)` | `?vai=` có trong tabs → dùng; không thì tab theo menu mode (`tuan-duong`→td, `tuan-kiem`→tk, `quan-ly`→ql); không thì tab đầu | `src/pages/WebRmmsCongTac/roleTabs.ts:54` |
| `fieldTabSpec(tabs)` | tên tab 2 thanh đáy: chỉ `td` → «Tuần đường» (icon `mappin`); chỉ `tk` → «Tuần kiểm» (`clipboard`); ≥ 2 tab → «Hoạt động» (`mappin`) | `src/pages/WebRmmsCongTac/roleTabs.ts:68` · nhãn `src/services/shell/lookupStatic.ts:113`, `:114`, `:117` · dùng ở `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:401` |
| `fieldTabOn(path)` | tab 2 sáng trên `/cong-tac`, `/tuan-duong`, `/tuan-kiem`, `/phat-hien`, `/cuc/tuan/tuan-duong`, `/cuc/tuan/tuan-kiem`, `/quan-ly`, `/giam-sat`, `/nghiem-thu` (+ con) | `src/pages/WebRmmsCongTac/roleTabs.ts:84`, `:96` · `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:410` |

Test thuần: `src/pages/WebRmmsCongTac/roleTabs.test.ts:17`–`:44` (5 tổ hợp vai, `?vai=`, `fieldTabSpec`, `fieldTabOn`).

### Mục từng tab (hoạt động → báo cáo)
**Tab Tuần đường** (`PatrolHubPage`, `roleTab=true` — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:83`):
- «Hoạt động tuần đường»: thẻ ca (Vào ca · nút «Sự cố của ca» → `/van-de?sessionId=` chỉ ở role-tab — `:466`, đường dẫn `src/pages/WebRmmsCongTac/roleTabs.ts:79`) · «Mở ca» — `:495` · «Ghi điểm tuần» — `:347` · «Ghi nhận hư hỏng» → `/phan-anh` — `:358`. Không có tab con Ca của tôi / Nhân sự (`staffTab = staffAllowed && !roleTab`).
- «Báo cáo»: «Danh sách sự cố» **ẩn** ở role-tab — `:575`; «Nhật ký tuần đường» → `/tuan-duong/nhat-ky-tuan`, dòng phụ «Mẫu 2 · sổ của tôi theo ngày · ca» — `:595`, `:605`.
- «Bản đồ»: «Bản đồ ca / tuần đường» → `/tuan-duong/ban-do` — `:618`.
- «Khác»: chỉ «Thu thập camera» → `/camera-tuan` — `:667`; Lưu trữ · Chấm công · Giám sát ẩn ở role-tab (`:634`, `:679`, `:696`).

**Tab Tuần kiểm** (`InspectHubPage`, `src/pages/WebRmmsMobileA/InspectHubPage.tsx:62`):
- Hoạt động: «Ghi điểm tuần» — `:239` · «Tạm dừng» — `:253`.
- «Báo cáo»: Sổ phát hiện → `/tuan-kiem/phat-hien` — `:453` · Nhật ký tuần kiểm (dòng phụ «Mẫu 1 · theo ngày · đợt · xuất file») — `:461`, `:465` · Biên bản → `/bien-ban` — `:471` · Tần suất → `/tan-suat` — `:479`.
- «Bản đồ»: Bản đồ đợt tuần kiểm — `:491`.
- «Giám sát» (chỉ khi **không** có tab QL — `:500`): «Ký nhật ký tuần đường» (Mẫu 2) — `:506`, `:513` · «Sổ đã ký» — `:525`. Nhóm «Khác» ẩn ở role-tab — `:535`.

**Tab Quản lý** (`ManagerTabPanel` — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:70`):
- «Nhân sự ca hôm nay»: pill Tuần đường / Tuần kiểm + `StaffSessionsPanel compact` (ẩn ô tìm/lọc và tóm tắt ca — `src/pages/WebRmmsMobileA/StaffSessionsPanel.tsx:225`, `:254`) → mở `/tuan-duong/{id}` hoặc `/tuan-kiem/{id}` — `ManagerTabPanel.tsx:116`–`:134`.
- «Sổ cần tôi ký» (pill Hôm nay / Tuần này, số chờ từng sổ) — `ManagerTabPanel.tsx:96`–`:101`, `:138`:
  | Sổ (Cục 08/2026) | Nhãn · icon | Đích | Số |
  |---|---|---|---|
  | Mẫu 2 — Nhật ký tuần đường | «Ký nhật ký tuần đường» · `sign` | `/tuan-duong/so-sach/nhat-ky-ky?range=` | `journal` |
  | Mẫu 1 — Nhật ký tuần kiểm | «Ký nhật ký tuần kiểm» · `sign` · «Mẫu 1 · nhận xét · kết quả thực hiện» | `/tuan-kiem/so-sach/yeu-cau` | `findingsOpen` |
  | Mẫu 3 | «Sổ trực BĐGT, trực chốt, xử lý sự cố» · `warning` | `/tuan-duong/so-sach/so-truc?range=` | `duty` |
  | Mẫu 8 | «Sổ theo dõi kết quả BDTX» · `file` | `/tuan-kiem/so-sach/ket-qua-bdtx?range=` | `book` |
  Nhãn: `src/pages/WebRmmsQuanLy/lookupStatic.ts:15`, `:18`–`:24`; đường dẫn `hubBook` — `src/pages/WebRmmsQuanLy/paths.ts:19`, `:37`; route — `src/index.tsx:1482`–`:1485`. Chỉ 2 dòng «Ký …» dùng icon `sign`.
- «Đã xử lý»: Sổ đã ký → `/giam-sat/so-da-ky` · Công tác nghiệm thu → `/nghiem-thu` — `ManagerTabPanel.tsx:102`–`:107`.
- «Giám sát»: Giám sát tuần đường `/giam-sat/tuan-duong` · Giám sát tuần kiểm `/giam-sat/tuan-kiem` · Bản đồ camera `/giam-sat/ban-do-camera` — `ManagerTabPanel.tsx:108`–`:112`, `src/pages/WebRmmsQuanLy/paths.ts:4`.

**Nhóm Chung** (dưới mọi tab — `src/pages/WebRmmsCongTac/CommonTiles.tsx:13`): Lưu trữ → `/luu-tru` (số chờ / lỗi đồng bộ) — `:29` · Chấm công → `/cham-cong` — `:49`.

## 3. Luồng dữ liệu
Base FE: mobile BFF; BE route SSOT dưới `api/v1/`.

1. Mở màn → `useRoleGateProfile` → `hubRoleTabs` / `defaultRoleTab` / `fieldTabSpec` — `src/pages/WebRmmsCongTac/CongTacPage.tsx:24`–`:28`. Đang tải hồ sơ → skeleton — `:41`.
2. Có tab QL → **một lần** `useQlTodoCounts('today')` cho cả chấm vàng trên tab và tab QL — `CongTacPage.tsx:32`, `:58`; tổng `qlTodoTotal` — `src/pages/WebRmmsQuanLy/qlData.ts:101`. Song song 5 lời gọi, lỗi từng cái → `null` («—») — `src/pages/WebRmmsQuanLy/useQlTodoCounts.ts:27`–`:33`:
   - `GET api/v1/patrol/check-ins` (patrolType Tuần đường, gom ca chưa ký) — `src/pages/WebRmmsSupervise/superviseCheckIns.ts:341`, `src/services/patrol/endpoint.ts:317` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolCheckInsController.cs:12`, `:23`.
   - `GET api/v1/patrol/findings/open?state=open|overdue` — `src/services/quanLy/endpoint.ts:75`, `:80` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFindingsController.cs:15`, `:51`.
   - `GET api/v1/patrol/duty-shifts?status=pending` — `src/services/quanLy/endpoint.ts:87` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolDutyShiftsController.cs:14`, `:24`.
   - `GET api/v1/maintenance/work-orders?status=done&bookRecorded=0` — `src/services/quanLy/endpoint.ts:109` · BE `api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/WorkOrdersController.cs:14`, `:25`.
3. Tab QL đổi «Tuần này» → `useQlTodoCounts('week')` riêng — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:80`.
4. Tab TD: `GET api/v1/patrol/sessions?audience=self` — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:153`. Tab TK: `GET …?status=Đang tuần&patrolType=Tuần kiểm&audience=self` — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:120`. BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:15`, `:30`.
5. Tab QL Nhân sự: `GET api/v1/patrol/sessions?audience=staff&patrolType=…&fromDate=&toDate=` — `src/pages/WebRmmsMobileA/StaffSessionsPanel.tsx:146`.

State giữa màn: không có store. `?vai=` trong URL (`setSearchParams … replace`) — `CongTacPage.tsx:38`; `visited[]` giữ tab đã mở ở DOM (`hidden`, không unmount → đổi tab không tải lại) — `CongTacPage.tsx:33`, `:62`.

## 4. Quyền & luật nghiệp vụ
- Tab vai: xem bảng §2 (`hubRoleTabs` · `seesStaff`). Thanh tab vai chỉ hiện khi ≥ 2 tab — `src/pages/WebRmmsCongTac/CongTacPage.tsx:57`.
- Có tab QL → `InspectHubPage` ẩn nhóm Giám sát (Ký nhật ký tuần đường + Sổ đã ký chỉ ở QL) — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:500`.
- «Công tác nghiệm thu» hiện khi `UI_PERMISSION_OFF` hoặc `rmms-mobile:acceptance:read` — `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx:94`, mã `src/services/auth/rmmsMobilePerm.ts:20`.
- Chuyển hướng vai (`foreignRolePath`): mở sổ `…/so-sach/*` của cả hai hub và ca nhân sự loại kia khi `staff`; vai Quản lý chỉ bị đẩy `/tuan-duong`, `/tuan-kiem` (gốc) về `/cong-tac` — `src/services/auth/viewRoleRules.ts:170`. **Đang không chạy**: `UI_PERMISSION_OFF = true` — `src/services/auth/uiPermission.ts:6`, chặn ở `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:394`.
- BE: đọc sổ chưa gắn permission attribute (TODO) — `PatrolFindingsController.cs:50`, `PatrolCheckInsController.cs:22`, `WorkOrdersController.cs:24`. Ký sổ trực cần `rmms-mobile:book:sign` (ghi chú) — `PatrolDutyShiftsController.cs:11`.
- **Gap quyền:** gói Tuần kiểm thiếu `rmms-mobile:supervise:read` + `book:sign` — UI mở nhờ `UI_PERMISSION_OFF`, API vẫn chặn — `docs/plan/cuc-layout-menu/menu-inventory.md:233`, `docs/plan/hub-hoat-dong/ux-design.md:94`. Mã FE: `src/services/auth/rmmsMobilePerm.ts:23`, `:28`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `CongTacPage`:
- TopBar (tiêu đề = tên tab 2) → RoleTabBar (tab gạch chân, chấm vàng tab QL) → thân tab đang chọn (giữ tab đã mở) → section «Chung» lưới 2 ô.
- Thân TD: thẻ ca + 2 nút lớn (Ghi điểm tuần · Ghi nhận hư hỏng) → nhóm Báo cáo / Bản đồ / Khác (list row).
- Thân TK: thẻ đợt + 2 nút (Ghi điểm tuần · Tạm dừng) → Báo cáo (4 row) → Bản đồ → Giám sát (khi không có tab QL).
- Thân QL: card [Pills TD/TK + list nhân sự compact] → header «Sổ cần tôi ký» + Pills Hôm nay/Tuần này + 4 row có số → «Đã xử lý» → «Giám sát» (3 row).

Native-only: GPS một lần khi «Ghi điểm tuần» ở tab TD (nằm trong `PatrolHubPage`, không phải code riêng của hub). Camera, offline queue: chỉ lối vào (Thu thập camera, Lưu trữ).

## 6. Bẫy đã biết
Chưa có dòng `[cong-tac]` trong `docs/harness/LEARNINGS.md`. Dòng chung `[*]`: chưa có.
- Chưa kiểm tay đủ tổ hợp vai trên trình duyệt — `docs/plan/hub-hoat-dong/ux-design.md` §9.
- `PatrolHubPage` / `InspectHubPage` dùng chung cho hub cũ — sửa phải giữ nhánh `layout='hub'` (hub cũ vẫn chạy).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsCongTac/CongTacPage.tsx` | `110b1935a4a265bfb538af17699ed5da326727be` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsCongTac/RoleTabBar.tsx` | `0285412b5daa40ec1cde48eb00ecdd5a43e3f134` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsCongTac/CommonTiles.tsx` | `bddcb63dbd1eca75f28fdca9982b8a79a77d4d70` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsCongTac/ManagerTabPanel.tsx` | `7e6665c570ab57122402294b3b0d5e5ba0931772` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsCongTac/roleTabs.ts` | `f9546a5bb655e00e8034b1a55efd0db8a66b273e` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsCongTac/roleTabs.test.ts` | `c9c74df2a707bc5e593612e52b2b14a3795365f0` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsQuanLy/useQlTodoCounts.ts` | `848e39a5f84f75a942ce50826009b1f2294d5027` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `docs/plan/hub-hoat-dong/ux-design.md` | `055f52ac6511e25add6751b084398d415f2210fd` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `docs/plan/hub-hoat-dong/plan.md` | `cc4a96c8ca52ce9e561dfd57fe146df4e1ad134b` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/index.tsx` (neo ×2, 1 dòng) | `285c4aa51b0be79b2228954a962e19b2fdc2b3de` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×4, 30 dòng) | `4cd362c652724977fa84fbb95185a39ff5d93749` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/services/auth/viewRoleRules.ts` (neo ×2, 30 dòng) | `992d1571203fbda79fef51d9d28dbb300d0eb6c8` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/services/auth/uiPermission.ts` (neo ×1, 1 dòng) | `212f38cc2b1091b3b9cc724808218e1ce8a8f96f` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/services/auth/rmmsMobilePerm.ts` (neo ×3, 1 dòng) | `d6927ef38b58a1ff8bff10752b3ef57d21a6c03a` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/services/shell/lookupStatic.ts` (neo ×3, 1 dòng) | `1eb7f24836edb98213e7703592fe43ab31acace8` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` (neo ×9, 3 dòng) | `97d86f8012d3535c9c2c38b6f8393a1e38046701` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsMobileA/InspectHubPage.tsx` (neo ×11, 3 dòng) | `de6480d18932ba8a3cddbd5a73e315a3cbd80b71` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsMobileA/StaffSessionsPanel.tsx` (neo ×5, 16 dòng) | `601d6b8562093be1f37d8a7f7b294284552ea4bd` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsQuanLy/qlData.ts` (neo ×2, 15 dòng) | `b60d9a4e19180022c4aae58d91ef045aa43038dd` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsQuanLy/paths.ts` (neo ×3, 13 dòng) | `17c287e00855f04a59f5dc3413536e6fd060bdf7` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsQuanLy/lookupStatic.ts` (neo ×17, 1 dòng) | `343245920f0f5d0bd543897e78c0c94d135a28ab` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsQuanLy/QlTodoPanel.tsx` (neo ×1, 3 dòng) | `5936ee22cf5038716ec11c8418b8cb12a67536e0` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/services/quanLy/endpoint.ts` (neo ×4, 8 dòng) | `72b945f0cd229da33c74ca1586e6d07165dc482a` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsSupervise/superviseCheckIns.ts` (neo ×1, 30 dòng) | `d6aa49948136059ffe90e86594fa80414e64ce1c` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/services/patrol/endpoint.ts` (neo ×3, 1 dòng) | `43cbced76f52586c637e389f7e6cd6d37edcf951` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsMobileA/paths.ts` (neo ×6, 1 dòng) | `7ff7530f2396d347f52353bbe80208f344c22b9f` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `src/pages/WebRmmsShell/paths.ts` (neo ×4, 1 dòng) | `42ecfd2f67afda0d4a359a35acf1986d8c64db0b` |
| `Linm.Web.RMMS.Mobile` | `feat/osm-route-mapref` | `docs/plan/cuc-layout-menu/menu-inventory.md` (neo ×1, 1 dòng) | `585882e47701d7b1fb630fba65daed768aef37d0` |
| `Linm.RMMS.WebService` | `feat/osm-route-mapref` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×1, 2 dòng) | `05052aa8ce63160e8997cda3b9456cb5a58fd8c1` |
| `Linm.RMMS.WebService` | `feat/osm-route-mapref` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFindingsController.cs` (neo ×2, 2 dòng) | `bb5d5d0903708b70d5ab675441a7be79b5f2a9f9` |
| `Linm.RMMS.WebService` | `feat/osm-route-mapref` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolDutyShiftsController.cs` (neo ×2, 4 dòng) | `3f772a900375462d61636485b328e06f7dbd8a8e` |
| `Linm.RMMS.WebService` | `feat/osm-route-mapref` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolCheckInsController.cs` (neo ×1, 1 dòng) | `1b554a04cf044b0c4aa862960305d26391a8e2c0` |
| `Linm.RMMS.WebService` | `feat/osm-route-mapref` | `api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/WorkOrdersController.cs` (neo ×1, 1 dòng) | `1ffaf14055a54538359b6fe1627bb69349a41dde` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `4918fe02ef88220e5bc13d9cd61fc5a8236fcfc5` · `Linm.RMMS.WebService` @ `2ba6f3d4df413ecdb9bea803d68a18a6af5180de`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCongTac` (7 file)

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-hub-hoat-dong.md` |
| L2 Demo | không | — (prototype ở artifact `claude.ai/artifact/FPXAAfvkpboBSYC7ncryLm`) |
| L3 Specs | có | `Linm.Web.RMMS.Mobile/docs/plan/hub-hoat-dong` (ux-design §9 = đã implement) · không có `specs/` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCongTac/` + `src/pages/WebRmmsMobileA/{PatrolHubPage,InspectHubPage}.tsx` |
| L5 State | có | không có STATUS.md · không có store (URL `?vai=` + state component) |
| L6 API | có | `Linm.RMMS.WebService` `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/` · `Domains/Maintenance/Controllers/WorkOrdersController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-hub-hoat-dong.md` · `docs/tinh-nang/04-patrol/` · `ky-hop-bo/2026-11-06-trao-doi-rmms/tinh-nang/04-patrol/` · `rag_index.py feature patrol`
