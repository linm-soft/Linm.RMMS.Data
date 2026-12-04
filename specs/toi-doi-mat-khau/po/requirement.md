# PO — Requirement — toi-doi-mat-khau

> Status: **confirmed** · autoApprove=ON · task `task_e62f1f55` · `/agent-po-mobile`  
> changeScope=`new_page` · packKind=`sheet` · lane=`mobile` · **cấm** mfeStdUrl · **cấm** ERP.*

| | |
|--|--|
| Feature | `toi-doi-mat-khau` |
| Title | [Mobile] Đổi mật khẩu — sheet Auth POST |
| Role | `po` |
| changeScope | `new_page` (native greenfield · web `ChangePasswordPage` SSOT) |
| packKind | `sheet` (form đổi MK · **cấm** typed CRUD / Kind A–G / erp-form-context) |
| formPattern | 3 SecureField + policy rules + primary POST · confirm local only |
| Pattern | Full-screen sheet · TopBar/LargeTitle · scroll form |
| thisAction | **Sheet đổi mật khẩu** only · 1 action = 1 feature · POST Auth |
| parent | `toi` `#mePassword` — **không** gộp shell |
| peer | `me-profile` section pwd — **cấm** overwrite |
| autoApprove | ON · handoff Design không chờ board |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e / start:std ở role này |
| analyHash | `sha256:tdmk-control-20261119a` (hash skip · **cấm** re-scan demo) |

**Cấm:** invent `api/v1/doi-mat-khau` · `integration/users/*/change-password` · wire `confirmPassword` · forgot/reset · gộp `me-profile` / shell `toi` · `mfeStdUrl` · ERP.* · raw `UIAlert`/`AlertDialog` · fake toast 200 · invent export/filter · re-scan demo (`GAP-PO-DEMO-RESCAN-01`).

## Mục tiêu

Màn **Đổi mật khẩu** (`/toi/doi-mat-khau`) trên iOS + Android: form 3 SecureField + rule policy (Identity ≥6 + digit + match local), POST `auth/change-password` qua Mobile.Bff, toast «Đã đổi mật khẩu», navigate `/toi` replace, **giữ session**. Dirty back → kit leave confirm. Persona: user đã đăng nhập từ tab **Tôi** row `#mePassword`.

## DoD / KPI

| ID | Đo được |
|----|---------|
| DOD-01 | Mở sheet → form empty · **không** GET load · **cấm** mock password SSOT |
| DOD-02 | Empty current/new → «Nhập mật khẩu hiện tại và mật khẩu mới.» · **không** POST |
| DOD-03 | New <6 hoặc thiếu digit → rule bad · Primary disabled / block submit |
| DOD-04 | again ≠ new → «Mật khẩu nhập lại không khớp.» · **không** wire again |
| DOD-05 | canSubmit → Primary «Đổi mật khẩu» · busy «Đang lưu…» · POST `{ currentPassword, newPassword }` only |
| DOD-06 | POST 200 → toast «Đã đổi mật khẩu» · replace → `toi` · session **giữ** |
| DOD-07 | POST fail / offline → formError «Không đổi được mật khẩu» · **cấm** fake ok · back vẫn được |
| DOD-08 | Dirty back → leave confirm kit · stay/leave · **cấm** raw alert |
| DOD-09 | Dual iOS+Android zone `ME-PASSWORD` · `#passwordSheet` · show/hide trail · typography label≥13 · field≥16 |

## Context / Demo inventory

| ID | Path | Loại | Notes |
|----|------|------|-------|
| CTX-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-doi-mat-khau.md` | feature CTX | P0 · PO tạo từ web + URL-MAP |
| DEM-01 | **N/A** · zone web `ME-PASSWORD` | web ChangePasswordPage | packKind=sheet · hash skip · **cấm** crawl DemoRoot |
| CH-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-control-hint.md` | controlHint | status=done · contentHash `sha256:tdmk-control-20261119a` |
| RD-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-real-data.md` | real-data §A+§B | PASS |
| AT-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-action-tree.md` | action-tree | 1 sheet · submit POST · back leave |
| BFF-01 | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-doi-mat-khau-bff-endpoints.md` | BFF | POST auth/change-password only |
| WEB-01 | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/ChangePasswordPage.tsx` | web SSOT | cite only |
| MAP-01 | `docs/html-to-native-map.md` | kit map | SecureField / rules / Primary / Toast / Confirm |

## § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet page | `ME-PASSWORD` · `#passwordSheet` | 1 surface scroll form |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter |
| — | Toolbar export | `export: none` | **cấm** invent |

## § Screens (this feature only)

### S-TDMK-01 — Sheet `ME-PASSWORD`

| Zone | Controls | Behavior |
|------|----------|----------|
| Nav | TopBar/LargeTitle «Đổi mật khẩu» · back | → parent `toi` · dirty → leave modal |
| Fields | current / new / again SecureField | required · again local only |
| Rules | ruleLength / ruleDigit / ruleMatch | idle/ok/bad · Identity mirror |
| Toggle | showPass trail | Hiện/Ẩn · shared all fields |
| CTA | btnSave Primary | POST · busy Đang lưu… · disabled !canSubmit |
| Feedback | toastOk / formError | after 200 / fail · **cấm** fake ok |
| Leave | leaveModal Confirm | dirty discard · **cấm** UIAlert |

**Cấm trên S-TDMK-01:** shell `#meRoot` · siblings `/toi/gop-y|ly-trinh|thiet-bi|cap-nhat` · peer `me-profile` form · filter/export/map · forgot · admin change-password · wire confirm.

## Inventory → controlHint (cite analy)

| id | label | controlHint | AC owner |
|----|-------|-------------|----------|
| pageTitle | Đổi mật khẩu | TopBar / LargeTitle | **toi-doi-mat-khau** |
| currentPassword | Mật khẩu hiện tại | SecureField | POST `currentPassword` |
| newPassword | Mật khẩu mới | SecureField | POST `newPassword` · policy |
| againPassword | Nhập lại mật khẩu mới | SecureField | local match · **không** wire |
| ruleLength | Tối thiểu 6 ký tự | Rule | Identity RequiredLength 6 |
| ruleDigit | Có ít nhất 1 chữ số | Rule | RequireDigit |
| ruleMatch | Khớp mật khẩu mới | Rule | again === new |
| showPass | Hiện / Ẩn mật khẩu | IconButton trail | local toggle |
| btnSave | Đổi mật khẩu | PrimaryButton | POST · busy |
| toastOk | Đã đổi mật khẩu | Toast | after 200 |
| formError | Không đổi được mật khẩu | Text error | validation / API |
| leaveModal | (DES leave) | Confirm kit | dirty back · **cấm** raw |
| export / map / forgot | — | **OUT** | **cấm** invent |

## § Grid AC

**N/A** — packKind=`sheet` form write · **không** Kind B toolbar/config grid.

## § Report AC

**N/A**

## § Leave

| Case | Expected |
|------|----------|
| Clean back | → `toi` ngay |
| Dirty back | kit Confirm stay/leave · **cấm** UIAlertController / AlertDialog raw |
| Leave copy | DES dual (`GAP-MOB-TDMK-LEAVE-01`) — **không** bịa final string ở PO |

## § Device AC

| Case | Expected |
|------|----------|
| Offline / POST fail | formError · **không** fake 200 · **không** native alert |
| GPS deny | N/A (GPS=n/a) |
| Leave dirty | Confirm kit (xem § Leave) |
| Token | Keychain / Encrypted · Bearer · session **giữ** sau đổi MK |
| Dual parity | zone `ME-PASSWORD` · VN copy khớp web · kit SecureField/Rule/Primary/Toast/Confirm |
| Type size | label/tab ≥13 · field ≥16 |
| Push / camera / biometric | N/A |
| Show/hide | trail eye · aria Hiện/Ẩn |

## API (this slug)

| Call | Role |
|------|------|
| `POST mobile-bff/api/v1/auth/change-password` | Body `{ currentPassword, newPassword }` |
| again / confirm | **local only** — **không** wire |
| GET load | **none** |
| `integration/users/*/change-password` | **OUT** |
| invent `doi-mat-khau` | **cấm** |

real-data §A/B: **PASS** · map: none · progress: one-shot write (idle→validating→saving→ok/fail).

## Action tree (1 action = 1 feature)

```
toi  ← parent · #mePassword · không implement
└── toi-doi-mat-khau  ← this turn · sheet ME-PASSWORD
    ├── back → toi (dirty → leave confirm)
    ├── toggle show/hide (local)
    ├── validate rules (local)
    └── submit change-password (POST → toast → /toi replace)
```

**Không enqueue:** forgot/reset · me-profile · siblings · typed CRUD (`GAP-MOB-ACT-01/02/07`).

## Open questions

**none** · leave copy final = Design dual · reviewUrl = Design next.

## Assign

| Field | Value |
|-------|-------|
| next | `/gen-mobile-design` / Design mobile |
| after Design | `/agent-sa-mobile` |
| after TL | `devSlash` = `/agent-dev-ios` + `/agent-dev-android` |
| QA | `/agent-qa*` · e2eQa ON (queued) |

## Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `toi-doi-mat-khau` / **sheet** |
| phase_from / phase_to | `po` **confirmed** → `design` |
| STATUS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/STATUS.md` |
| Context / Demo / DI | CTX-01 · DEM=N/A zone `ME-PASSWORD` · DI=N/A |
| controlHint / UNCLEAR | CH-01 · UNCLEAR **none** |
| real-data | RD-01 §A+§B PASS |
| Screens / Pattern / Leave | S-TDMK-01 Full sheet · Leave dirty confirm · Grid/Report AC N/A |
| peerStdUrl / reviewUrl | peerStdUrl= — (**cấm** mfeStdUrl) · reviewUrl= (Design ghi sau prototype) |
| APIs | POST auth/change-password only · confirm local |
| Open questions | none (leave copy DES) |
| Next AskQuestion | `design_confirm` (autoApprove=ON → tự confirm khi DoR Design PASS) |
| compact | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-doi-mat-khau/handoff/po-compact.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:50:00.000Z |
| versionGate | ok |
| contentHash | sha256:tdmk-control-20261119a |
| status | confirmed |
| taskId | task_e62f1f55 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
