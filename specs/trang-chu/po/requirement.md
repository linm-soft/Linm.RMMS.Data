# PO — Requirement — trang-chu (mobile hub)

| Field | Value |
|-------|-------|
| feature | `trang-chu` |
| title | [Mobile] Trang Chủ (BY-URL `/trang-chu`) |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`hub`** (PO confirm · data-analy đề xuất) |
| stack | `native_dual` |
| thisAction | **Hub Trang Chủ** only · zones `HM-00`…`HM-06` · `LAY-SUP` · **không** gộp sibling · peer pack `home` **giữ riêng** |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_4a28611b` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/trang-chu` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` |
| prior | data-analy **confirmed** · `specs/_data-analy/trang-chu-control-hint.md` · `trang-chu-bff-endpoints.md` · `trang-chu-real-data.md` · `trang-chu-action-tree.md` · contentHash `sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b` · compact `handoff/data_analy-compact.md` · **hash skip** — **cấm** re-scan demo (**GAP-PO-DEMO-RESCAN-01**) · no Excel |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T11:48:14.000Z` |
| taskId | `task_4a28611b` |

**Cấm:** gộp sibling screens (`GAP-MOB-ACT-01/02`) · invent `api/v1/home` / org-unit / FAQ API · Grid AC web / Report AC Lin* · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` / `window.alert` · watermark foot · «Có mạng» · device label «iPhone» · AC tap-cycle tín hiệu · AC reimplement kit đã map (`GAP-MOB-ACT-05`) · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · overwrite peer pack `home`.

## 1. Goal

Màn hub native dual theo web SSOT `HomePage` · BY-URL `/trang-chu`: **guest** (FAQ / privacy sheets · CTA Đăng nhập · **không** staff grid) **hoặc** **staff** (hero tên + org/signal + View chip · quick · supervise · lưới nghiệp vụ roleCaps · wallet live). App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent HomeController · `mfeStdUrl`.

**1 action = 1 feature.** Slug `trang-chu` = hub only. Sibling routes (đăng nhập · role-gate · tuần đường · vấn đề · giám sát* · tài sản · …) = enqueue `pending_confirm` — **không** implement trong pack này (`GAP-MOB-ACT-01/02`). **Không** enqueue submit (`GAP-MOB-ACT-07`). Peer P1 `#sc-home` pack `home` = **không** gộp / overwrite.

## 2. changeScope `new_page`

Native greenfield theo web `HomePage.tsx` (+ GuestHome · StaffHero · SuperviseHomeCard · paths.ts). Không bảng Current vs New (`edit_page`). SSOT visual = Design dual prototype zones `HM-*` / `LAY-SUP` (demo HTML **N/A** · hash skip). Field + API khớp CTX + data-analy — **cấm** clone Lin* grid / web dashboard Kind A–G.

## 3. DoD (đo được)

1. Dual native: **cùng** zones `HM-00`…`HM-06` + `LAY-SUP` · guest ≠ staff layout · FAQ/privacy = **local sheet** · **cấm** invent FAQ/privacy API.
2. Guest `profile.fullName` display = **Khách** · **cấm** GET `auth/profile` khi chưa phiên. Staff `.heroName` = `fullName` từ `GET auth/profile` (enrich) · **cấm** hardcode prod · **cấm** flash «Khách» khi staff đã có token.
3. Wallet/notify fail / offline: hub **vẫn mở** · toast loadError copy web «Không tải được hồ sơ hoặc thông báo. Thử lại.» · wallet placeholder «—» · **cấm** block tab Trang Chủ.
4. `orgSignal`: pill `companyId` (JWT) + SignalQuality OS · hạng **Tốt / Trung bình / Yếu / Mất mạng** · **cấm** «Có mạng» · **cấm** invent org-unit API.
5. Wallet **live** (không static demo): title từ `GET integration/road-routes/search` (pageSize=1) · count từ `GET integration/asset-types` → `totalCount` · tap → sibling `tai-san` (toast đến khi ship).
6. Notify: `GET notification/overview` prefetch trên hub · badge UI owner shell/`thong-bao` · **cấm** hardcode badge · **cấm** mở inbox trên pack này.
7. `activeView` chip (canPickRole): tap → sibling `web-rmms-role-gate` · **cấm** reimplement role-gate.
8. Tap sibling **chưa** ship → `LinmToast` **đúng nhãn VN** · **không** mở màn sibling · **không** start `pending_confirm` (`GAP-MOB-ACT-06`):

   | Control | Toast |
   |---------|-------|
   | Đăng nhập | **Đăng nhập** |
   | View chip | **Chọn vai trò** |
   | Điểm tuần / Tuần đường | **Tuần đường** |
   | Ghi sự cố | **Ghi sự cố** |
   | Giám sát tuần đường | **Giám sát tuần đường** |
   | Giám sát tuần kiểm | **Giám sát tuần kiểm** |
   | Bản đồ camera | **Bản đồ camera** |
   | Thông tin tài sản | **Thông tin tài sản** |
   | Tuần kiểm / phiếu / sổ | **Tuần kiểm** |
   | Công việc | **Công việc** |
   | Vấn đề / Giao việc | **Vấn đề** |
   | Tài sản + wallet | **Tài sản** |
   | Lưu trữ | **Lưu trữ** |
   | Công tác nghiệm thu | **Nghiệm thu** |

9. roleCaps / menuMode: ẩn/hiện quick · supervise · grid theo enrich — **cấm** hardcode full grid mọi role.
10. **Cấm** ship foot watermark · **cấm** device chrome label.
11. Kit map (Design verify dual · Dev **cấm** raw grid): `LinmStatusCapsule` / `LinmNetSignalMark` · `LinmLargeTitle` · `LinmPrimaryButton` · `LinmQuickActions` / `LinmQuickItem` · `LinmHomeTile` / `LinmHomeGrid` · `LinmSectionLabel` · `LinmWalletCard` · `LinmTabBar` · `LinmToast` · sheet kit FAQ. Thiếu kit → `kit_missing_confirm` — **cấm** `kit_skip`.
12. App chỉ `{BffPrefix}` · token Keychain / Encrypted · **cấm** biết Auth `:5001` / RMMS `:5101`.
13. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
14. QA (role sau): Maestro slug `trang-chu` only · live sim 6.9" + emulator · store PNG `qa/store/trang-chu` · **cấm** test sibling in-scope · **cấm** `yarn e2e-qa` web.
15. BE align: **không** endpoint mới — reuse Auth enrich + notification/integration proxy. Step 4b **N/A**. **Cấm** `HomeController` / `TrangChuController` / `api/v1/home`.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/trang-chu.md` | hub · BY-URL |
| DEM-01 | **N/A** (packKind hub · web zones `HM-*` / `LAY-SUP` · hash skip) | — |
| DEM-02 | Design sau: `specs/trang-chu/ui/prototype/{ios,android}/index.html` | dual prototype |
| MAP | `docs/html-to-native-map.md` | kit map |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `/trang-chu` | SSOT URL |
| URL-MAP | `specs/_web-mobile-to-native/URL-MAP.md` · `HomePage` | API map |
| WEB | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsHome/HomePage.tsx` | web SSOT |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/trang-chu-control-hint.md` | controlHint + § Tab |
| DA-02 | `specs/_data-analy/trang-chu-bff-endpoints.md` | BFF |
| DA-03 | `specs/_data-analy/trang-chu-real-data.md` | §A+§B PASS |
| DA-04 | `specs/_data-analy/trang-chu-action-tree.md` | 1 hub + siblings enqueue |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `mobile-bff/api/v1` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP — **cấm ERP.*** |
| PEER | pack `home` | **không** overwrite |

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §B. UNCLEAR field = **none**.

| Field | VN | controlHint | Required | Kit (iOS+Android cùng turn) | Notes |
|-------|----|-------------|----------|------------------------------|-------|
| orgSignal | companyId · tín hiệu | Text + SignalQuality | * | `LinmStatusCapsule` / `LinmNetSignalMark` | JWT + OS · **cấm** «Có mạng» |
| profile.fullName | Họ tên / Khách | Text display / LargeTitle | * | `LinmLargeTitle` | GET `auth/profile` · guest «Khách» |
| activeView | View chip | Chip nav | canPickRole | chrome chip | → `web-rmms-role-gate` |
| guestFaq | Câu hỏi thường gặp | Sheet + Search | guest | sheet kit · `LinmSearchGlyph` | `#sc-faq` · static · **cấm** API |
| guestPrivacy | Chính sách quyền riêng tư | Sheet static | guest | sheet kit | **cấm** invent HTTPS |
| guestLoginCta | Đăng nhập | Button | guest | `LinmPrimaryButton` | → `dang-nhap` |
| qaPatrolPoint | Điểm tuần | QuickItem | showPatrol | `LinmQuickItem` | → `tuan-duong` · sub Ghim… |
| qaIncidentNew | Ghi sự cố | QuickItem | showPatrol | `LinmQuickItem` | → `van-de-moi` |
| superviseRoad | Giám sát tuần đường | HomeTile/Card | quan-ly / tuan-kiem | card / `LinmHomeTile` | → `giam-sat-tuan-duong` / `giam-sat-tk-gs-td` |
| superviseInspect | Giám sát tuần kiểm | HomeTile/Card | quan-ly / tuan-kiem | card / `LinmHomeTile` | → `giam-sat-tuan-kiem` |
| sectionLabel | Nghiệp vụ thường dùng | SectionLabel | staff | `LinmSectionLabel` | không route |
| gridCameraMap | Bản đồ camera | HomeTile | showHat | `LinmHomeTile` `#i-camera` `#0C84C0` | → `giam-sat-ban-do-camera` |
| gridAssetDash | Thông tin tài sản | HomeTile | showHat | `LinmHomeTile` `#i-cube` `#086A9A` | → `giam-sat-tai-san` |
| gridPatrolMap | Tuần đường | HomeTile | showPatrol | `LinmHomeTile` | cùng slug `tuan-duong` |
| gridTuanKiem | Tuần kiểm | HomeTile | showInspect | `LinmHomeTile` | → `tuan-kiem` |
| gridInspectFindings | Phiếu phát hiện | HomeTile | showInspect | `LinmHomeTile` | cùng `tuan-kiem` `?group=hu-hong` |
| gridInspectBook | Sổ nhật ký | HomeTile | showInspect | `LinmHomeTile` | cùng `tuan-kiem` `?group=nhat-ky` |
| gridWork | Công việc | HomeTile | showWork | `LinmHomeTile` | → `cong-viec` |
| gridIncident | Vấn đề | HomeTile | showIncident | `LinmHomeTile` | → `van-de` |
| gridAsset | Tài sản | HomeTile | showAsset | `LinmHomeTile` | → `tai-san` |
| gridOffline | Lưu trữ | HomeTile | showAsset | `LinmHomeTile` | → `luu-tru` |
| gridNghiemThu | Công tác nghiệm thu | HomeTile | showAccept | `LinmHomeTile` | → `nghiem-thu` |
| gridAssign | Giao việc | HomeTile | showHat | `LinmHomeTile` | cùng slug `van-de` |
| walletAsset | Hồ sơ tài sản | WalletCard | showAsset | `LinmWalletCard` | live routes + asset-types · → `tai-san` |
| foot | Phiên bản… | **Ẩn production** | | — | watermark — **cấm** ship |
| tabHome | Trang Chủ | Tab | * | `LinmTabBar` | `shell-tabs` `shared_kit` · **không** enqueue |

### § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Shell tab Trang Chủ | chrome `shell-tabs` | **không** enqueue |
| — | In-page tabs | `tabs: none` | 1 surface scroll hub |

Toast / banner → `LinmToast`. **Cấm** AC implement raw khi kit đã map.

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. SSOT: DA-02.

| Action | Method | Path | In slug `trang-chu`? |
|--------|--------|------|----------------------|
| Tên / roleCaps | GET | `auth/profile` | **yes** — Auth NuGet + enrich |
| Prefetch notify | GET | `notification/overview` | **yes** — proxy · badge UI ≠ hub |
| Wallet title | GET | `integration/road-routes/search` | **yes** — pageSize=1 |
| Wallet count | GET | `integration/asset-types` | **yes** — `totalCount` |
| Org pill | — | JWT `companyId` | **yes** display · **cấm** invent API |
| Signal | — | OS net | **yes** |
| Guest FAQ/privacy | — | local static | **yes** · **không** BFF |
| Sibling tiles | — | theo sibling | **no** — **cấm** gọi turn hub |
| Inbox | GET | `notification/inbox` | **no** — `thong-bao` |
| PUT profile / logout | — | `auth/*` | **no** — sibling |

## 7. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | data-analy `hub` | **Confirm `hub`.** ≠ `dashboard`. **Cấm** Grid/Report AC. |
| peer `home` | P1 `#sc-home` | **Giữ riêng** — **không** overwrite / merge inventory. |
| Wallet live vs static | web HomePage live | **Live** routes + asset-types (§B). Placeholder «—» khi fail. |
| Tap sibling | analy → PO | **Toast nhãn** đến khi sibling Approve + implement. TL **không** giả màn. |
| FAQ/privacy HTTPS | Store | Body static local · **cấm** invent URL · GAP-PO-STORE-01 **N/A** (không signup). |
| Kit | map dual đề xuất | Design verify · thiếu → `kit_missing_confirm` · **cấm** Dev raw. |
| `shared_kit` tab | shell-tabs | **Không** enqueue · **không** AC reimplement `LinmTabBar`. |
| Siblings enqueue | action-tree | `pending_confirm` — **không** start (`GAP-MOB-ACT-06`). |
| Cluster path | `specs/trang-chu/_data-analy/` | **N/A.** SSOT = `specs/_data-analy/trang-chu-*`. |
| Hash skip | contentHash match · status=done | **Không** re-scan demo / crawl CTX. |

UNCLEAR field = **none** — không AskQuestion field.

## 8. Screens (REQUIRED)

| Surface | Demo / zone | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Hub Trang Chủ | `HM-00`…`HM-06` · `LAY-SUP` · guest `#sc-faq` / privacy | **Hub** (scroll · không Modal form) | none | Display profile/org/signal · roleCaps filter · wallet/notify bind · tap chrome/tiles theo §3 | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: màn sibling BY-URL · submit/Lưu · watermark foot · peer `#sc-home` pack `home`.

Cùng route 2 chỗ (quick+tile / tile+wallet / findings+book) = **một** slug sibling — Design nhiều control, **một** route owner.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator / `LinmTabBar`.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Hub **mở** · toast loadError · wallet «—» · **cấm** full-screen block |
| AC-D-02 | GPS deny | **N/A** — hub không GPS |
| AC-D-03 | Leave dirty | **N/A** — không form |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · mọi phản hồi = `LinmToast` |
| AC-D-05 | Keyboard | Guest FAQ search only · field ≥16 · label/tab 13 · **cấm** M3 raw TextField nếu kit map |
| AC-D-06 | Safe area | Hero + grid + wallet + tab không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **Tốt / Trung bình / Yếu / Mất mạng** · bind OS · **cấm** «Có mạng» · **cấm** tap-cycle |
| AC-D-09 | Token | GET profile Bearer Keychain / Encrypted · chỉ `{BffPrefix}` |
| AC-D-10 | Tab / swipe | Tab Trang Chủ → hub · `LinmTabBar` · **cấm** raw `TabView` / M3 `NavigationBar` |
| AC-D-11 | Camera / push / map | **N/A** trên hub (siblings) |
| AC-F-01 | Guest | GuestHome only · FAQ/privacy/login · **không** staff grid |
| AC-F-02 | Staff OK | `.heroName` = fullName · tiles theo roleCaps |
| AC-F-03 | Wallet/notify fail | toast · placeholder · **không** chặn hub |
| AC-F-04 | Sibling tap | Toast nhãn §3.8 · **cấm** push sibling |
| AC-F-05 | Watermark | **Cấm** foot ship |
| AC-F-06 | Dual parity | iOS + Android cùng copy + zones · **cấm** lệch chrome (`GAP-MOB-ALIGN-01`) |
| AC-F-07 | Typography | label/tab 13 · field ≥16 (`typography-analy-qa`) |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| Profile / wallet / notify fail | `LinmToast` loadError · **cấm** native alert (`GAP-PO-LEAVE-01`) |
| Sibling tap | Toast in-app |
| Success profile | Cập nhật hero · không toast bắt buộc |

## 11. Out of scope (this pack)

- Mọi sibling BY-URL (kể `dang-nhap` · `web-rmms-role-gate` · `tuan-duong` · `van-de*` · `giam-sat*` · `tai-san` · `luu-tru` · `nghiem-thu` · `thong-bao`)
- Peer pack `home` / `#sc-home`
- Invent `GET home` / org-unit / FAQ API / HomeController
- Web KPI dashboard · Lin* list · Kind A–G · Grid/Report AC
- Watermark / device label / proto-click tín hiệu
- GPS / camera / map / biometric request trên hub
- Start siblings `pending_confirm`
- ERP.* · `mfeStdUrl` · Step 4b migration

## 12. KPI

Trang Chủ = launcher hiện trường BY-URL: guest onboarding + staff hub roleCaps + wallet live. DoD = mở hub = data thật profile/wallet · **không** omni-implement sibling trong 1 slug.

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `trang-chu` / **`hub`** (confirmed) |
| phase_from / phase_to | po **confirmed** → design pending |
| STATUS | `specs/trang-chu/STATUS.md` |
| Context / Demo / DI | CTX-01 · DEM **N/A** (zones HM-*/LAY-SUP) · no Excel |
| controlHint / UNCLEAR | §5 · none |
| Screens / Pattern / `devSlash` | Hub HM-* · `/agent-dev-ios` + `/agent-dev-android` |
| Grid AC / Report AC | **N/A** — hub |
| Leave | N/A dirty · toast fail |
| peerStdUrl / reviewUrl | **cấm** `mfeStdUrl` · Design mở dual `file://…/prototype/{ios,android}/index.html` + reviewUrl **cả hai** |
| ux-analy | `/mobile-ui-ux-analy` → `ui/ux-analy.md` **REQUIRED** trước `design_confirm` |
| Kit | map §5 · verify dual · thiếu → `kit_missing_confirm` |
| BFF | DA-02 · 4 GET in-slug |
| real-data | DA-03 §A+§B PASS |
| Open questions | §7 đã chốt — Design **không** vẽ org API · **không** foot · **không** merge `home` |
| Next AskQuestion | autoApprove=ON — `design_confirm` khi Design xong **cả hai** mock + ux-analy |
| Next slash | `/agent-design-mobile` |
| Chain this turn | **không** (roleOnly=po) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** start:std / mfeStdUrl |

Design: HIG + Material · copy VN dual · zones HM-* / LAY-SUP · signal 4 hạng · **cấm** skin Ministry · **cấm** «Có mạng».

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T11:48:14.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
