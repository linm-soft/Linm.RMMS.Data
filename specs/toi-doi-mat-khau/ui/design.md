# Design — toi-doi-mat-khau (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_50bc43ef`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `toi-doi-mat-khau` |
| Title | [Mobile] Đổi mật khẩu |
| Role | `design` |
| thisAction | Sheet đổi MK only · 3 SecureField + policy + POST · confirm local |
| parent | `toi` `#mePassword` · back · dirty leave confirm · **không** gộp shell |
| peer | `me-profile` section pwd — **cấm** overwrite |
| kit_missing_confirm | **implement_kit** · `LinmSecureTextField` · rule tone · `LinmPrimaryButton` · confirm kit · `LinmToast` dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `ChangePasswordPage` zone `ME-PASSWORD` |
| formPattern | 3 SecureField + rules + primary POST · confirm local only |
| analyHash | `sha256:tdmk-control-20261119a` |
| updatedAt | `2026-11-19T08:55:00.000Z` |
| taskId | `task_50bc43ef` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/toi-doi-mat-khau.md` |
| DEM | **N/A** · zone web `ME-PASSWORD` (hash skip) |
| CH | `_data-analy/toi-doi-mat-khau-control-hint.md` |
| RD | `_data-analy/toi-doi-mat-khau-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · S-TDMK-01 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen push từ `toi` · scroll form · **tabs: none** · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Đổi mật khẩu» + back «Tôi» · **không** TabBar trên slug |
| Action this slug | Local validate · POST `auth/change-password` · toast · replace → `toi` · session **giữ** |
| Leave | Dirty back → confirm kit · **cấm** raw UIAlert |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-PASSWORD` `ME-PASSWORD` `#passwordSheet` | Đổi mật khẩu | form + save |
| `#currentPassword` | Mật khẩu hiện tại | SecureField |
| `#newPassword` | Mật khẩu mới | SecureField |
| `#againPassword` | Nhập lại mật khẩu mới | SecureField local |
| `#rules` | Policy rules | idle / ok / bad |
| `#passwordSave` | Đổi mật khẩu | Primary POST |
| `#formError` | Lỗi | validation / API |
| `#toastOk` | Toast | «Đã đổi mật khẩu» |
| `#leave-modal` | Leave dirty | Ở lại / Rời đi |

### IA lock

```
toi #mePassword → toi-doi-mat-khau / ME-PASSWORD
  mount → empty form (no GET)
  edit → dirty · rules idle→ok/bad
  showPass → shared toggle all SecureFields
  save → local canSubmit → POST { currentPassword, newPassword }
    200 → toast «Đã đổi mật khẩu» · replace → toi · session giữ
    fail → formError · cấm fake 200
  back clean → toi
  back dirty → #leave-modal · Ở lại / Rời đi
```

**Cấm** invent export/filter · wire `confirmPassword` · forgot/reset · admin users change-password · gộp `me-profile` · mfeStdUrl · ERP.* · raw alert.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Đổi mật khẩu | `LinmLargeTitle` / `LinmTopBar` | `passwordTitle` |
| navBack | Tôi | system back | → `toi` · dirty → leave |
| currentPassword | Mật khẩu hiện tại | `LinmSecureTextField` | required · empty → need copy |
| newPassword | Mật khẩu mới | `LinmSecureTextField` | ≥6 + ≥1 digit |
| againPassword | Nhập lại mật khẩu mới | `LinmSecureTextField` | local match · **không** wire |
| showPass | Hiện / Ẩn mật khẩu | trail IconButton | shared toggle all fields |
| ruleLength | Tối thiểu 6 ký tự | Rule row | idle / ok / bad |
| ruleDigit | Có ít nhất 1 chữ số | Rule row | idle / ok / bad |
| ruleMatch | Khớp mật khẩu mới | Rule row | idle / ok / bad |
| formError | Không đổi được mật khẩu / need / mismatch | error text | API / validation |
| btnSave | Đổi mật khẩu | `LinmPrimaryButton` | `#passwordSave` · disabled !canSubmit |
| btnSaving | Đang lưu… | Primary busy | during POST |
| toastOk | Đã đổi mật khẩu | `LinmToast` | after 200 |
| leaveTitle | Rời khỏi trang? | confirm kit | `#leave-modal` |
| leaveBody | Thay đổi chưa lưu sẽ bị mất. | confirm body | DES leave |
| leaveStay | Ở lại | secondary | dismiss |
| leaveGo | Rời đi | danger/primary | discard → `toi` |
| export / map / forgot | — | **OUT** | **cấm** invent |

## 4. States

| State | UI |
|-------|-----|
| empty | form blank · rules idle · save disabled |
| editing | dirty · rules tone · canSubmit derived |
| invalid | formError need / mismatch · save disabled |
| saving | busy «Đang lưu…» · fields disabled |
| success | toast · navigate replace `/toi` |
| fail | formError · **cấm** fake ok · session giữ |
| leave-confirm | `#leave-modal` dirty back |
| offline | formError · **cấm** fake 200 |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | `ME-PASSWORD` · `#passwordSheet` · `DES-MOB-PASSWORD` |
| SSOT | control-hint · ChangePasswordPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back Tôi · title Đổi mật khẩu
[form]       #passwordSheet · 3 SecureField + shared eye
[rules]      length · digit · match · idle/ok/bad
[error]      #formError
[cta]        #passwordSave Đổi mật khẩu / Đang lưu…
[toast]      #toastOk Đã đổi mật khẩu
[leave]      #leave-modal dirty discard
[OUT]        export · filter · TabBar · forgot · wire confirm
```

## 6. Kit / tokens

| Token | Value |
|-------|-------|
| primary | `#0C84C0` |
| deep | `#086A9A` |
| success | `#3CB448` |
| danger | `#F03C30` |
| surface | `#F2F2F7` |
| card radius | 12–16 |
| type | ≥13 / 16 |

**kit_missing_confirm:** `implement_kit` — `LinmSecureTextField` trail eye · rule tone · `LinmPrimaryButton` · confirm · `LinmToast` dual.

## 7. design_confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** |
| autoApprove | ON |
| board | dual `ios/index.html` · `android/index.html` (**GAP-MOB-DES-PFX-01**) |
| next | `/agent-sa-mobile` · then TL · Dev iOS+Android |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:55:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:tdmk-control-20261119a |
| status | done |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
