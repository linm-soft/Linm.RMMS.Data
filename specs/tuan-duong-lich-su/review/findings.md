# Review — Findings — tuan-duong-lich-su

> Status: **fix_gaps** · writtenAt `2026-11-20T11:15:00.000Z` · task `task_8add0960`  
> slash `/agent-review-mobile` · autoApprove=ON · e2eQa=ON (queued — **cấm** re-run e2e ở Review)

| | |
|--|--|
| Feature | `tuan-duong-lich-su` |
| Title | [Mobile] Nhật ký tuần đường (lịch sử) |
| Role | `review` |
| packKind | `list` |
| changeScope | `new_page` (HistoryPage SSOT · cite peer `patrol-history` · BY-URL `/tuan-duong/lich-su`) |
| review_confirm | **fix_gaps** |
| contentHash | `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` |
| priorQaHash | `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` |
| priorDevHash | `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` |
| skillVersion | agent-review-mobile **2026.11.18.1** |

## Verdict

**fix_gaps** — Spec → Design → SA → TL → Dev **aligned** (type lock `Tuần đường` · dual cite peer PatrolHistory · Dev VERIFY iOS+Android+BFF PASS). QA **FAIL** blocks ship: `GAP-QA-E2E-LAUNCH-01` (simctl `org.linmsoft.rmms` code=4) · `GAP-MOB-E2E-VIS-01` (no A3/P6 PNG · visual SKIP · store_qa=skip). A10-BFF PASS only. **Cấm** `review_confirm=approve` khi CORE vision open.

## Gate checklist

| Gate | Result | Notes |
|------|--------|-------|
| Chain compact (data_analy→qa) | PASS | All exist · contentHash family `abe24fea…` · UNCLEAR=none |
| changeScope / formPattern | PASS | new_page list journal · GET check-ins · filter sheet ≠ dirty form · **không** POST |
| API / §B / type lock | PASS | `GET patrol/check-ins?patrolType=Tuần đường` · scope patrol-journal · **cấm** ERP.* / invent / sessions primary |
| Design zones DES-MOB-TDLS-LIST | PASS | `#sc-patrol-history` · history-search · filter chip/sheet · journal day→ca→points |
| Dev dual native | PASS | cite peer `PatrolHistory*` · T-TDLS-IOS/AND-01..04 done · xcodegen/assemble/BFF prior PASS |
| Security (token / company / alert) | PASS (code prior) | Keychain / EncryptedPrefs · Bearer + X-Company-Id · toast only · read-only list · GPS N/A |
| DTO parity iOS=Android=BFF | PASS (spec) | check-ins search DTO · live-only · last-good Toast · **cấm** demoItems |
| QA e2e | **FAIL** | 1-run HARD · A11/A9/A3/P6/P6-2 FAIL · Maestro SKIP |
| Visual align | **SKIP** | no CORE PNG under `qa/screens/` · **cấm** PASS visual / Aligned |
| Step 4b / migration | N/A | reuse BFF proxy · T-BE n/a |
| mfeStdUrl | N/A | native_dual · **cấm** |
| Crawl / sibling | N/A this run | e2e cấm ở Review · sibling `tuan-duong-detail` already `pending_confirm` |

## Findings

### P0 — blocking (ship)

1. **GAP-QA-E2E-LAUNCH-01** — `simctl launch` FAIL `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4) after A10-BFF PASS · cold-start iOS blocked · Maestro never started.  
   - Fix: ensure app installed on iPhone 17 Pro Max sim → Pending capture re-QA (`/agent-qa-mobile` only).  
   - **Cấm** re-run e2e / Maestro / xcodebuild / assemble trong Review.

2. **GAP-MOB-E2E-VIS-01** — no CORE PNG (A3/P6) · visual SKIP · store_qa=skip · **cấm** align Must claim.  
   - Fix: after install · re-QA capture CORE → visual align vs prototype `#sc-patrol-history`.

### P1 — residual (non-blocking ship once QA PASS)

3. **GAP-MOB-TDLS-MAP-01** — URL-MAP docs still cite `GET /patrol/sessions` · live = check-ins (SA lock) · docs align later · **không** block.
4. Sibling `tuan-duong-detail` — pending_confirm · stub OK (cite · **cấm** auto start).
5. Store submit (`PrivacyInfo.xcprivacy` / Play Data safety) — Accept P2 → `/review-app-submit` (not this slug gate).

### Closed / no invent

- No ERP.* · no invent history API · no sessions-as-primary · no Excel · no fake/demo rows · no mfeStdUrl.
- route_a · T-TDLS-IOS/AND-01..04 **done** (Dev) · T-TDLS-QA-01 **fail** · T-BE n/a.

## Evidence (paths only)

- compact priors: `handoff/{data_analy,po,design,sa,team_lead,dev,qa}-compact.md`
- CAPTURE: `qa/store/tuan-duong-lich-su/CAPTURE.md` · verdict FAIL · PNG missing
- scenarios: `qa/scenarios.md` · ok:false
- implement: `implement/ios.md` · `implement/android.md`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history`

## review_confirm

| Field | Value |
|-------|-------|
| decision | **fix_gaps** |
| autoApprove | ON (applied) |
| reason | QA e2e FAIL + visual SKIP (CORE open) — **không** approve ship |
| next | Install app on sim · `/agent-qa-mobile` re-QA (Pending capture) · rồi re-Review visual |
| queue | role DoR PASS (findings+compact) · **không** claim product PASS |

## Cấm

- implement · e2e / start:std / yarn build · Step 4b · ERP.* · mfeStdUrl · start role khác trong task này · GenerateImage

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 -->
