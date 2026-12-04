# SA — Solution discovery — toi-doi-mat-khau

| | |
|--|--|
| feature | `toi-doi-mat-khau` |
| packKind | `sheet` |
| lane | `mobile` · dual iOS + Android |
| changeScope | `new_page` (sheet form đổi MK · **cấm** typed CRUD) |
| thisAction | Sheet `ME-PASSWORD` only · POST Auth · leave dirty · **không** gộp shell `toi` / peer `me-profile` |
| parent | `toi` `#mePassword` · back · dirty leave confirm |
| peer | `me-profile` section pwd — **cấm** overwrite |
| mfeStdUrl | **cấm** |
| ERP.* | **cấm** |
| Step 4b / migration | **Skip** — Auth Identity change-password **DONE** |
| solution_confirm | **approve** (autoApprove ON) |
| e2eQa | ON — queued `/agent-qa*` only |
| contentHashPrior | sha256:tdmk-control-20261119a · bff sha256:tdmk-bff-auth-change-password-20261119 |
| skillVersion | 2026.11.18.1 |
| writtenAt | 2026-11-19T08:53:20.000Z |
| taskId | `task_5b2db114` |

## 1. Quyết định kiến trúc

| Layer | Choice | Note |
|-------|--------|------|
| UI | Native dual · SwiftUI + Compose | zone `ME-PASSWORD` · `#passwordSheet` · `DES-MOB-PASSWORD` · S-TDMK-01 |
| Kit | `LinmSecureTextField` · Rule tone · `LinmPrimaryButton` · kit Confirm · `LinmToast` | `kit_missing_confirm=implement_kit` · **cấm** UIAlert |
| Nav | Push từ `toi` `#mePassword` · back → `toi` · dirty → leave confirm DES copy | **không** implement shell `toi` turn này |
| BFF host | `Linm.RMMS.Mobile.Bff` · `{BffPrefix}=mobile-bff/api/v1` | App `ApiClient.base` = `{BffBase}/{BffPrefix}` · path **không** lặp prefix |
| Auth package | `Linm.Platform.Authentication.Bff` `ChangePassword` `[Authorize]` + `AuthPrefixRewriteMiddleware` | **không** clone AuthController · **không** DbContext trên BFF |
| Downstream | `ServiceEndpoints:AuthenticationService` → `users/me/change-password` | App **không** gọi Auth service trực tiếp |
| BE RMMS | **không** endpoint riêng slug | **cấm** invent `api/v1/doi-mat-khau` · **cấm** `integration/users/{id}/change-password` |
| Offline | Client detect → `formError` «Không đổi được mật khẩu» · **không** queue POST | no GPS / cam / map |
| Session | Sau POST 200: toast · navigate `/toi` **replace** · Bearer **giữ** (Keychain / EncryptedSharedPreferences) | mirror web SSOT |

## 2. API contract (live · cấm invent)

| Action | Method | `{BffPrefix}` path | Body | Response UX |
|--------|--------|--------------------|------|-------------|
| Đổi mật khẩu | POST | `auth/change-password` | `{ currentPassword, newPassword }` · OpenAPI `MobileAuthChangePasswordRequest` | 200 → toastOk «Đã đổi mật khẩu» → replace `/toi` |
| Confirm / again | — | — | **local only** · **cấm** wire | RuleMatch |
| GET load | — | — | **none** — form empty on enter | — |
| Leave / rules / showPass | — | — | local UI | **không** API |

**Policy (client + Identity mirror):** RequiredLength ≥6 · RequireDigit (≥1 digit) · **không** bắt buộc case/symbol.

**OUT (cấm):** `confirmPassword` wire · forgot/reset · admin `integration/users/*/change-password` · invent path · ERP.* · SettingsBff change-password · GET profile trên slug này.

### Error mapping (slim)

| Case | UX |
|------|-----|
| Client validate fail | Rules bad + disable/block submit · `formError` optional |
| Offline / network | `formError` · **cấm** fake 200 |
| 401 | Shell auth refresh / re-login (platform) — **không** silent success |
| 4xx/5xx Auth | `formError` «Không đổi được mật khẩu» · giữ form |

## 3. Native solution (dual)

### 3.1 Shared flow

```
Enter ME-PASSWORD (empty SecureFields)
  → local rules idle/ok/bad (length · digit · match)
  → showPass shared toggle (local)
  → btnSave busy «Đang lưu…»
  → POST auth/change-password { currentPassword, newPassword }
  → 200: toastOk → pop/replace toi · session giữ
  → fail/offline: formError · stay
Dirty back → leaveModal DES («Rời khỏi trang?» / «Thay đổi chưa lưu sẽ bị mất.» / Ở lại · Rời đi)
```

### 3.2 iOS (`Linm.RMMS.Mobile.iOS`)

| Item | Spec |
|------|------|
| Screen | `ChangePasswordView` (SwiftUI) · route `/toi/doi-mat-khau` |
| Fields | 3× `LinmSecureTextField` · TopBar `passwordTitle` |
| Rules | 3 Rule rows · idle/ok/bad |
| Submit | `ApiClient` POST `auth/change-password` · Bearer Keychain |
| Feedback | `LinmToast` · kit Confirm leave · **cấm** `UIAlertController` |
| Device AC | type ≥13 · offline formError · no GPS |

### 3.3 Android (`Linm.RMMS.Mobile.Android`)

| Item | Spec |
|------|------|
| Screen | `ChangePasswordScreen` (Compose) · same route |
| Fields | 3× secure TextField kit · TopBar |
| Rules | same policy tone |
| Submit | Retrofit/OkHttp → BFF · Bearer EncryptedSharedPreferences |
| Feedback | `LinmToast` · kit Confirm · **cấm** raw `AlertDialog` system |
| Device AC | type ≥16 · offline formError · no GPS |

### 3.4 BFF / BE work this feature

| Work | Verdict |
|------|---------|
| New Mobile.Bff controller | **không** — Auth NuGet đã có |
| New RMMS WebService endpoint | **không** |
| Step 4b / EF migration | **Skip** |
| OpenAPI overlay | Live `MobileAuthChangePasswordRequest` — Dev bind typed client |

## 4. Gaps → TL tasks (ids)

| ID | Scope | Owner next |
|----|-------|------------|
| GAP-MOB-TDMK-NAV-01 | Push sheet từ `toi` `#mePassword` · back → `toi` | TL → Dev dual |
| GAP-MOB-TDMK-SCR-01 | Dual UI pack · kit SecureField/Rule/Primary/Toast/Confirm | TL → Dev dual |
| GAP-MOB-TDMK-POST-01 | POST Auth live · busy · toast · replace · session giữ | TL → Dev dual |
| GAP-MOB-TDMK-POLICY-01 | Local rules mirror Identity · again local only | TL → Dev dual |
| GAP-MOB-TDMK-LEAVE-01 | Dirty leave kit · DES copy · **cấm** UIAlert | TL → Dev dual |
| GAP-MOB-TDMK-PEER-01 | Dedicated BY-URL · **cấm** gộp `me-profile` | TL gate |
| GAP-MOB-TDMK-OFF-01 | Offline → formError · no offline queue | TL → Dev dual |

**T-\* numbering:** Team-Lead tạo trong `task/toi-doi-mat-khau.md`.

## 5. DoR SA checklist

| Check | Result |
|-------|--------|
| Design confirmed + compact | PASS · design_confirm=approve |
| API từ BFF/URL-MAP · không invent | PASS · POST `auth/change-password` |
| changeScope / formPattern | PASS · new_page sheet · 3 SecureField |
| Offline / session / no GPS | PASS |
| Step 4b skip documented | PASS |
| Peer/parent non-overwrite | PASS |
| solution_confirm | **approve** (autoApprove) |
| Native MFE write | **cấm** this role |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:53:20.000Z |
| versionGate | ok |
| contentHash | sha256:tdmk-sa-20261119a |
| status | confirmed |
| taskId | `task_5b2db114` |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
