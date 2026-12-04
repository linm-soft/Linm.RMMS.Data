# UX analy — dang-nhap

**Sources:** `ui/prototype/ios` · `ui/prototype/android` · `ui/design.md` · DA control-hint + real-data §B (hash skip)  
**Brand tokens:** primary `#0C84C0` · success `#3CB448` · warning `#FCB43C` · danger `#F03C30` · surface `#F2F2F7` · onSurface `#1C1C1E`

## 1. IA

```
Cold start (no token) → #sc-login shell gate
  → Đăng nhập OK → toast → Home (~350 ms)
  → Quên mật khẩu? → sibling stub toast (login-forgot)
  → restore fail / 401 → #sc-login
  → logout (#sc-me backlog) → #sc-login
```

- `tabs: none` · Full shell auth · **không** overlay «Về Trang Chủ» AC ship.
- 1 action = `dang-nhap` · **cấm** gộp forgot/logout (`GAP-MOB-ACT-01/02`).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-LOGIN `#sc-login` | Đăng nhập | Full · `LinmKeyboardAwareScroll` · no tab | Full · no TopAppBar | **Đăng nhập** |
| DES-MOB-LOGIN-BRAND | Brand | Logo 192 alpha · title | Same | — |
| DES-MOB-LOGIN-FORM | Form | field 52 · eye | Same | — |
| DES-MOB-HOME-STUB `#sc-home` | Home stub | proto only | proto only | — |

## 3. Zone

### DES-MOB-LOGIN / `#sc-login`

| Zone | Demo (user thấy) | Map | SwiftUI | Compose |
|------|------------------|-----|---------|---------|
| Brand | AppIcon · **Quản lý bảo trì đường bộ** | img + static | Logo 192 Fit alpha · Text 22/700/uppercase | same |
| Body user | **Tài khoản** · `#f-user` · lead person | `input type=text` | `LinmTextField` + lead · `onSurface` | same · `testTag("f-user")` |
| Body pass | **Mật khẩu** · `#f-pass` · eye | `input type=password` | `LinmSecureTextField` | same · `testTag("f-pass")` |
| CTA | **Đăng nhập** | `button#btn-login` | `LinmPrimaryButton` | same · `testTag("btn-login")` |
| Meta | Tín hiệu + **Quên mật khẩu?** · pin đáy | `data-net-signal` + `a` | `LinmNetSignalMark` + Text · ẩn khi IME | same |
| Toast | success / lỗi / empty / offline / forgot | toast | `LinmToast` | `LinmToast` |

**States:**

| State | Hành vi |
|-------|---------|
| default | `#f-user` empty hoặc last id · `#f-pass` **rỗng** · **cấm** prefill MK |
| success | reset pass · giữ user · Home |
| error | toast · **giữ** cả hai field |
| empty | toast thiếu · **cấm** POST |
| loading | `LinmBusyOverlay` · **cấm** wipe field |
| offline | no submit · toast |
| permission | N/A |
| leave dirty | N/A |

## 4. Copy SSOT

| ✅ | ❌ |
|----|-----|
| Quản lý bảo trì đường bộ | Hiện trường · iPhone / · Android |
| Tài khoản · Mật khẩu · Đăng nhập | Username / Password |
| Quên mật khẩu? | Forgot password |
| Đăng nhập thành công · Nhập tài khoản và mật khẩu | Login OK / EN |
| Tốt / Trung bình / Yếu | «Có mạng» |
| — | bản Gói N · gen realapp · stub / GAP trên UI |

## 5. Brand

| Token | Hex |
|-------|-----|
| Primary | `#0C84C0` |
| Deep | `#086A9A` → `#0C84C0` |
| Success / Warn / Danger | `#3CB448` / `#FCB43C` / `#F03C30` |
| Surface / Card / onSurface | `#F2F2F7` / `#FFFFFF` / `#1C1C1E` |

**Cấm** CCCD / Ministry / `rmms.png`.

## 6. Signal

`LinmNetSignalMark` · Tốt / Trung bình / Yếu · bind OS · **cấm** tap cycle · **cấm** wifi glyph · tone light.

## 7. Pictogram

| Demo | Native |
|------|--------|
| `#i-person` · `#i-lock` | lead kit glyphs |
| `#i-eye` / `#i-eye-off` | `LinmEyeGlyph` / `LinmEyeOffGlyph` |
| Logo | AppIcon → assets |

## 8. Motion

Không `/wf-anim`. Brand tĩnh · footer pin đáy · IME pin field · success toast → Home 350ms. Typography: label ≥13 · field ≥16.

## 9. GAP

| ID | Quyết định |
|----|------------|
| GAP-DES-DEMO-RESCAN-01 | **closed** — hash skip · dùng DA + PO |
| GAP-MOB-DES-PFX-01 | **closed** — dual `ios/` · `android/` |
| GAP-MOB-ACT-01/02 | **closed** — 1 action Đăng nhập |
| GAP-MOB-UX-07 | **closed** — design khớp HTML |
| company / biometric | **ẩn** Gói 1 |
| peerStdUrl / mfeStdUrl | **—** · cấm |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=ok -->
