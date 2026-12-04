# Review — Findings — ban-do

> Status: **blocked** · `review_confirm` = **fix_gaps** (autoApprove ON) · task `task_95eae5a7`  
> Slash: `/agent-review-mobile` · packKind=`map` · **cấm** e2e/crawl ở role này (VERIFY GATE · queued `/agent-qa*`)

| | |
|--|--|
| Feature | `ban-do` |
| Title | [Mobile] Bản đồ tài sản (`/ban-do`) |
| Role | `review` |
| writtenAt | `2026-11-19T00:15:00.000Z` |
| prior QA | compact=`blocked` · CAPTURE **FAIL** · PNG **none** · next=`qa_fail_rollback` |

## Verdict

**fix_gaps** — **cấm** `review_confirm` PASS / `phase=done`. QA E2E không chứng CORE dual-OS · store capture skip · vision align không thể đóng. Dev/SA/Design Must (doc) OK · security baseline OK trên reuse GisMap.

## Counts

| Severity | Open | Notes |
|----------|------|-------|
| P0 | **2** | GAP-QA-STORE-01 · GAP-QA-STORE-03 (launch/capture) |
| P1 | **2** | GAP-MOB-E2E-VIS-01 · GAP-QA-REAL-01 |
| P2 | **0** | — |
| Must align (design) | **0** | demo-parity Must đóng |
| OMS R1–R11 (doc) | PASS claimed | vision **unproven** |

## Checklist

### Security / store (Step 2–5b)

| Check | Result | Evidence |
|-------|--------|----------|
| Keychain / encrypted token | **PASS** | `KeychainTokenStore` · AppContainer |
| `X-Company-Id` | **PASS** | `ApiClient` header |
| IDOR `{id}` | **PASS** (reuse) | focus `asset/road-assets/{id}` · tenant header · no BanDo fork API |
| No plaintext JWT / `alert` on map | **PASS** | GisMap* no `UIAlert`/`demoItems` |
| PrivacyInfo / Data safety / HTTPS | **N/A-P1** | map view-only · no new signup/listing A4 |
| GAP-MOB-REAL-02 demoItems source | **PASS** | reuse live gis GET · **cấm** demoItems |

### DTO / dual (Step 4)

| Check | Result |
|-------|--------|
| DTO iOS=Android=Web (gis peer) | **PASS** (SA/Dev) · no invent ban-do |
| GAP-TYP-01 / GAP-TAB-01 | **PASS** (demo-parity) · tabs none on map |
| Dual chrome SEARCH/LAYER/CORRIDOR | **DEFER platform-OK** (PO §7) |

### UI align (Step 5c)

| Check | Result |
|-------|--------|
| `ui/review/demo-parity.md` Must | **PASS** (0 Must mở) |
| `align-ux.md` | **missing** · N/A (design dùng demo-parity) |
| QA CORE shots 2 OS vs prototype | **FAIL** · `GAP-MOB-E2E-VIS-01` · `qa/screens` empty |
| GAP-MOB-ALIGN-* / UX-COLOR / UX-COMP | **OPEN via VIS** — không chứng runtime |

### E2E crawl / clickable (Step 5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** (roleOnly review · packet **cấm** e2e) |
| `CLICKABLES.md` / GAP-MOB-ACT-03 | **N/A** đến khi QA green + crawl |
| Enqueue sibling | **không** (chưa crawl · **cấm** GAP-MOB-ACT-06 premature) |

### Real data (Step 5e)

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 | **PASS** (implement live) |
| GAP-QA-REAL-01 | **OPEN** — A10-BFF health PASS only · UI map không chứng BFF/DB |
| A10-BFF | PASS (:5202) |

### OMS map R1–R11 (agent-dev-oms-map)

| # | Doc (implement) | Review |
|---|-----------------|--------|
| R1 live | PASS | **COND** — no runtime PNG |
| R2 basemap clip · 0 OSM.org | PASS | COND |
| R3 title/aria | — | COND (a11y ids design) |
| R4/R4b full fill | PASS | COND |
| R4c chrome host→bar | PASS peer | COND |
| R4e no 3D placeholder | PASS (PO OUT) | PASS |
| R5/R5b zoom | peer | COND |
| R6/R6b icons | peer | COND |
| R7/R7b/R7c corridor+popup | PASS | COND |
| R8–R9 OSRM/snap | peer / N/A draw | DEFER peer |
| R10 z overlay | N/A FormMode none | N/A |
| R11 fit VN clip | PASS | COND |
| R-UX / R-LEAVE | Leave N/A · dual chrome OK | COND |

**COND** = không nâng PASS review khi thiếu CORE vision.

## Open gaps (Must close trước PASS)

| Id | Sev | Action |
|----|-----|--------|
| GAP-QA-STORE-01 | P0 | Fix CLI launch bundle (`org.linmsoft.rmms` vs `com.drvn.rmms.store`) · re-QA iPhone CORE |
| GAP-QA-STORE-03 | P0 | Re-QA Android Pixel CORE sau launch fix |
| GAP-MOB-E2E-VIS-01 | P1 | Capture PNG dual-OS `#sc-ban-do` · vision vs prototype |
| GAP-QA-REAL-01 | P1 | Chứng map overlay từ BFF/DB trên device (không chỉ health) |

## review_confirm (autoApprove ON)

**Answer: `fix_gaps`**

- next: `qa_fail_rollback` → fix launch/store harness → `/agent-qa-mobile` re-run 1× → rồi mới re-open Review  
- scoped Dev: **không** (không P0 code feature; P0 = QA infra/bundleId)  
- align-ux Must runtime: reopen sau PNG  
- **cấm** mark feature `done` · **cấm** chain QA e2e trong task review này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-review-mobile |
| skillVersion | 2026.08.31.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| versionGate | ok (SSOT mobile · autoApprove keep) |
| contentHash | sha256:review-ban-do-fix-gaps-20261119 |
| taskId | `task_95eae5a7` |
| reviewHash | sha256:qa-fail+no-png+security-pass |

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.08.31.2 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=ok -->
