# Handoff compact — team_lead

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:25:18.000Z
taskId: task_a958ad73
autoApprove: ON
e2eQa: ON
route_confirm: approve
changeScope: new_page
analyHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461
bffContentHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461

## Decisions
- thisAction: List FEEDBACK-LIST only · chips status · CTA→moi · row→detail · **không** write trên slug
- formPattern: N/A (list + chips + CTA/nav · **cấm** typed CRUD/search/export)
- route_confirm: approve · `/toi/gop-y` · parent `toi` `#meFeedback` · back only
- ios/android_repo_confirm: confirm · dual T-IOS-TGY + T-AND-TGY
- T-BE: n/a · Step 4b SKIP · migration none · **cấm ERP.*** · **cấm** mfeStdUrl
- kit: LargeTitle · LinmPrimaryButton · chip · LinmCard/LinmListRow · LinmBadge · EmptyChrome · LinmToast · **cấm** T-KIT mới
- DEP-MOI / DEP-DETAIL: sibling draft · không gộp
- OUT: search UI (GAP-F-TGY-02) · create/status/files · invent paths · peer feedback overwrite
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle | Góp ý hệ thống |
| btnNew | Button primary | → toi-gop-y-moi |
| statusFilter | Chip filter | ''·pending·confirmed·doing·done·rejected |
| listEmpty/listError | EmptyChrome | no mock · keep back |
| row.screenName/status/meta/submittedAt | Text/Badge | DTO · ICT |
| search/export/body | OUT | cấm invent |

## Screens / zones (ids only)
- S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST · btnNew · statusFilter · row.card · empty/error
- filter=status chips · export=none · Leave N/A
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET integration/feedbacks?page=1&pageSize=50[&status=]
- T-IOS-TGY · T-AND-TGY · T-BE n/a · T-QA-TGY-01 queued
- next: /agent-dev-ios rồi /agent-dev-android · then /agent-qa-mobile
- full task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/task/toi-gop-y.md

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/task/toi-gop-y.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/task/route_confirm.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/handoff/design-compact.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/STATUS.md
