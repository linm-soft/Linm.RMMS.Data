# Review — Findings — tai-san-ket-cau

| Field | Value |
|-------|-------|
| feature | `tai-san-ket-cau` |
| role | `review` · `/agent-review-mobile` |
| taskId | `task_3e9ab517` |
| packKind | `hub` |
| changeScope | `new_page` (hub type-grid Live · **cấm** typed CRUD) |
| status | **confirmed** |
| review_confirm | **approve** (autoApprove ON) |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| writtenAt | `2026-11-19T15:33:28.000Z` |
| contentHash | `sha256:tsk-3e9ab517+static-dual-pass+qa-e2e-debt` |

## Verdict

**PASS (static code review)** · dual native hub `#sc-tai-san-ket-cau` khớp PO/Design/SA/TL/Dev · **cấm** invent asset/kcht · **cấm** ERP.* · **cấm** mfeStdUrl.

E2E QA runtime **FAIL** (prior `task_9fb0cdaf`) = **infra/debt** — không phải defect feature code → **không** `fix_gaps` code · capture/relaunch = queue Pending / `qa_fail_rollback` (**cấm** e2e @review).

## Checklist

| Gate | Result | Notes |
|------|--------|-------|
| AC AK-03 search client fold | **PASS** | iOS+Android `filtered` name/code |
| AC AK-04/06 Live grid pageSize 200 | **PASS** | `executeOutcome(page:1, pageSize:200)` · 3-col pict · `LinmAssetKchtPict` |
| AC AK-05 empty/filter/error+retry · toast | **PASS** | phases · toast danger · **cấm** alert |
| guestGate · no GET | **PASS** | guest early-return · CTA → trang-chu |
| tile → list?type= | **PASS** | `onOpenList(code)` · Android `asset-list/type/{type}` |
| hub tileKcht → ket-cau | **PASS** | TaiSan `onOpenKetCau` · **cấm** toast |
| route `/tai-san/ket-cau` · alias `/asset/kcht` | **PASS** | FeatureDeepLink dual · **≠** hang-muc `#sc-asset-kcht` |
| a11y / testTag | **PASS** | `sc-tai-san-ket-cau` · `search` · `ak-04` · `typeTile-*` · guest/retry |
| Dev VERIFY build | **cite PASS** | iOS xcodegen+iPhone 17 Pro · Android assembleDebug · BFF (dev-compact) |
| Visual / CORE PNG | **N/A** | GAP-QA-STORE-01 · **cấm** static-only e2e PASS |
| E2E Maestro | **FAIL cite** | GAP-QA-E2E-02 launch bundle mismatch |

## Findings

### P0 / P1 (feature code)
- **none**

### Debt (non-blocking code · blocking visual ship)

| Id | Sev | Summary | Owner |
|----|-----|---------|-------|
| GAP-QA-E2E-02 | High (infra) | simctl launch `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` (code=4) | QA Pending capture / e2e config |
| GAP-QA-STORE-01 | Med | `qa/screens/` empty · no A3/P6 PNG | QA capture |
| GAP-MOB-E2E-VIS-01 | Med | visual align N/A | QA after PNG |

### Notes
- Pattern Hub type-grid · FormMode=none · Step 4b N/A · T-BE/T-BFF/T-KIT n/a
- Peer cite `tai-san-danh-sach` done · parent `tai-san` · **cấm** gộp hang-muc dashboard
- Review **không** chạy yarn build/e2e/start:std (roleOnly review)

## review_confirm

**approve** · autoApprove ON · DoR static PASS · next pipeline = Pending capture / chain stop roleOnly (GAP-PKT-ROLE-01).

## Full paths
- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/handoff/review-compact.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/STATUS.md`
