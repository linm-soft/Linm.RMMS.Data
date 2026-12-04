# Design — dang-nhap (mobile shell)

| Field | Value |
|-------|-------|
| feature | `dang-nhap` |
| title | [Mobile] Đăng nhập |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_a8c9abd1`) |
| changeScope | `new_page` |
| packKind | **`shell`** |
| formPattern | **Full** (shell auth · tabs none) |
| stack | `native_dual` |
| real_view_parity | `v1` |
| prior | PO `confirmed` · `handoff/po-compact.md` · data-analy hash `sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899` · **hash skip** — **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`) |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` |
| kit_missing_confirm | **implement_kit** · reuse `LinmSecureTextField` dual (peer `login`) |
| updatedAt | `2026-11-19T01:10:00.000Z` |
| taskId | `task_a8c9abd1` |

## 0. Context & Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/dang-nhap.md` → `login.md` | SSOT shell |
| DA-01/02/03/04 | `specs/_data-analy/dang-nhap-*` | controlHint · BFF · real-data §A/B PASS · action-tree |
| DEM-cite | `specs/mobile-p1/ui/prototype/{ios,android}/index.html` `#sc-login` | **hash skip cite only** |
| DEM-pack | `specs/dang-nhap/ui/prototype/{ios,android}/index.html` | board **`ios/`** · **`android/`** |
| LOGO | `logo/mobile` → `ui/prototype/assets/app-logo.png` | AppIcon · **cấm** `rmms.png` / wordmark |
| peer | `specs/login/ui/*` | kit/parity reuse · **không** gộp slug |

**Cấm** `mfeStdUrl` · WebView HTML-as-app · ERP.* · skin CCCD.

## 1. Pattern

| | |
|--|--|
| Surface | Full page **shell auth gate** · cold start = `#sc-login` · **không** tab · **không** Modal |
| FormMode | Login submit |
| Action this slug | **Đăng nhập** only · POST `auth/login` |
| Sibling | `login-forgot` link chrome · `login-logout` backlog `#sc-me` |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area · `LinmKeyboardAwareScroll` |
| Leave dirty | **N/A** |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-LOGIN` `#sc-login` | Đăng nhập | BRAND · FORM · actions · meta | **Đăng nhập** |
| `DES-MOB-LOGIN-BRAND` | Brand | Logo 192 alpha · tagline | — |
| `DES-MOB-LOGIN-FORM` | Form | `#f-user` · `#f-pass`+eye | — |
| `DES-MOB-HOME-STUB` `#sc-home` | Home stub (proto) | after success ~350ms | — (Dev map app Home) |

### IA lock

```
Cold start (chưa token) → #sc-login (shell gate)
  → fill #f-user / #f-pass → Đăng nhập → POST auth/login
  → toast success → Home (~350 ms) · store JWT Keychain/Encrypted
  → GET session-window (skip INTERNAL) · 403 CONTRACT_WINDOW_CLOSED → toast + forceLogout
  → Quên mật khẩu? → sibling stub toast · không BFF trong slug
Restore có refresh → Home staff (Dev) · 401 → #sc-login
```

**Cấm** invent tab · companyCode · biometric Gói 1 · AC bắt buộc «Về Trang Chủ» overlay · device label «iPhone»/«Android» trên title · tap cycle tín hiệu.

## 3. Field inventory (Design chốt kit)

| Field | VN | controlHint | Required | Kit dual | Notes |
|-------|----|-------------|----------|----------|-------|
| brand | Logo | Image | * | AppIcon / mipmap | **192** tĩnh · **alpha** · **cấm** tile `#000`/`#fff` · gap title 24 |
| tagline | Quản lý bảo trì đường bộ | Static | | Text | **22 · 700 · uppercase · onSurface** · title only |
| userName | Tài khoản | Text | * | `LinmTextField` + lead | `#f-user` · username/SĐT · field ≥16 · **cấm** mã đơn vị |
| password | Mật khẩu | SecureText | * | **`LinmSecureTextField`** | `#f-pass` · eye chrome · **cấm** persist |
| submit | Đăng nhập | Button primary | * | `LinmPrimaryButton` | 1 action = `dang-nhap` · e2e `btn-login` |
| forgot | Quên mật khẩu? | Text link | | Text | sibling `login-forgot` |
| signal | Tín hiệu | SignalQuality | | `LinmNetSignalMark` | Tốt / TB / Yếu · chrome · **cấm** tap cycle |
| buildMeta | — | — | | — | **cấm** ship watermark «bản Gói N» |
| companyCode / biometric | — | **Ẩn** | | — | **cấm** invent |

Toast → `LinmToast`. **Cấm** `UIAlert` / `AlertDialog` / `window.alert`.

## 4. SF ↔ Material

| Demo `#i-*` | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| `#i-person` | lead Tài khoản | SF `person` / kit | Material `Person` / kit |
| `#i-lock` | lead Mật khẩu | SF `lock` / kit | Material `Lock` / kit |
| `#i-eye` / `#i-eye-off` | hiện/ẩn MK | `LinmEyeGlyph` / `LinmEyeOffGlyph` | same |
| cột sóng | tín hiệu | `LinmNetSignalMark` | same |

## 5. Brand tokens

| Token | Hex | Dùng |
|-------|-----|------|
| primary | `#0C84C0` | CTA · eye · link |
| headerStart → headerEnd | `#086A9A` → `#0C84C0` | Home (ngoài pack) |
| success | `#3CB448` | toast OK |
| warning | `#FCB43C` | tín hiệu TB |
| danger | `#F03C30` | toast lỗi |
| surface | `#F2F2F7` | nền |
| card | `#FFFFFF` | field row |
| onSurface | `#1C1C1E` | typed ink |

## 6. Behaviors

| Case | UI |
|------|-----|
| Success | Toast **Đăng nhập thành công** → Home · reset `#f-pass` · giữ `#f-user` |
| Fail / Inactive / HĐ / 4xx | Toast · **giữ** user+pass · **cấm** alert |
| Offline | **không** submit · toast · **cấm** local PasswordHash |
| Empty required | Toast thiếu field · **cấm** POST rỗng |
| Forgot | Toast sibling stub · **không** `auth/forgot-password` trong slug |
| Eye | toggle secure · giữ IME · chrome |
| Signal | display only · bind OS |
| IME | `LinmKeyboardAwareScroll` · field pin trên IME · footer meta pin đáy khi IME ẩn |
| IME Enter | user+pass có giá trị → login · user + MK rỗng → focus pass · pass Enter → login |
| session-window 403 | toast + forceLogout |

## 7. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | Full shell · BRAND + FORM · meta footer |
| SSOT | control-hint + real-data §B · peer login kit · **cấm** re-scan mobile-p1 HTML |
| **reviewUrl iOS** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html#sc-login` |
| **reviewUrl Android** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html#sc-login` |
| **peerStdUrl** | — (native · **cấm** mfeStdUrl) |
| **real_view_parity** | `v1` |

Board label: **`ios/index.html`** · **`android/index.html`** (`GAP-MOB-DES-PFX-01`).

## 8. Kit gate

| Gate | Decision |
|------|----------|
| `kit_missing_confirm` | **implement_kit** (autoApprove) — reuse peer `login` kit |
| Controls | `LinmTextField` · `LinmSecureTextField` · `LinmPrimaryButton` · `LinmNetSignalMark` · `LinmToast` · `LinmKeyboardAwareScroll` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |
| bffContentHash | sha256:bb08689f33ad492e0147005028cc53b88fc55f5226ab4ea62e2eb126b714f594 |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=ok -->
