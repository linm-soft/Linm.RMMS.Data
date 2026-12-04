# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-report-stat
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T14:49:00.000Z
taskId: task_e4fd8683
contentHash: sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72
changeScope: edit_page
formPattern: Mobile List(+KPI RO + assets RO) ≤430
formType: phone-list-kpi
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · alias `/web-rmms-ph-report-stat` → product `/cuc/bao-cao/thong-ke` · twin `/hoat-dong/bao-cao/thong-ke`
- Live: GET maintenance-summary + assets · **cấm** ReportStat*/ERP.* · write Out
- runtime: docker healthy · start:std reuse `:9301` · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa: PASS soft (S1 BLANK) → `_capture_ph_report_stat.mjs` PASS (S0/S1 hard · QA-20 soft)
- T-QA-01/02 + LIST/KPI/HUB/MOUNT/TYP/LABEL/TAB/PARITY/NEG PASS · AUTH PASS_SOFT
- soft: GAP-QA-DEEPLINK-CUC · GAP-QA-AUTH-NEXT
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.stat (field=stat) | Button/Nav | S1 wired · no placeholder · → thong-ke |
| kpi.* | Text RO | S0 6 KPI |
| search | Text/Search | S0 |
| list.* | ListRow RO | S0 rows=50 Live |
| assets.* | ListRow RO | S0 assets=24 Live |
| auth.gate | Navigate next= | QA-20 `/login` soft next |
| write / Kind B | — | WAIVE P1 |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-01..06 · PH-STD · PH-AUTH · PH-PUBLIC · LAY-RPT · DES-MOB-TABBAR
- screens: specs/web-rmms-ph-report-stat/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-report-stat` · twin=`/hoat-dong/bao-cao/thong-ke`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-01 · T-QA-02 · T-QA-LIST-01 · T-QA-KPI-01 · T-QA-HUB-01 · T-QA-MOUNT-01 · T-QA-TYP-01 · T-QA-LABEL-01 · T-QA-TAB-01 · T-QA-PARITY-01 · T-QA-NEG-01 PASS
- T-QA-AUTH-01 PASS_SOFT · Live GET ok · entity/migration invent: none · Step 4b none

## UNCLEAR
- none blocking QA P1
- GAP-QA-DEEPLINK-CUC · GAP-QA-AUTH-NEXT soft → Review

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/implement/web-rmms-ph-report-stat.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-stat/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-report-stat taskId=task_e4fd8683 -->
