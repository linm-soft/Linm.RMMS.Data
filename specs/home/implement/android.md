# Dev — Implement — home (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/android-new-screen` · `/android-new-api-call`  
> task `task_8a2d59d6`

| Feature | `home` |
| assembleDebug | **PASS** |
| Kit | `LinmHeroTools` · `LinmNetSignalMark` · `LinmQuickActions` · `LinmQuickItem` · `LinmSectionLabel` · `LinmHomeGrid` · `LinmHomeTile` · `LinmWalletCard` · `LinmTabBar` · `LinmToast` |

## Layers

| Presentation | `presentation/feature/home/HomeScreen.kt` · `HomeViewModel.kt` · `HomeUiState.kt` · `MainTabScreen` Home → `HomeScreen` |
| Domain | reuse `FetchProfileUseCase` · `UserProfile` · `AuthRepository.lastUserName` · `NetworkStatusRepository` |
| Data | `GET auth/profile` · wallet live `searchRoutes` + types count · **cấm** invent `api/v1/home` |

## IA / API

- Tab **Trang Chủ** = `#sc-home` hub · **không required login**. Guest **Khách** + FAQ · dock đáy `btn-home-login` + privacy · **ẩn** `LinmTabBar`.
- Staff GET `auth/profile` **lần đầu** · back Home = `lastDisplayName` cache · **cấm** GET lại khi đã có tên · **cấm** GET profile khi guest.
- Role **ẩn live** · wallet **live** `searchRoutes` + count · fail/empty trống · badge live 0 ẩn · GET overview/inbox guest **AllowAnonymous**.
- Hồ sơ → tab **Tôi**. Notify → **cùng** `OpsScreen` · mark-read staff only. Sibling / signal / wallet = toast nhãn.
- Grid 3×2 = 2× `LinmHomeGrid` (kit Row). Foot Gói **cấm ship**.
- E2E: `sc-home` · `home-who` · `btn-home-login` · `btn-signal` · `tile-*` · `wallet-card` · `tab-home`.
- `/edit-mobile-feature` 2026-08-29: guest Home + overlay login · `./gradlew :app:assembleDebug` **PASS**.
- `/edit-mobile-feature` 2026-08-29: guest FAQ + privacy overlays · `btn-home-faq` / `btn-home-privacy`.
- `/edit-mobile-feature` 2026-08-29: FAQ/privacy back = `login.backHome` **Về Trang Chủ**.
- `/edit-mobile-feature` 2026-09-12: **GAP-MOB-EDIT-GUEST-TAB** — guest ẩn `LinmTabBar` · pin `btn-home-login` + `btn-home-privacy` đáy · `assembleDebug` **PASS**.
- `/edit-mobile-feature` 2026-09-12: **GAP-MOB-EDIT-GUEST-OPS** — `app_logo` giữa hero · chuông → `OpsScreen` · guest GET inbox/overview · `assembleDebug` **PASS**.
- `/edit-mobile-feature` 2026-09-12: **GAP-MOB-EDIT-PRIVACY-COPY** — `#sc-privacy` `home.privacy.body` user-facing dual iOS · `fieldText` · **cấm** invent HTTPS.
- `/edit-mobile-feature` 2026-09-16: **GAP-MOB-EDIT-HOME-WHO-SKEL** — staff GET `auth/profile` · `.who` empty = bone pulse `home-who-skeleton` · **cấm** flash Khách · **cấm** `LinmBusyOverlay` hub · `assembleDebug` **PASS**.
- `/edit-mobile-feature` 2026-09-21: Guideline 3.2 Public - guest `home.login.sub` **Đã có tài khoản** · FAQ/privacy dual iOS.

`/edit-mobile-feature` 2026-09-18: **GAP-MOB-EDIT-FAQ-SEARCH** — `#f-faq-search` `BasicTextField` capsule · `LinmSearchGlyph` trailing · **cấm** M3 `TextField` / Material Search · `assembleW0Debug` **PASS**.

## VERIFY GATE

`./gradlew :app:assembleDebug` **PASS**.

## Notes

Step 4b / T-BE **N/A** — reuse Auth profile only. Dual parity iOS.

`/edit-mobile-feature` 2026-08-19: **GAP-MOB-THEME-01** / **GAP-MOB-COPY-01** — `LinmCopy.t` chrome · `state.who` giữ khi API có tên.

`/edit-mobile-feature` 2026-08-19: notify `#sc-home` toast + local notify · `assembleDebug`.

`/edit-mobile-feature` 2026-09-16: **GAP-MOB-EDIT-HOME-WHO-SKEL** — dual iOS · `assembleDebug`.

`/edit-mobile-feature` 2026-09-18: **GAP-MOB-EDIT-FAQ-SEARCH** — `#f-faq-search` `BasicTextField` capsule `card` · `fieldText` · trailing `LinmSearchGlyph` · **cấm** M3 `TextField` · `./gradlew :app:assembleW0Debug` **PASS**.

`/edit-mobile-feature` 2026-09-20: **GAP-MOB-EDIT-HOME-WHO-CACHE** — back Home `.who` từ `lastDisplayName` dual iOS · **cấm** GET `auth/profile` lại · tap tín hiệu force · `assembleDebug` **PASS**.

`/edit-web-mobile` 2026-11-14: `#sc-faq` / `#sc-privacy` **Về Trang Chủ** nằm trên sticky hero · `yarn typecheck` MFE.

`/edit-web-mobile` 2026-11-14: guest home — thẻ **Hỗ trợ người dân** (header) + content FAQ `#btn-home-faq`. Native không đổi. `yarn typecheck` MFE.

`/implement-web-mobile-card` 2026-11-14: `#sc-privacy` thẻ header trong + content `#f7fafc`. Nền thẻ `rgba(255,255,255,0.85)`. Native không đổi.
