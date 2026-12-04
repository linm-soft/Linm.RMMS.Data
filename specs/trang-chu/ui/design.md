# Design — trang-chu (mobile hub)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_86e7affd`  
> `/agent-design-mobile` · packKind=`hub` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `trang-chu` |
| Title | [Mobile] Trang Chủ (BY-URL `/trang-chu`) |
| Role | `design` |
| thisAction | Hub only · zones `HM-00`…`HM-06` · `LAY-SUP` · guest `#sc-faq` / privacy |
| peerP1 | `home` — **không** gộp / overwrite |
| kit_missing_confirm | **N/A** — kit map dual đã có (`LinmStatusCapsule` · `LinmQuickItem` · `LinmHomeGrid` · `LinmWalletCard` …) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `HomePage` zones `HM-*` / `LAY-SUP` |
| formPattern | N/A (hub · no submit) |
| analyHash | `sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b` |
| updatedAt | `2026-11-18T11:54:27.000Z` |
| taskId | `task_86e7affd` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/trang-chu.md` |
| DEM | **N/A** · web zones `HM-*` / `LAY-SUP` (hash skip) |
| CH | `_data-analy/trang-chu-control-hint.md` |
| RD | `_data-analy/trang-chu-real-data.md` §A+§B PASS |
| AT | `_data-analy/trang-chu-action-tree.md` |
| PO | `po/requirement.md` |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent HomeController.

## 1. Pattern

| Surface | Hub scroll · guest sheets **hoặc** staff hero+quick+supervise+grid+wallet · **tabs: none** in-page |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | Staff: `LinmTabBar` tab **Trang Chủ** selected · `shell-tabs` `shared_kit` · Guest: **ẩn** tab |
| Action this slug | Display profile/org/signal · roleCaps filter · wallet/notify bind · tap → toast sibling (chưa ship) |
| BFF | `GET auth/profile` · `notification/overview` · `integration/road-routes/search` · `integration/asset-types` |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-TC` `#sc-home` | Trang Chủ | guest **hoặc** staff hub |
| `HM-00` | Hero org + signal + tên | `LinmStatusCapsule` · `LinmLargeTitle` |
| `HM-01` | View chip | chip → toast **Chọn vai trò** |
| `HM-02` | Quick 2 | Điểm tuần · Ghi sự cố |
| `LAY-SUP` | Giám sát cards | tuần đường · tuần kiểm |
| `HM-03` | Section | Nghiệp vụ thường dùng |
| `HM-04` | Grid tiles | roleCaps filter · toast slug |
| `HM-05` | Wallet | live title/count · → **Tài sản** |
| `HM-06` | Guest mid/dock | FAQ · brand · login · privacy |
| `#sc-faq` | Câu hỏi thường gặp | sheet static + search |
| `#sc-privacy` | Chính sách quyền riêng tư | sheet static |
| `DES-MOB-TABBAR` | Tab 5 | chrome · **ẩn guest** |

### IA lock

```
Cold start
  guest → HM-00 who=Khách · HM-06 FAQ/brand/login/privacy · ẩn tab · ẩn staff grid/quick/supervise/wallet
    FAQ → #sc-faq · privacy → #sc-privacy · login toast Đăng nhập
  staff → HM-00 companyId+signal · fullName · HM-01 View chip · HM-02 quick · LAY-SUP · HM-03/04 grid · HM-05 wallet · tab 5
    tap sibling → LinmToast đúng nhãn VN · cấm push sibling
```

**Cấm** invent tab · «Có mạng» · watermark foot · device label trên title · tap-cycle tín hiệu.

## 3. Field inventory (kit dual)

| id | VN | Kit dual | SF ↔ Material | Notes |
|----|----|----------|---------------|-------|
| orgSignal | companyId · tín hiệu | `LinmStatusCapsule` / `LinmNetSignalMark` | bars | JWT + OS · **Tốt/TB/Yếu/Mất mạng** |
| profile.fullName | Họ tên / Khách | `LinmLargeTitle` | — | GET profile · guest «Khách» |
| activeView | View chip | chrome chip | — | → role-gate · toast **Chọn vai trò** |
| guestFaq | Câu hỏi thường gặp | sheet + `LinmSearchGlyph` | search | `#sc-faq` · static |
| guestPrivacy | Chính sách quyền riêng tư | sheet | — | **cấm** invent HTTPS |
| guestLoginCta | Đăng nhập | `LinmPrimaryButton` | — | toast **Đăng nhập** |
| qaPatrolPoint | Điểm tuần | `LinmQuickItem` | mappin↔Place | sub Ghim… · toast **Tuần đường** |
| qaIncidentNew | Ghi sự cố | `LinmQuickItem` | warning | toast **Ghi sự cố** |
| superviseRoad | Giám sát tuần đường | card/`LinmHomeTile` | list | toast đúng nhãn |
| superviseInspect | Giám sát tuần kiểm | card/`LinmHomeTile` | list | toast đúng nhãn |
| sectionLabel | Nghiệp vụ thường dùng | `LinmSectionLabel` | — | không route |
| gridCameraMap | Bản đồ camera | `LinmHomeTile` `#i-camera` `#0C84C0` | camera | toast |
| gridAssetDash | Thông tin tài sản | `LinmHomeTile` `#i-cube` `#086A9A` | cube | toast |
| gridPatrolMap | Tuần đường | `LinmHomeTile` | mappin | cùng slug quick |
| gridTuanKiem | Tuần kiểm | `LinmHomeTile` | list | toast **Tuần kiểm** |
| gridInspectFindings | Phiếu phát hiện | `LinmHomeTile` | — | cùng `tuan-kiem` |
| gridInspectBook | Sổ nhật ký | `LinmHomeTile` | — | cùng `tuan-kiem` |
| gridWork | Công việc | `LinmHomeTile` `#3CB448` | wrench | toast |
| gridIncident | Vấn đề | `LinmHomeTile` `#FCB43C` | warning | toast |
| gridAsset | Tài sản | `LinmHomeTile` `#0C84C0` | cube | toast |
| gridOffline | Lưu trữ | `LinmHomeTile` `#086A9A` | sync | toast |
| gridNghiemThu | Công tác nghiệm thu | `LinmHomeTile` | check | toast **Nghiệm thu** |
| gridAssign | Giao việc | `LinmHomeTile` | — | cùng `van-de` |
| walletAsset | Hồ sơ tài sản | `LinmWalletCard` | — | live · fail «—» |
| foot | Phiên bản… | — | — | **cấm ship** |
| tabHome | Trang Chủ | `LinmTabBar` | house | staff · label **13** |

Toast → `LinmToast`. **Cấm** raw `LazyVGrid` / `TabView` / M3 `NavigationBar`.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | hero · tab · camera tile |
| Deep | `#086A9A` | hero start · wallet · Lưu trữ |
| Sky | `#2A9AD4` | hero end |
| Success | `#3CB448` | Công việc |
| Warn | `#FCB43C` | Giám sát / Vấn đề |
| Danger | `#F03C30` | Tuần đường |
| Surface | `#F2F2F7` | nền |

**Cấm** skin CCCD · **cấm** M3 tím indicator.

## 5. States

| State | UI |
|-------|-----|
| guest | «Khách» · FAQ/privacy/login · **không** staff grid |
| staff OK | fullName · roleCaps tiles · wallet live |
| loading profile | bone hero name · **cấm** flash Khách staff · **cấm** full-screen block |
| wallet/notify fail | toast loadError «Không tải được hồ sơ hoặc thông báo. Thử lại.» · wallet «—» · hub mở |
| offline | hub mở · toast · **cấm** block tab |
| leave dirty | N/A |

## 6. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `HM-00`…`HM-06` · `LAY-SUP` · `#sc-faq` · `#sc-privacy` |
| Form zones | N/A |
| SSOT | control-hint · real-data · PO · `docs/html-to-native-map.md` |
| **reviewUrl** | dual `file://` paths ở header |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

Board label **`ios/`** · **`android/`** (`GAP-MOB-DES-PFX-01`).

## 7. Cấm

- WebView · mfeStdUrl · yarn start:std · ERP.*
- Invent tab / «Có mạng» / foot Gói / device label title
- Re-scan demo HTML (**GAP-DES-DEMO-RESCAN-01**)
- Gộp sibling · start pending_confirm · overwrite peer `home`
- UIAlert / AlertDialog / window.alert
- Invent FAQ API / HomeController / org-unit API

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T11:54:27.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
