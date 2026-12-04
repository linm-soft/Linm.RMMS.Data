# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-role-gate
packKind: shell
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T13:20:00.000Z
contentHash: sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798
taskId: task_d591ceba
autoApprove: ON
changeScope: edit_page
solution_confirm: approve

## Decisions
- changeScope: edit_page · cấm new_page · cấm invent RoleGateController / role-gate/*
- formPattern: Mobile full ≤430 · profile RO + visibility · N/A ERP Modal · DES-GRID N/A
- domain: Integration job-titles + Auth profile cite · DOMAIN-MAP keep · cấm ERP.* · cấm web-bff Mobile
- BFF: Mobile.Bff :5202 · AuthProfileEnrichMiddleware · reuse Web BFF · GAP-MOB-BFF-01=no
- FormMode↔API: GET auth/profile(+jobTitleCode/packageCode/roleCaps) · GET/PUT job-titles · init-data +QL_HAT · cite peers assign/findings/home-shell
- entity/migration: **none new columns** · Seed_JobTitleQlHatNghiemThu · Dev Step 4b · SA skip
- gates: TZ=required (dueAt) · XCO=n/a · SHARE=share_a (JobTitle) · AppUser tenant_keep
- mobile gaps: offline=cache last profile RO · GPS/camera/push=n/a · store no localhost · family 1
- action-tree: 1 slug · cấm sibling/submit enqueue · GAP-MOB-ACT-02 peer endpoints
- Delta: qlHat⇔QL_HAT · cấm MANAGER→Giao · cấm SLA 24h · dual native bind same BFF
- next: team_lead-mobile · GAP-PKT-ROLE-01 · e2eQa queued QA · devSlash=/agent-dev-ios+/agent-dev-android

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.jobTitleCode | chức danh | Text/Chip RO | profile enrich |
| profile.packageCode | package | Chip RO | QL_HAT HAT-* |
| roleCaps.* | caps | Flag RO | derived BE |
| seed.packageHint | seed | Dropdown | init-data +QL_HAT |
| incident.btnAssign | Giao việc | Button gated | qlHat only |
| assign.dueAt | hạn | DateTime | TT41 · TZ |
| finding.btnPass/Fail | xác nhận | Button gated | tuanKiem |
| home/hub/shell | nav | gated | roleCaps |

## Screens / zones (ids only)
- RG-00 · RG-01 · RG-02 · RG-03a..d · DES-MOB-RG-*
- reviewUrlIos= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html
- reviewUrlAndroid= file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html
- peerStdUrl= http://localhost:9301/web-rmms-role-gate
- real_view_parity= v1
- DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: API-01 enrich profile · API-02..05 job-titles · API-06/07 peers · Seed_JobTitleQlHatNghiemThu
- entity/migration: Seed only · no Schema · Step 4b Dev
- TZ/XCO/SHARE: required / n/a / share_a
- T-*: (team_lead) · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/web-rmms-role-gate-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/STATUS.md
