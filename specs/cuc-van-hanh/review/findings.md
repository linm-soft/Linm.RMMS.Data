# Review — Findings — cuc-van-hanh

> Status: **done** · `review_confirm=fix_gaps` · autoApprove=ON · task `task_fdcd58e7` · 2026-11-19T16:49:00.000+07:00  
> slash: `/agent-review-mobile` · packKind: hub · contentHash: `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea`

| | |
|--|--|
| Feature | `cuc-van-hanh` |
| Title | [Mobile] Cục vận hành · `#sc-cuc-van-hanh` |
| Role | `review` |
| Verdict | **fix_gaps** |
| Ship | **NO** — QA block GAPs open |

## Scope

- changeScope: `new_page` · hub KPI + date filter · formPattern=N/A · Step 4b N/A
- Route: `/cuc/:khuKey/van-hanh` · native `cuc-van-hanh` · `#sc-cuc-van-hanh` · `data-testid=cuc-ops`
- API: `GET cuc/zones/{code}/dashboard?from&to` · BFF MobileApiProxy 1:1 · **cấm** invent · **cấm** mfeStdUrl · **cấm ERP.***
- Dual native: iOS + Android · zones NAV·FILTER·SHEET·LEAD·WORK·EMPTY·ERROR·LOADING

## Chain check (compact · hash aligned)

| Role | Status | Notes |
|------|--------|-------|
| data_analy | confirmed | hub RO · GET dashboard · siblings pending |
| po | confirmed | AC-CVH-01..12 · AC-OUT-01 · DoD GET 7 counts |
| design | confirmed · approve | dual proto · hashSkip · DES-MOB-CUC-VAN-HANH |
| sa | confirmed · approve | reuse live GET · Step 4b N/A · soft cache optional |
| team_lead | confirmed · approve | T-IOS-CVH + T-AND-CVH · T-BE n/a · route_confirm |
| dev | confirmed | VERIFY xcodegen+assembleDebug+BFF PASS · debt entry/siblings |
| qa | **failed** | A10 PASS · A11/A9/A3/P6 FAIL · store_capture=skip |

analyHash / contentHash: `sha256:a87f4189…ba8f9ea` — **no version_mismatch**.

## Product / code review

| Check | Result |
|-------|--------|
| Spec ↔ implement inventory (title/filter/sheet/3 lead + work×4/empty/error/retry/skel) | **PASS** (prior Dev DoD) |
| FormMode↔API read-only GET by zone+from+to · no invent CRUD | **PASS** |
| Cards: inspect→cuc-phien live · patrol/incident/work toast sibling pending | **PASS** (cấm list bind) |
| OUT: ERP · mfeStdUrl · MapLibre · toolbar/export · hardcode counts | **PASS** |
| Visual CORE vs prototype | **BLOCKED** — no PNG |

Không phát hiện product defect mới ngoài debt đã ghi (cuc-khu entry missing · sibling pending_confirm · soft cache skip).

## Open GAPs (block ship)

| GAP | Sev | Owner next | Summary |
|-----|-----|------------|---------|
| GAP-QA-E2E-MOB-02 | block | re-QA | Pixel_2 adb drop lúc CLI · early-stop · no CORE PNG |
| GAP-MOB-E2E-VIS-01 | block | re-QA | Align blocked · thiếu PNG → cấm PASS visual |

## review_confirm

**fix_gaps** (autoApprove=ON · không ship-approve khi QA FAIL block).

- Residual: giữ Pixel_2 adb stable → re-QA (`qa_fail_rollback` / Pending capture)
- Giữ flags: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- **Cấm** re-run e2e / start:std / assemble / Step 4b trong role review
- **Cấm** mark feature ship-ready

## Next

1. `/agent-qa*` re-run sau khi emulator adb ổn định (e2eQa ON queued)
2. Capture CORE PNG → align UX → store_capture khi PASS
3. Siblings `giam-sat` / `cuc-phien` / `van-de` / `cong-viec` vẫn `pending_confirm` (cấm auto start · cấm list bind)

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/handoff/review-compact.md`
- qa scenarios / CAPTURE: `specs/cuc-van-hanh/qa/`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md`
