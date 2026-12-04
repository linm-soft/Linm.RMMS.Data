# Review — Findings — toi-thiet-bi

> Status: **done** · `review_confirm=fix_gaps` · autoApprove=ON · task `task_380d5672` · 2026-11-19T07:40:00.000Z  
> slash: `/agent-review-mobile` · packKind: list · analyHash: `sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a`

| | |
|--|--|
| Feature | `toi-thiet-bi` |
| Title | [Mobile] Thiết bị đăng nhập · `#sc-toi-thiet-bi` |
| Role | `review` |
| Verdict | **fix_gaps** |
| Ship | **NO** — QA block GAPs open |

## Scope

- changeScope: `new_page` · list sessions · formPattern=N/A (list + revoke confirm) · **cấm** typed CRUD
- Zones: S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · `data-field=device` · `#sc-toi-thiet-bi`
- Dual native: iOS `Presentation/Features/MeDevices` · Android `presentation/feature/medevices` · BFF AuthSessions · **cấm** mfeStdUrl · **cấm ERP.***
- OUT: ipAddress UI · revoke-all UI · filter · export

## Chain check (compact · hash aligned)

| Role | Status | Notes |
|------|--------|-------|
| data_analy | confirmed | ME-DEVICES · GET/POST sessions* · OUT ip/revoke-all |
| po | confirmed | DOD-01..09 · Device AC · parent `toi` `#meDevices` |
| design | confirmed · approve | dual proto · kit confirm+toast · real_view_parity=v1 |
| sa | confirmed · approve | AuthSessions · Step4b SKIP · T-BE n/a |
| team_lead | confirmed · route_a | T-IOS-TTB · T-AND-TTB · T-BE n/a |
| dev | confirmed | VERIFY xcodegen+xcodebuild + assembleDebug + BFF **PASS** |
| qa | **fail** | A10-BFF PASS · A11 simctl launch FAIL · no CORE PNG · visual SKIP |

analyHash: `sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a` — **no version_mismatch**.

## Product / code review

| Check | Result |
|-------|--------|
| Inventory dual (title · hint · label · isCurrent badge · signedInAt/lastSeenAt · logout · confirm · toast) | **PASS** |
| e2e ids: `sc-toi-thiet-bi` · `btn-back` · `devicesHint` · `device-row` · `btn-device-logout` · `btn-confirm-ok/cancel` · `meDevicesConfirm` | **PASS** |
| OUT ipAddress / revokeAll absent iOS+Android UI | **PASS** |
| Confirm kit overlay · **cấm** raw UIAlert/AlertDialog | **PASS** |
| API-01 GET `auth/sessions` · API-02 POST `…/revoke` `{}` + X-Device-Id | **PASS** |
| Revoke current → LogoutUseCase reuse · other → toast + refresh | **PASS** |
| Loading / empty / error + retry | **PASS** |
| Parent push `toi` `#meDevices` · back only · **không** gộp shell | **PASS** |
| Visual CORE vs prototype | **BLOCKED** — no PNG |

Không phát hiện product defect mới ngoài debt QA infra (simctl launch).

## Open GAPs (block ship)

| GAP | Sev | Owner next | Summary |
|-----|-----|------------|---------|
| GAP-QA-E2E-MOB-02 | block | re-QA | simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 |
| GAP-MOB-E2E-VIS-01 | block | re-QA | Thiếu CORE PNG (A3/P6) → cấm PASS visual align |

## review_confirm

**fix_gaps** (autoApprove=ON · **cấm** ship-approve khi QA FAIL / visual BLOCKED).

- Residual: Pending capture → `/agent-qa*` re-run (sim launch OK) → CORE PNG → re-review visual
- **Cấm** re-run e2e / start:std / yarn build / assemble trong role review
- **Cấm** mark feature ship-ready

## Next

1. Pending capture: sửa simctl launch · `yarn e2e-qa-mobile` (chỉ `/agent-qa*`)
2. Capture A3/P6 CORE → align DES-MOB-DEVICES vs prototype
3. Re-review visual khi capture PASS

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/handoff/review-compact.md`
- qa: `specs/toi-thiet-bi/qa/scenarios.md` · `qa/store/toi-thiet-bi/`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md`
