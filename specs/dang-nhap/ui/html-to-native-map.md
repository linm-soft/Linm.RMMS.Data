# HTML → native map — dang-nhap

**Parent map:** `docs/html-to-native-map.md` (SSOT kit)  
**Feature:** `dang-nhap` · `#sc-login` · Design `task_a8c9abd1`  
**Cite:** every §3 zone in `ui/ux-analy.md`

## Chrome / zone

| Demo | Ý nghĩa | iOS | Android |
|------|---------|-----|---------|
| `.login` full page | Shell auth gate · no tab · IME safe | `LinmKeyboardAwareScroll` | same · ADJUST_NOTHING in kit |
| `.login-brand` / `DES-MOB-LOGIN-BRAND` | Logo 192 alpha · title 22/700/uppercase | `Image` Fit · Text | same |
| `.login-form` / `DES-MOB-LOGIN-FORM` | Field card 52 · typed `onSurface` | `LinmFieldChrome` | same · `forceDarkAllowed=false` |
| `.login-actions` `#btn-login` | CTA Đăng nhập | `LinmPrimaryButton` `isBusy` | same |
| `.login-meta` | signal + forgot · pin đáy · ẩn IME | overlay `.bottom` | `Box` `BottomCenter` |
| toast | thông báo | `LinmToast` | `LinmToast` |
| `#sc-home` stub | sau success | navigate app Home | same |
| loading | busy full-page | `LinmBusyOverlay` | same |

## HTML element

| HTML | Ý nghĩa | iOS | Android |
|------|---------|-----|---------|
| `.login-logo img` | AppIcon brand | Asset catalog | mipmap / drawable |
| `input#f-user` | Tài khoản · lead person | `LinmTextField` + `accessibilityIdentifier("f-user")` | `testTag("f-user")` |
| `input#f-pass` + `.trail` eye | Mật khẩu · eye chrome | `LinmSecureTextField` + `("f-pass")` | `testTag("f-pass")` |
| `button#btn-login` | Đăng nhập · POST auth/login | `LinmPrimaryButton` + `("btn-login")` | `testTag("btn-login")` |
| `a` Quên mật khẩu? | sibling stub | Text/Button + toast | same |
| `[data-net-signal]` | Tốt/TB/Yếu | `LinmNetSignalMark` · **cấm** tap | same |

## Bind (real-data §B)

| uiField | write | API |
|---------|-------|-----|
| userName | body `userName`/`username` | POST `auth/login` |
| password | body `password` | POST `auth/login` |
| submit | — | POST `auth/login` → JWT store |
| sessionWindow | — | GET `contract-accounts/session-window` |
| refresh | chrome | POST `auth/refresh-token` |

## Cấm

- Raw `SecureField` / `OutlinedTextField` · system alert · WebView HTML
- «Có mạng» · device label title · watermark «bản Gói N»
- Invent companyCode / biometric · `mfeStdUrl` · ERP.*
- `auth/refresh` (đúng = `refresh-token`) · local PasswordHash

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T01:10:00.000Z |
| mapParent | docs/html-to-native-map.md |
| contentHash | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |
