# Control hint — toi-doi-mat-khau (sheet · `/toi/doi-mat-khau`)

| | |
|---|---|
| feature | `toi-doi-mat-khau` |
| title | Đổi mật khẩu |
| kind | `sheet` |
| packKind đề xuất | `sheet` (form đổi MK · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `ChangePasswordPage` SSOT) |
| status | **done** |
| taskId | `task_301d897c` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `ME-PASSWORD` |
| ctx | **MISSING** `docs/context/features/toi-doi-mat-khau.md` — cite web + URL-MAP · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/ChangePasswordPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi/doi-mat-khau` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `ChangePasswordPage` · `POST /auth/change-password` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T08:42:00.000Z` |
| thisAction | **Sheet đổi mật khẩu** only · local confirm · POST Auth · back → `toi` |
| parent | `toi` `#mePassword` — **không** gộp shell |
| peer | `me-profile` section pwd — **không** overwrite `me-profile-*` |

**Cấm:** invent `api/v1/doi-mat-khau` · `integration/users/{id}/change-password` admin · ERP.* · mfeStdUrl · gộp profile/settings/forgot · watermark · fake toast ok · gửi `confirmPassword` lên wire · invent export/toolbar.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`toi-doi-mat-khau-bff-endpoints.md`](toi-doi-mat-khau-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-doi-mat-khau-real-data.md`](toi-doi-mat-khau-real-data.md) | 6b bind §A–§F |
| [`toi-doi-mat-khau-action-tree.md`](toi-doi-mat-khau-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet page | `ME-PASSWORD` · `#passwordSheet` | 1 surface scroll form |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter |
| — | Toolbar export | `export: none` | **cấm** invent export |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX cite + Auth live) | Surface |
|----|------------------------|----------------------------|---------|
| GAP-MOB-TDMK-NAV-01 | `toi` row `#mePassword` → `/toi/doi-mat-khau` | Push sheet · back → `toi` | parent · sheet |
| GAP-MOB-TDMK-SCR-01 | Web `ME-PASSWORD` · iOS `#passwordSheet` | Dual Design pack + reviewUrl | screen |
| GAP-MOB-TDMK-POST-01 | Web `changeMyPassword` · Auth POST | POST `auth/change-password` · toast «Đã đổi mật khẩu» · replace → `toi` | CTA |
| GAP-MOB-TDMK-POLICY-01 | Identity: length ≥6 + ≥1 digit · no case/symbol | Local rules + match · **không** wire confirm | field |
| GAP-MOB-TDMK-LEAVE-01 | Native dirty leave modal | Confirm discard · **cấm** raw UIAlert | chrome |
| GAP-MOB-TDMK-PEER-01 | `me-profile` cũng có section pwd | Slug này = dedicated BY-URL · **cấm** gộp profile form | peer |

**Không** đổi (OUT): shell rows khác · `login-forgot` · admin `integration/users/*/change-password` · SettingsBff web ERP.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | |
| Camera | n/a | |
| Offline | yes | POST fail → error copy · **cấm** fake 200 |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer · session **giữ** sau đổi MK (web SSOT) |

## UI control — như thế nào

Màn `ME-PASSWORD` / `#passwordSheet` = 3 SecureField + rule list + primary submit + leave confirm. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | TopBar / LargeTitle | `LinmTopBar` / `LinmLargeTitle` | «Đổi mật khẩu» |
| navBack | BackButton | `LinmTopBar` leading | «Tôi» / system → `toi` · dirty → leave modal |
| currentPassword | SecureField | `LinmSecureTextField` / SecureField | required · `testTag` `currentPassword` |
| newPassword | SecureField | `LinmSecureTextField` | required · policy |
| againPassword | SecureField | `LinmSecureTextField` | local match · **không** wire |
| toggleShowPass | IconButton trail | eye / eye-off | show/hide · aria «Hiện/Ẩn mật khẩu» |
| ruleLength | Rule / Text meta | rule row | «Tối thiểu 6 ký tự» · idle/ok/bad |
| ruleDigit | Rule / Text meta | rule row | «Có ít nhất 1 chữ số» |
| ruleMatch | Rule / Text meta | rule row | «Khớp mật khẩu mới» |
| formError | Text error | error text | need / mismatch / API fail |
| btnSave | PrimaryButton | `LinmPrimaryButton` | «Đổi mật khẩu» · busy «Đang lưu…» · `passwordSave` |
| toastOk | Toast | `LinmToast` | «Đã đổi mật khẩu» · sau POST 200 |
| leaveModal | Confirm | kit confirm `#leave-modal` | dirty back · stay / leave |
| back | Nav back | system | → parent `toi` |

## Fields (`ME-PASSWORD` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Đổi mật khẩu | TopBar title | * | lookup `passwordTitle` | shell title |
| currentPassword | Mật khẩu hiện tại | SecureField | * | local → POST `CurrentPassword` | empty → «Nhập mật khẩu hiện tại và mật khẩu mới.» |
| newPassword | Mật khẩu mới | SecureField | * | local → POST `NewPassword` | ≥6 + digit |
| againPassword | Nhập lại mật khẩu mới | SecureField | * | local only | mismatch → «Mật khẩu nhập lại không khớp.» |
| ruleLength | Tối thiểu 6 ký tự | Rule | * | local | Identity RequiredLength 6 |
| ruleDigit | Có ít nhất 1 chữ số | Rule | * | local | RequireDigit |
| ruleMatch | Khớp mật khẩu mới | Rule | * | local | again === new |
| btnSave | Đổi mật khẩu | PrimaryButton | * | POST | disabled khi !canSubmit / saving |
| btnSaving | Đang lưu… | PrimaryButton busy | | local | |
| toastOk | Đã đổi mật khẩu | Toast | | after 200 | rồi navigate `/toi` replace |
| formError | Không đổi được mật khẩu | Text error | | API / validation | **cấm** fake ok |
| leaveTitle | (DES leave) | Confirm | dirty | local | **cấm** UIAlertController |
| showPass | Hiện / Ẩn mật khẩu | IconButton | | local | shared toggle all fields (web) |

## Không có trên slug `toi-doi-mat-khau` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Shell `#meRoot` / profile PUT / sessions | parent `toi` · `toi-cap-nhat` · `toi-thiet-bi` |
| `/toi/gop-y` · `/toi/ly-trinh` · `/toi/thiet-bi` · `/toi/cap-nhat` | sibling |
| `login-forgot` reset / forgot | slug khác |
| `me-profile` form + section pwd | peer P1 — **cấm** overwrite |
| Admin `integration/users/{id}/change-password` | web users — **OUT** |
| Filter / search / export / map | web **không** |

## Kit map (Design → Dev)

Nguồn `docs/html-to-native-map.md`. Thiếu SecureField trail / rule tone → Design `kit_missing_confirm=implement_kit` (dual).

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `data-zone=ME-PASSWORD` | sheet form | TopBar + scroll |
| `.secret` + trail eye | SecureField + toggle | `LinmSecureTextField` |
| `.rules` / `.ruleOk` / `.ruleBad` | rule list | rule rows idle/ok/bad |
| `.btn` | primary CTA | `LinmPrimaryButton` |
| toast success | toast | `LinmToast` |
| (native leave) | confirm | kit confirm · **cấm** raw |

## UNCLEAR

**none** trên Auth live POST + web copy. Open Q = Design dual HTML + reviewUrl · CTX file MISSING (PO) · leave copy DES (**GAP-MOB-TDMK-LEAVE-01**) — **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `toi-doi-mat-khau` / **sheet** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| controlHint / UNCLEAR | file này · UNCLEAR **none** |
| Action tree | `toi-doi-mat-khau-action-tree.md` |
| BFF | `toi-doi-mat-khau-bff-endpoints.md` · POST `auth/change-password` only |
| real-data | `toi-doi-mat-khau-real-data.md` |
| Next | `/agent-po-mobile` · AC 1 sheet `ME-PASSWORD` + policy + wire entry `#mePassword` |
| autoApprove | ON · full_pipeline `task_301d897c` |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:tdmk-control-20261119a |
| ctxHash | sha256:tdmk-ctx-missing-web-ssot-20261119 |
| demoHash | sha256:tdmk-demo-na-me-password-20261119 |
| status | done |
| taskId | `task_301d897c` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
