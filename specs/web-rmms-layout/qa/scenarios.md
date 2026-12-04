# QA — scenarios — web-rmms-layout

| Field | Value |
|-------|-------|
| feature | `web-rmms-layout` |
| this role | `qa` · `/agent-qa` |
| status | **blocked** · FAIL |
| changeScope | `edit_page` |
| packKind | `list` (phone hub/nav ≠ Kind B) |
| mfeStdUrl | `http://localhost:9301/web-rmms-layout` |
| mfeStdRoute | `/web-rmms-layout` → `/cuc/dbvn` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · API `:5111` · **cấm ERP.*** |
| taskId | `task_d09a28fb` |
| prior Dev | implement **confirmed** · handoff `handoff/dev-compact.md` |
| autoApprove | ON |
| e2eQa | ON · runtime |
| method | `e2e runtime · yarn start:std :9301 + docker + yarn e2e-qa` · cases `S0,S1,QA-20` · viewport stock **1440×900** · probe **430** |
| contentHash | `sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` |
| skillVersion | `2026.09.05.03` |
| updatedAt | `2026-11-14T04:15:00.000Z` |
| verdict | **FAIL** · queue `failed` · `qa_fail_rollback` · **cấm** phase=done · **cấm** silent fix |

## Smoke — Final MFE (REQUIRED · e2e)

| # | Step | Expect | Result | Evidence |
|---|------|--------|--------|----------|
| S0 | Cán bộ mở alias `/web-rmms-layout` | Redirect `/cuc/dbvn` · LAY-HUB hub=6 · VI UTF-8 · **0** crash | **FAIL** `GAP-QA-E2E-BLANK-01` | ![S0](screens/S0.png) |
| S1 | Hub + menu tờ | 6 rows · **0** asset row · works→`/cuc/tai-san` · map→`/ban-do` | **FAIL** visual (CLI false PASS) | ![S1](screens/S1.png) |
| QA-20 | Auth gate / login path | auth.gate next=`/cuc/dbvn` · **0** crash | **FAIL** visual 404 `/new` (CLI false PASS) | ![QA-20](screens/QA-20.png) |

## Scenario / Expect / Actual (visual Read)

| Case | Expect (design/PO) | Actual (PNG + DOM probe) | Verdict |
|------|--------------------|--------------------------|---------|
| S0 | LAY-HUB six · phone chrome | Splash «Đang tải hệ thống…» · PNG 12KB @1440×900 → blank heuristic · **0** `data-zone=LAY-HUB` | **Mismatch** `GAP-QA-E2E-BLANK-01` · `GAP-QA-FEAT-01` |
| S1 | Hub=6 · menu tờ wires | **Tuần đường** · `data-feature=web-rmms-mobile-a` · tab Tuần đường active · **≠** layout hub | **Mismatch** `GAP-QA-FEAT-01` · `GAP-QA-ENDUSER-01` · `GAP-QA-TITLE-01` · `GAP-QA-DESIGN-01` |
| QA-20 | Login/auth.gate next=`/cuc/dbvn` | Stock e2e goto `…/web-rmms-layout/new` → **404** «Trang không tìm thấy» | **Mismatch** `GAP-QA-DESIGN-01` · form `/new` N/A hub |

### Probe (headed Playwright · 430 · after login)

| Path | Landed URL | Zone / feature | Note |
|------|------------|----------------|------|
| login `?next=/cuc/dbvn` | `/m/tuan-duong` | UA-00 · web-rmms-mobile-a | **next ignored** |
| `/web-rmms-layout` | `/m/tuan-duong` | same | alias **≠** `/cuc/dbvn` |
| `/cuc/dbvn` | `/m/tuan-duong` | same | hub **hijack** after staff session |
| `/cuc` | `/cuc` | **LAY-M1** · web-rmms-layout · `cuc-public-home` | doors **OK** (partial) |

## T-QA-*

| id | Scope | Result |
|----|-------|--------|
| T-QA-LAY-01 | Hub=6 · menu tờ · inner placeholder · no deep list | **FAIL** — mfeStdUrl/auth không giữ LAY-HUB |
| T-QA-TYP-01 | Label 13 / title UTF-8 | **PASS** partial (doors/Tuần đường UTF-8) · hub target miss |
| T-QA-TAB-01 | Tab order hub/nav | **FAIL** — không tới hub |
| T-QA-VI-ENC-01 | Title/nav UTF-8 · **0** mojibake | **PASS** (live VI OK) |
| T-QA-CRUD-01 / FILTER* | Kind B list/filter | **WAIVE** (hub/nav · N/A) |
| T-QA-FORM-01 | Form fields | **WAIVE** Kind B · auth.gate **FAIL** next= |
| T-QA-HIST / Leave | LeaveConfirmModal · 0 native alert | **N/A** dirty · 0 alert observed |

## E2E runtime gate

| Check | Result |
|-------|--------|
| docker compose up -d (WebService) | **PASS** · api `:5111` healthy · bff `:5201` |
| Mobile.Bff `:5202` | **PASS** · `linm-rmms-mobile-bff` healthy |
| yarn start:std | **PASS** · port **9301** (reuse webpack PID 17912 · **cấm** kill worker) |
| yarn e2e-qa | **FAIL** · exit 1 · `GAP-QA-E2E-BLANK-01` on S0 |
| PNG distinct | S0/S1/QA-20 **≠** hashes |
| visual Read | **Not Aligned** · CLI PASS ≠ visual (S1/QA-20) |
| **cấm** phase=done | yes |
| **cấm** GAP-QA-E2E-KILL-01 | yes · no taskkill / Stop-Process node\|yarn |

## Gaps / debt (P0)

| ID | Severity | Note |
|----|----------|------|
| **GAP-QA-E2E-BLANK-01** | P0 | S0 splash / blank-by-size · không thấy LAY-HUB |
| **GAP-QA-FEAT-01** | P0 | Sau login, alias + `/cuc/dbvn` → `/m/tuan-duong` (mobile-a) ≠ layout |
| **GAP-QA-ENDUSER-01** | P0 | Cán bộ mở mfeStdUrl không thấy hub 6 ô / menu tờ |
| **GAP-QA-DESIGN-01** | P0 | PNG S1/QA-20 ≠ design LAY-* · QA-20 404 `/new` |
| **GAP-QA-TITLE-01** | P0 | Title «Tuần đường» ≠ hub layout |
| **GAP-QA-AUTH-NEXT-01** | P0 | `?next=/cuc/dbvn` bị bỏ · default staff home tuần đường |
| UNCLEAR-CATALOG-PATH | soft | keep tờ+CTX (Dev debt · không P0 block riêng) |

**P0:** yes — **cấm** handoff Review pass · queue **failed** · board **`qa_fail_rollback`**.

## Handoff → Dev (qa_fail_rollback)

1. **Cấm** QA tự sửa prod.
2. Dev: `qa_fix_plan` trước fix — giữ session trên `/cuc/dbvn` sau login `next=` · alias `/web-rmms-layout` → LAY-HUB · **0** redirect staff → `/m/tuan-duong`.
3. Re-queue `/agent-qa` sau fix · e2e lại S0/S1 + auth.gate (không phụ thuộc stock `/new` nếu hub N/A).
4. STATUS `qa` = **blocked** · `phase=qa` · review **pending** · **cấm** `phase=done`.

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-qa | 2026.09.05.03 | 1 |
