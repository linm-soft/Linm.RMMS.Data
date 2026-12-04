# Review — Findings — luu-tru

> Status: **done** · `review_confirm=fix_gaps` · autoApprove=ON · task `task_0e43419f` · 2026-11-19T12:26:35.000Z  
> slash: `/agent-review-mobile` · packKind: list · **cấm** e2e / start:std / Step4b @ review

| | |
|--|--|
| Feature | `luu-tru` |
| Title | [Mobile] Dữ liệu lưu trữ · `#sc-luu-tru` |
| Role | `review` |
| Verdict | **fix_gaps** |
| Ship | **NO** — QA block GAPs open |
| analyHash | `sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507` |
| skillVersion | `2026.11.18.1` |

## Scope

- changeScope: `new_page` · phone list · segment local · route `/luu-tru` · alias `/offline`
- Screen: DES-MOB-PAT-OFFLINE · `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate · `#btn-sync`
- Sync DoD: checkIn → POST `patrol/sessions/{sessionId}/check-ins` · incident+body → POST `incident/incidents` · 2xx-only clear · thiếu body = keep
- offline-batch: optional receipt after OK · RecordCount=ok · **không** apply DB
- Store: peer `linm.offline.queue.v1` · **cấm** GET queue · **cấm** fork DTO
- Dual native iOS+Android · BFF proxy · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- OUT: invent GET · clear-all · FilterBar/Export · Kind B · e2e@review

## Chain check (compact · hash aligned)

| Role | Status | Notes |
|------|--------|-------|
| data_analy | confirmed | new_page · OfflineQueue · peer patrol-offline |
| po | confirmed | AC-D-01..11 · AC-T-01 · AC-F-01..09 · incident P2 chốt |
| design | confirmed · approve | dual proto · hashSkip · `#sc-luu-tru` |
| sa | confirmed · approve | peer API reuse · Step4b N/A |
| team_lead | confirmed · route_a | T-IOS-LT + T-AND-LT · T-BE/T-BFF n/a |
| dev | confirmed | VERIFY xcodegen+assembleDebug+BFF PASS |
| qa | **failed** | A10 PASS · A11/A9/A3/P6 FAIL · store_capture=skip |

Hashes: analy/po/design/sa/tl/dev share `sha256:e65ac6…dfc507` — **no version_mismatch**.

## Product / code review

| Check | Result |
|-------|--------|
| Spec ↔ implement inventory (nav/seg/banner/card/empty/guest/sync/toast) | **PASS** (prior Dev DoD) |
| FormMode↔API local list · POST check-ins · POST incidents P2 · optional offline-batch | **PASS** |
| 2xx-only clear · thiếu incidentBody = keep · **cấm** clear-all | **PASS** |
| Guest Empty+CTA · toast no alert · dual kit · entry homeTile/meOffline/patrolQuick | **PASS** |
| OUT: invent GET · ERP · FilterBar/Export · mfeStdUrl · Step 4b | **PASS** |
| Visual CORE vs prototype | **BLOCKED** — no A3/P6 PNG |

Không phát hiện product defect mới ngoài QA runtime/infra GAPs.

## Open GAPs (block ship)

| GAP | Sev | Owner next | Summary |
|-----|-----|------------|---------|
| GAP-QA-E2E-MOB-02 | P0 | re-QA | `adb install` · `emulator-5554 not found` · early-stop sau A10 |
| GAP-MOB-E2E-VIS-01 | P0 | re-QA | thiếu CORE PNG → **cấm** PASS visual align |
| store_capture | — | skip | FAIL default · Pending capture sau re-QA PASS |

## Zones reviewed (ids only)

- DES-MOB-PAT-OFFLINE · `#sc-luu-tru` · NAV · SEG · BANNER · CARD · empty · guestGate · `#btn-sync`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html#sc-luu-tru`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html#sc-luu-tru`
- PNG CORE: **none** under `qa/screens/`

## review_confirm

**fix_gaps** (autoApprove=ON · không ship-approve khi QA FAIL block).

- Residual: `qa_fail_rollback` — Pixel_2 adb stable + store bundle → Pending capture → re-QA
- Giữ flags: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · ios-phase=`phase1_iphone`
- **Cấm** re-run e2e / start:std / assemble / Step 4b trong role review
- **Cấm** mark feature ship-ready

## Next

1. `/agent-qa*` re-run sau Pixel_2 adb stable (e2eQa ON queued · `qa_fail_rollback`)
2. Capture CORE PNG → align UX → store_capture khi PASS
3. Peer patrol-offline / web-rmms-offline no-overwrite · sync DoD unchanged

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/handoff/review-compact.md`
- qa CAPTURE: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/qa/store/luu-tru/CAPTURE.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md`

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 status=fix_gaps taskId=task_0e43419f -->
