# Handoff compact — sa

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:15:00.000Z
taskId: task_c8d03d86
autoApprove: ON
e2eQa: ON
solution_confirm: approve
analyHash: sha256:tlt-ctrl-20261119a
bffContentHash: sha256:tlt-bff-20261119a

## Decisions
- changeScope: new_page (sheet RO · **cấm** typed CRUD)
- formPattern: N/A (2 cards display + primary CTA nav)
- thisAction: Sheet ME-CHAINAGE only · GET profile bind · CTA nav sibling · **không** POST
- ownership: UI iOS+Android · BFF Auth GetProfile + AuthProfileEnrichMiddleware · RMMS integration/users/me inject · **cấm ERP.*** · **cấm** mfeStdUrl
- be_repo_confirm: rmms · Step 4b SKIP · migration none
- gates: TZ=display-only · XCO=forward-only · SHARE=n/a
- mobile: offline→toastFail · GPS/cam N/A · kit Toast dual · refresh after sibling
- OUT: POST route-confirm · invent ly-trinh · GIS chainage · filter · export · CRUD
- DEP-XNT: sibling draft · không gộp
- open questions: none

## Inventory (slim)
| id | label | controlHint | API |
|----|-------|-------------|-----|
| segment.line | spanLine | Text | GET profile.segments |
| noSpan | Chưa có tuyến… | Text empty | segments empty |
| confirmation.when | datetime | Text datetime | confirmations.confirmedAt |
| confirmation.meta | span / manager | Text | route/km · isManager |
| noHistory | Chưa có lần xác nhận. | Text empty | confirmations empty |
| updateChainage | Cập nhật lý trình | Button primary | nav sibling · OUT POST |
| toastFail | Không tải được lý trình. | Toast | load fail |

## Screens / zones (ids only)
- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · segment · confirmation · chainage.update · noSpan · noHistory
- filter=none · export=none · Leave N/A
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/profile (enrich segments + confirmations)
- OUT: POST route-confirm · invent ly-trinh · GIS · export · CRUD
- sibling: xac-nhan-tuyen?cap-nhat=1 (DEP-XNT)
- T-*: (TL next) · T-BE n/a · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/STATUS.md
