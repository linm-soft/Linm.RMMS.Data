# Demo parity — dang-nhap (iOS ↔ Android)

**Gate:** `/review-demo-design-mobile` · trước `design_confirm`  
**Frames:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`  
**SSOT cite:** DA control-hint + PO · hash skip · **cấm** re-scan mobile-p1

## Must (PASS)

| Check | iOS | Android | Notes |
|-------|-----|---------|-------|
| Zone `#sc-login` / DES-MOB-LOGIN | ✓ | ✓ | cold start on |
| Brand AppIcon + tagline VN | ✓ | ✓ | **cấm** device label |
| `#f-user` · `#f-pass` · eye `#i-eye` | ✓ | ✓ | same ids · copy |
| CTA **Đăng nhập** `#btn-login` | ✓ | ✓ | primary |
| Meta tín hiệu + **Quên mật khẩu?** | ✓ | ✓ | chrome |
| Frame 390×844 / 412×915 | ✓ | ✓ | |
| Toast in-app (no alert) | ✓ | ✓ | |
| Same `#i-person` / `#i-lock` / `#i-eye` | ✓ | ✓ | convert-web-icon parity |
| tabs none · no company/biometric | ✓ | ✓ | |
| No watermark «bản Gói N» on UI | ✓ | ✓ | |

## Should

| Item | Status |
|------|--------|
| Logo 192 alpha (no black tile) | dual ✓ |
| Empty pass default | dual ✓ |

## Must open = 0

`design_confirm` = **approve** (autoApprove ON)

## Version meta

| Field | Value |
|-------|-------|
| skillId | review-demo-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T01:10:00.000Z |
| verdict | PASS |
