# Dev — Implement — home (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/ios-new-screen` · `/ios-new-api-call`  
> task `task_8a2d59d6`

| Feature | `home` |
| dest | **iPhone 17 Pro** **BUILD SUCCEEDED** · family `1` |
| xcodegen | **PASS** |
| Kit | `LinmHeroTools` · `LinmNetSignalMark` · `LinmQuickActions` · `LinmQuickItem` · `LinmSectionLabel` · `LinmHomeGrid` · `LinmHomeTile` · `LinmWalletCard` · `LinmTabBar` · `LinmToast` |

## Layers

| Presentation | `Presentation/Features/Home/HomeView.swift` · `HomeViewModel.swift` · `HomeUiState.swift` · `AppRouter` tab Home → `HomeView` |
| Domain | reuse `FetchProfileUseCase` · `UserProfile` · `AuthRepository.lastUserName` · `NetworkStatusRepository` |
| Data | `GET auth/profile` · **cấm** invent home/wallet/inbox |

## IA / API

- Tab **Trang Chủ** = `#sc-home` hub · **không required login**. Guest `.who` **Khách** + FAQ · dock đáy `btn-home-login` + privacy · **ẩn** `LinmTabBar`.
- Staff GET `auth/profile` · `.who` = `fullName` · back Home = `lastDisplayName` cache · **cấm** GET lại khi đã có tên · **cấm** GET profile khi guest.
- Role **ẩn live** (GAP-F-HOME-01) · wallet **live** `searchRoutes` + types count · fail/empty trống · `notifyCount=0` ẩn · **cấm** GET inbox.
- Hồ sơ → tab **Tôi**. Notify → **cùng** `#sc-ops` (Tôi → Thông báo) · GET overview/inbox guest **AllowAnonymous** · mark-read staff only. Sibling / signal / wallet = `LinmToast` nhãn.
- Foot Gói **cấm ship** (GAP-F-HOME-03).
- E2E: `sc-home` · `home-who` · `btn-home-login` · `btn-signal` · `tile-*` · `wallet-card` · `tab-home`.

## VERIFY GATE

`xcodegen generate` + `xcodebuild` dest **iPhone 17 Pro** **PASS**.

## Notes

Step 4b / T-BE **N/A** — reuse Auth profile only.

`/edit-mobile-feature` 2026-08-19: **GAP-MOB-THEME-01** / **GAP-MOB-COPY-01** — `LinmCopy.t` chrome · `state.who` giữ khi API có tên.

`/edit-mobile-feature` 2026-08-19: notify `#sc-home` toast + local UN · tap banner → Trang Chủ + replay · dest **iPhone 17 Pro Max**.

`/edit-mobile-feature` 2026-08-29: guest Home + overlay login · `btn-home-login` · `xcodebuild` scheme **LinmRmms** dest **iPhone 17 Pro Max** **PASS**.

`/edit-mobile-feature` 2026-08-29: guest FAQ + privacy overlays · `btn-home-faq` / `btn-home-privacy`.

`/edit-mobile-feature` 2026-08-29: FAQ/privacy back = `login.backHome` **Về Trang Chủ** · tap 44 · dismiss overlay.

`/edit-mobile-feature` 2026-09-12: **GAP-MOB-EDIT-GUEST-TAB** — guest ẩn `LinmTabBar` · pin `btn-home-login` + `btn-home-privacy` đáy · staff hiện tab · dest **iPhone 17 Pro Max** **PASS**.

`/edit-mobile-feature` 2026-09-12: **GAP-MOB-EDIT-GUEST-OPS** — RMMS `AppLogo` giữa hero · chuông → `#sc-ops` · GET inbox/overview **AllowAnonymous** · dest **iPhone 17 Pro Max** **PASS**.

`/edit-mobile-feature` 2026-09-12: **GAP-MOB-EDIT-PRIVACY-COPY** — `#sc-privacy` `home.privacy.body` user-facing (Khách · cán bộ · quyền · liên hệ pháp nhân) · `fieldText` · **cấm** invent HTTPS.

`/edit-mobile-feature` 2026-09-16: **GAP-MOB-EDIT-HOME-WHO-SKEL** — staff GET `auth/profile` · `.who` empty = bone pulse `home-who-skeleton` · **cấm** flash Khách · **cấm** `linmBusyOverlay` hub · dest **iPhone 17 Pro** **PASS**.

`/edit-mobile-feature` 2026-09-21: Guideline 3.2 Public - guest dock `home.login.sub` **Đã có tài khoản** · FAQ/privacy không «cán bộ / đơn vị». Store build **1.0.0 (2)**. **Cấm** Archive trong skill này.

`/edit-mobile-feature` 2026-09-18: **GAP-MOB-EDIT-FAQ-SEARCH** — `#f-faq-search` capsule `card` · `fieldText` · trailing `LinmSearchGlyph` · **cấm** SF `magnifyingglass` · dest **iPhone 17 Pro Max** **PASS**.

`/edit-mobile-feature` 2026-09-20: **GAP-MOB-EDIT-HOME-WHO-CACHE** — back Home `.who` từ `lastDisplayName` · **cấm** GET `auth/profile` lại · tap tín hiệu force refresh · dest **iPhone 17 Pro Max** **PASS**.

`/edit-web-mobile` 2026-11-14: `#sc-faq` / `#sc-privacy` **Về Trang Chủ** nằm trên sticky hero · `yarn typecheck` MFE.

`/edit-web-mobile` 2026-11-14: guest home — thẻ **Hỗ trợ người dân** (header) + content FAQ `#btn-home-faq`. Native không đổi. `yarn typecheck` MFE.

`/implement-web-mobile-card` 2026-11-14: `#sc-privacy` thẻ header trong + content `#f7fafc`. Nền thẻ `rgba(255,255,255,0.85)`. Native không đổi.
