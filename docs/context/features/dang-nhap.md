# Đăng nhập (mobile shell) — Feature Context alias

> **Slug:** `dang-nhap` · **Alias SSOT:** [`login.md`](login.md)  
> **packKind:** `shell` · **changeScope:** `new_page` (native)  
> **Module:** Auth (Platform) × Contract session-window  
> **Cấm:** Lin* / erp-form-context · ERP.WebService · Domains/Master · clone AuthController · mật khẩu local

## Alias

Toàn bộ § Design / API / DB / Gaps = **SSOT** [`login.md`](login.md).  
Mobile app chỉ gọi `{BffBase}/mobile-bff/api/v1/auth/*` + `contract-accounts/session-window`.

## Mobile shell (Gói 1)

| Zone | Field | controlHint |
|------|-------|-------------|
| Brand | App logo | Image ← `logo/mobile` AppIcon |
| Form | Tài khoản · Mật khẩu · Đăng nhập | Text · SecureText · Button |
| Meta | Quên mật khẩu? · tín hiệu | Text link (child) · SignalQuality chrome |

**Cấm** ô mã đơn vị · biometric trên shell Gói 1 · `window.alert`.

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T18:29:37.546Z` |
