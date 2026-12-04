# Review — Findings — thong-bao

> Status: **done** · `review_confirm=fix_gaps` · autoApprove=ON · task `task_1f7e0e5e` · 2026-11-19T10:45:00.000Z  
> slash: `/agent-review-mobile` · packKind: list · **cấm** e2e / start:std / Step4b @ review

| | |
|--|--|
| Feature | `thong-bao` |
| Title | [Mobile] Thông báo · `#sc-thong-bao` |
| Role | `review` |
| Verdict | **fix_gaps** |
| Ship | **NO** — QA block GAPs open |
| analyHash | `sha256:thong-bao-analy-20261119` |
| skillVersion | `2026.11.18.1` |

## Scope

- changeScope: `new_page` · list inbox · reload + unread mark-read · formPattern=N/A
- Route: `/thong-bao` · DES-MOB-INBOX · OP-02/03/04/06 · `#sc-thong-bao`
- API: GET `notification/inbox?page=1&pageSize=50` · POST `…/{id}/mark-read` · Notification · Step 4b SKIP
- Dual native iOS+Android · peer `ops` same API **không** overwrite · **cấm** mfeStdUrl · **cấm ERP.***
- OUT: filter · mark-all · detail · invent `api/v1/ops` · GAP-F-TB-01/02

## Chain check (compact · hash aligned)

| Role | Status | Notes |
|------|--------|-------|
| data_analy | confirmed | list · GET inbox + mark-read · peer ops no-overwrite |
| po | confirmed | AC-TB-01..15 · GAP-F-TB-01/02 OUT · CTX |
| design | confirmed · approve | dual kit OP-02/03/04/06 · DES-MOB-INBOX |
| sa | confirmed · approve | Notification live · Step4b SKIP |
| team_lead | confirmed · route_a | T-IOS/AND-LIST+MARK · T-BFF/BE n/a |
| dev | confirmed | VERIFY xcodegen+assembleDebug+BFF PASS |
| qa | **failed** | A10 PASS · A11/A9 px · A3/P6 FAIL · store_capture=skip |

Hashes: analy / po / design / sa / tl / dev / qa — **no version_mismatch**.

## Product / code review

| Check | Result |
|-------|--------|
| Spec ↔ implement inventory (title/reload/guest/empty/error/row/mark-read) | **PASS** (prior Dev DoD) |
| FormMode↔API list GET + mark-read POST · no invent CRUD | **PASS** |
| Guest Empty+CTA → login next=/thong-bao · offline mark no queue | **PASS** |
| OUT: filter · mark-all · detail · ERP · mfeStdUrl · peer overwrite | **PASS** |
| Visual CORE vs prototype | **BLOCKED** — no A3/P6 PNG |

Không phát hiện product defect mới ngoài QA runtime GAPs.

## Open GAPs (block ship)

| GAP | Sev | Owner next | Summary |
|-----|-----|------------|---------|
| GAP-QA-STORE-01 | P0 | re-QA | iOS Maestro login stuck · assert `sc-home` FAIL · no A3-CORE |
| GAP-QA-STORE-03 | P0 | re-QA | Android System UI ANR @ launch · no P6-CORE |
| GAP-MOB-E2E-VIS-01 | P0 | re-QA | thiếu CORE PNG → cấm PASS visual align |

## Zones reviewed (ids only)

- DES-MOB-INBOX · OP-02 · OP-03 · OP-04 · OP-06 · `#sc-thong-bao`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html`
- PNG CORE: **none** · A11/A9 under `qa/screens/` + `qa/store/thong-bao/`

## review_confirm

**fix_gaps** (autoApprove=ON · không ship-approve khi QA FAIL block).

- Residual: fix login→home + Android ANR → Pending capture → re-QA (`qa_fail_rollback`)
- Giữ flags: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- **Cấm** re-run e2e / start:std / assemble / Step 4b trong role review
- **Cấm** mark feature ship-ready

## Next

1. `/agent-qa*` re-run sau fix login→home + Android ANR (e2eQa ON queued)
2. Capture CORE PNG → align UX → store_capture khi PASS
3. GAP-F-TB-01/02 OUT unchanged · peer ops no-overwrite

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/review-compact.md`
- qa scenarios / CAPTURE: `specs/thong-bao/qa/`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/STATUS.md`

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 status=fix_gaps taskId=task_1f7e0e5e -->
