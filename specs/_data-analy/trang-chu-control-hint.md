# Control hint — trang-chu (mobile hub · `/trang-chu`)

| | |
|---|---|
| feature | `trang-chu` |
| kind | `hub` |
| packKind đề xuất | `hub` (tab Trang Chủ · BY-URL · **cấm** Lin* list / Kind A–G · **≠** `dashboard`) |
| changeScope | `new_page` (native greenfield · web `HomePage` SSOT) |
| demo | **N/A** · zone web `HM-*` / `LAY-SUP` |
| ctx | `docs/context/features/trang-chu.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsHome/HomePage.tsx` (+ GuestHome · StaffHero · SuperviseHomeCard · paths.ts) |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/trang-chu` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `HomePage` · GET overview · road-routes/search · asset-types |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T11:43:32.000Z` |
| thisAction | **Hub Trang Chủ** only · children enqueue `pending_confirm` |
| taskId | `task_f20fca47` |
| peerP1 | `home` — **không** gộp / overwrite |

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors + § Tab |
| [`trang-chu-bff-endpoints.md`](trang-chu-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`trang-chu-real-data.md`](trang-chu-real-data.md) | 6b bind §A–§F |
| [`trang-chu-action-tree.md`](trang-chu-action-tree.md) | 7 tree + share/reuse |

## § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Shell tab Trang Chủ | chrome `shell-tabs` | **không** enqueue |
| — | In-page tabs | `tabs: none` | 1 surface scroll hub |

## UI control — như thế nào

Màn `/trang-chu` = guest sheets **hoặc** staff hero + quick + supervise + grid + wallet (**không** form submit). Design kit dual · Dev **cấm** raw grid khi thiếu hàng map → `kit_missing_confirm`.

| Field / zone | controlHint | Kit (iOS + Android cùng turn) | Native |
|--------------|-------------|-------------------------------|--------|
| orgSignal | Text + SignalQuality | `LinmStatusCapsule` / `LinmNetSignalMark` | chrome pill |
| profile.fullName | Text display / LargeTitle | `LinmLargeTitle` | live enrich / token |
| activeView | Chip / Link | chrome chip | → `web-rmms-role-gate` |
| guestFaq / guestPrivacy | Sheet static | sheet kit · `LinmSearchGlyph` FAQ | local sheet · **cấm** invent API |
| guestLoginCta | Button primary | `LinmPrimaryButton` | sibling `dang-nhap` |
| qaPatrolPoint | QuickItem | `LinmQuickItem` | sibling `tuan-duong` |
| qaIncidentNew | QuickItem | `LinmQuickItem` | sibling `van-de-moi` |
| supervise* | HomeTile / wide card | `LinmHomeTile` / card kit | sibling `giam-sat-*` |
| sectionLabel | SectionLabel | `LinmSectionLabel` | không route |
| grid* | HomeTile | `LinmHomeGrid` · `LinmHomeTile` | siblings BY-URL |
| walletAsset | WalletCard | `LinmWalletCard` | sibling `tai-san` |
| foot | Watermark | — | **cấm** ship |
| tabbar | Tab 5 | `LinmTabBar` | `shell-tabs` `shared_kit` |

## Fields (dual copy VN · roleCaps filter)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| orgSignal | companyId · tín hiệu | Text + SignalQuality | * | JWT `companyId` · OS net | `#` pill StaffHero |
| profile.fullName | (live / Khách) | Text display | * | GET `auth/profile` · guest «Khách» | **cấm** hardcode prod |
| activeView | View chip | Chip nav | canPickRole | enrich viewRole | → `/web-rmms-role-gate` |
| guestFaq | Câu hỏi thường gặp | Sheet + Search | guest | `btn-home-faq` · static FAQ | `#sc-faq` |
| guestPrivacy | Chính sách quyền riêng tư | Sheet static | guest | `btn-home-privacy` | **cấm** invent HTTPS |
| guestLoginCta | Đăng nhập | Button | guest | → `/dang-nhap` | |
| qaPatrolPoint | Điểm tuần | QuickItem | showPatrol | → `/tuan-duong` | sub Ghim… |
| qaIncidentNew | Ghi sự cố | QuickItem | showPatrol | → `/van-de/moi` | |
| superviseRoad | Giám sát tuần đường | HomeTile/Card | quan-ly / tuan-kiem | `/giam-sat/tuan-duong` · `/giam-sat/tk-gs-td` | |
| superviseInspect | Giám sát tuần kiểm | HomeTile/Card | quan-ly / tuan-kiem | `/giam-sat/tuan-kiem` | |
| gridCameraMap | Bản đồ camera | HomeTile | showHat | → `/giam-sat/ban-do-camera` | `#i-camera` `#0C84C0` |
| gridAssetDash | Thông tin tài sản | HomeTile | showHat | → `/giam-sat/tai-san` | `#i-cube` `#086A9A` |
| gridPatrolMap | Tuần đường | HomeTile | showPatrol | → `/tuan-duong` | cùng slug quick |
| gridTuanKiem | Tuần kiểm | HomeTile | showInspect | → `/tuan-kiem` | |
| gridInspectFindings | Phiếu phát hiện | HomeTile | showInspect | → `/tuan-kiem?group=hu-hong` | cùng `tuan-kiem` |
| gridInspectBook | Sổ nhật ký | HomeTile | showInspect | → `/tuan-kiem?group=nhat-ky` | cùng `tuan-kiem` |
| gridWork | Công việc | HomeTile | showWork | → `/cong-viec` | |
| gridIncident | Vấn đề | HomeTile | showIncident | → `/van-de` | |
| gridAsset | Tài sản | HomeTile | showAsset | → `/tai-san` | |
| gridOffline | Lưu trữ | HomeTile | showAsset | → `/luu-tru` | |
| gridNghiemThu | Công tác nghiệm thu | HomeTile | showAccept | → `/nghiem-thu` | |
| gridAssign | Giao việc | HomeTile | showHat | → `/van-de` | **cùng** `van-de` |
| walletAsset | Hồ sơ tài sản | WalletCard | showAsset | title/count live · → `/tai-san` | cùng slug gridAsset |
| foot | Phiên bản… | — | | watermark | **cấm** implement |
| tabHome | Trang Chủ | Tab | * | shell | `shared_kit` |

## Không có trên slug `trang-chu` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| `/tuan-duong` · `/tuan-kiem*` · `/van-de*` · `/cong-viec*` · `/tai-san*` · `/luu-tru` · `/nghiem-thu` · `/giam-sat*` · `/thong-bao` · `/dang-nhap` · `/web-rmms-role-gate` | sibling BY-URL |
| P1 `#sc-home` pack `home` | peer — **cấm** overwrite |
| Submit / Lưu trên hub | **không** — **GAP-MOB-ACT-07** |
| `.foot` watermark | **cấm** ship |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.pill` org+signal | status | `LinmStatusCapsule` · `LinmNetSignalMark` |
| `.heroName` | large title | `LinmLargeTitle` |
| `.heroView` | chip | chrome chip / link |
| `.heroCard` quick | quick | `LinmQuickActions` · `LinmQuickItem` |
| SuperviseHomeCard | cards | `LinmHomeTile` / card |
| `.sectionLabel` | label | `LinmSectionLabel` |
| `.grid` / `.tile` | grid | `LinmHomeGrid` · `LinmHomeTile` |
| `.wallet` | wallet | `LinmWalletCard` |
| `.tabbar` | tabs | `LinmTabBar` |
| toast loadError | toast | `LinmToast` |

## Tech factors

| Factor | Hub `trang-chu` | Note |
|--------|-----------------|------|
| GPS | no | siblings field |
| camera | no | sibling capture |
| offline | **hub vẫn mở** | fail wallet/notify → toast · **cấm** block tab |
| map | no | sibling `giam-sat-ban-do-camera` |
| biometric | no | — |
| push | no | overview prefetch · badge shell/`thong-bao` |
| token | Keychain / Encrypted | GET `auth/profile` Bearer |

## Hành vi (không `alert`)

| Case | UI |
|------|----|
| Guest | GuestHome FAQ/privacy/login · **không** staff grid |
| Staff profile OK | `.heroName` = fullName · roleCaps filter tiles |
| Wallet/notify fail | toast loadError · placeholder wallet · **không** chặn hub |
| Tap sibling | **Không** implement sibling turn · nav stub / toast theo TL |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** trên field hub. Open Q = peer Design map `home`↔`trang-chu` — PO **không** bịa path.

## Cấm

- Invent `api/v1/home` / org-unit API  
- Gộp sibling screens (`GAP-MOB-ACT-01/02`)  
- Enqueue FAQ/privacy sheets / submit (`GAP-MOB-ACT-07`)  
- `mfeStdUrl` · ERP.* · overwrite peer `home`

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T11:43:32.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
