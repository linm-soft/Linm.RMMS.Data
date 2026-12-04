# Review — Findings — cuc-tai-san-tra-cuu

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu` |
| title | [Mobile] Tra cứu, thống kê tài sản (AssetSearch list) |
| this role | `review` · `/agent-review-mobile` |
| status | **blocked** |
| review_confirm | **fix_gaps** (autopilot · `task_822193dc` · autoApprove=ON) |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| packKind | **`list`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở review |
| changeScope | `new_page` · dual native `#sc-cuc-tai-san-tra-cuu` |
| prior · qa | `handoff/qa-compact.md` · **blocked** · e2e FAIL · `task_4840d292` |
| prior · dev | `handoff/dev-compact.md` · **done** · builds PASS · `task_8a8fb3b0` |
| prior · sa | `handoff/sa-compact.md` · **done** · API-01 GET reuse · Step 4b N/A |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · bundle `com.drvn.rmms.store` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · applicationId `com.drvn.rmms.store` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · proxy `asset/road-assets` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Asset — **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** (prior QA FAIL · **cấm** re-run e2e ở role này) |
| contentHash | `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` |
| skillVersion | `2026.11.15.2` |
| updatedAt | `2026-11-19T05:05:00.000Z` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucTaiSanTraCuu/*` · `AssetListPage` + `fetchListPage` / `executePaged` · pageSize=20 |
| Android | AssetSearch list screen · `AssetRepository` paged · pageSize=20 |
| BFF / API | GET `asset/road-assets` (?search&page&pageSize=20) · RoadAssetsMobileController · **cấm** Kind B / export / GET `{id}` list |
| QA store | `qa/store/cuc-tai-san-tra-cuu/` · manifest `ok:false` · CORE PNG **none** |
| contentHash | `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` |
| skillVersion | agent-review-mobile · feature SSOT **2026.11.15.2** |

## Security + permission

| Check | Result |
|-------|--------|
| Auth Bearer + tenant via Mobile.Bff | **PASS** — cite SA/Dev compact · DOMAIN Asset · **cấm ERP.*** |
| IDOR `{id}` mutate trên list | **N/A** — List RO · detail sibling pending · toast stub only |
| GPS / Camera | **N/A** |
| `alert` / blocking dialogs | **PASS** — empty/error/retry chrome (Dev) |
| Mock ship / invent sibling body / `mfeStdUrl` | **PASS** — live GET · **cấm** mfeStdUrl · **cấm** invent |

## DTO parity (iOS = Android = Web AssetSearchList)

| Field | Disposition |
|-------|-------------|
| FormMode↔API | List RO → GET `asset/road-assets` dual |
| Fields code/name/type/route | **OK** · inventory compact align PO→Dev · typeLabel · shownRouteName |
| search + pager pageSize=20 | **OK** · **cấm** Kind B / export / FAB |
| Tabs | **none** |
| Type scale | **Accept** — design verified · vision deferred (no PNG) |

## UI align (vision · store PNG + QA Must)

| Zone | Result |
|------|--------|
| A3-CORE vs demo `#sc-cuc-tai-san-tra-cuu` | **OPEN** — no PNG · **GAP-MOB-E2E-VIS-01** · GAP-QA-STORE-01 |
| P6-CORE / P6-CORE-2 vs demo | **OPEN** — no PNG · GAP-QA-STORE-03 |
| demo-parity Must (design) | closed on dual HTML · **chưa** chứng native runtime |
| align-ux Must / COLOR / COMP / ICON | **OPEN** — blocked by missing CORE |
| CLI PASS without vision | **FAIL** — GAP-MOB-E2E-VIS-01 |

**Cấm** `review_confirm` PASS khi CORE vision / align Must OPEN.

## Store gate

| Check | Result |
|-------|--------|
| Store PNG A11/A9/A3/P6/P6-2 | **FAIL** — A11+A9 only · A3/P6/P6-2 missing · capture skip |
| Family `1` · **cấm** A4 listing | **PASS** — list RO · no submit images |
| PrivacyInfo / Play Data safety | **Accept** P2 → `/review-app-submit` |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e; prior QA A3/P6 FAIL |
| Row → detail | **Accept** — sibling `cuc-tai-san-tra-cuu-detail` pending_confirm · toast stub · **cấm** start (`GAP-MOB-ACT-06`) |
| Twin `hoat-dong-tai-san-tra-cuu` | **Accept** — share page pending_confirm |

## Real data (5e)

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 demoItems | **closed** (Dev) — live AssetRepository dual |
| GAP-QA-REAL-01 BFF/DB chứng | **OPEN** — A10-BFF host PASS · Maestro post-login `sc-home` FAIL (iOS) · Android login chrome `"Đăng nhập"` sau clearState → **không** chứng GET road-assets trên device |

AskQuestion (autoApprove=ON): `review_confirm=fix_gaps` · `align_confirm=blocked` · `post_review=re_qa`.

## Findings

| ID | Area | Sev | Finding | Disposition |
|----|------|-----|---------|-------------|
| R-01 | Security | — | BFF Bearer · DOMAIN Asset · List RO · no ERP/mfeStdUrl | **OK** |
| R-02 | API | — | API-01 GET dual · Step 4b N/A · pageSize=20 · **cấm** Kind B | **OK** |
| R-03 | DTO | — | AssetSearch inventory parity iOS/Android (compact) | **OK** |
| R-04 | Align | **P0** | No CORE PNG · cannot vision vs `#sc-cuc-tai-san-tra-cuu` | **OPEN** · GAP-MOB-E2E-VIS-01 |
| R-05 | QA | **P0** | Maestro iOS `sc-home` after login FAIL · Android `"Đăng nhập"` after clearState | **OPEN** · GAP-QA-STORE-01/03 root |
| R-06 | Store | **P0** | A3/P6/P6-2 missing · capture skip · manifest ok:false | **OPEN** · GAP-QA-STORE-01 · GAP-QA-STORE-03 |
| R-07 | Real | **P0** | Device list chưa chứng BFF/DB · GAP-QA-REAL-01 | **OPEN** |
| R-08 | Scope | P2 | hub `cuc-tai-san` assetSearch wire · detail/twin pending_confirm | **Accept** / **Defer** |
| R-09 | Crawl | — | e2e crawl skipped (role gate) | **Defer** → re-QA |

**Counts:** P0 open=**4** · Must align open=**yes** · security P0=**0**

## Task gate

| Task | Result |
|------|--------|
| T-IOS-ASSET-SEARCH-LIST | PASS (prior Dev) |
| T-AND-ASSET-SEARCH-LIST | PASS (prior Dev) |
| T-BE / T-BFF | **n/a** |
| T-QA-ASSET-SEARCH-LIST | **FAIL** (`task_4840d292`) |
| T-REVIEW-SEC | PASS |
| T-REVIEW-DTO | PASS |
| T-REVIEW-ALIGN | **FAIL** — vision blocked |

## VERIFY GATE (`task_822193dc` · roleOnly=review)

| Gate | Result |
|------|--------|
| Prior Dev builds (`task_8a8fb3b0`) | **PASS** — cite compact · **cấm** re-build |
| Prior QA e2e (`task_4840d292`) | **FAIL** — cite compact/CAPTURE · manifest ok:false |
| Visual Must | **OPEN** |
| Step 4b BE align | **N/A** |
| This role | **cấm** yarn build/e2e/start:std — artifact + STATUS only |

## Verdict

List RO dual-native security/DTO/API compact OK · **không** approve: prior QA FAIL (GAP-QA-STORE-01/03) + CORE vision OPEN + GAP-QA-REAL-01. **`review_confirm=fix_gaps`**. Next: board `qa_fail_rollback` → fix post-login `sc-home` / Android login chrome → re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` → capture CORE → `/agent-review-mobile` lại. **Cấm** phase=done (ship).

## Handoff

| Field | Value |
|-------|-------|
| write | `specs/cuc-tai-san-tra-cuu/review/findings.md` |
| compact | `specs/cuc-tai-san-tra-cuu/handoff/review-compact.md` |
| review_confirm | **fix_gaps** |
| next | `/agent-qa*` rollback · rồi review lại |
| siblings | `cuc-tai-san-tra-cuu-detail` · `hoat-dong-tai-san-tra-cuu` = pending_confirm |
