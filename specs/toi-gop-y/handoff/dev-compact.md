# Handoff compact — dev

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:35:00.000Z
taskId: task_8c397df3
autoApprove: ON
e2eQa: ON
slash: /agent-dev-ios + /agent-dev-android
changeScope: new_page
analyHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461
bffContentHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461

## Decisions
- thisAction: List FEEDBACK-LIST only · chips status · CTA→moi · row→detail · **không** write trên slug
- formPattern: N/A (list + chips + CTA/nav)
- peer reuse: `Feedback` list module · **cấm** overwrite create/detail sheet · **cấm** invent ToiGopY DTO/path
- route: `/toi/gop-y` · parent `toi` `#meFeedback` · back only
- mfeStdUrl: — (**cấm**)
- API: GET integration/feedbacks?page=1&pageSize=50[&status=] · bind senderName · EmptyChrome dual · toastFail · pull refresh
- OUT: search UI (GAP-F-TGY-02) · invent feedback/nhan-dan · ERP.* · Step4b
- build: iOS xcodegen+xcodebuild Pro Max + iPad M5 **PASS** · Android assembleDebug **PASS** · BFF **PASS**
- next: `/agent-qa-mobile` · e2eQa ON queued · **cấm** e2e ở Dev
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle/TopBar | Góp ý hệ thống |
| btnNew | Button primary | → toi-gop-y-moi |
| statusFilter | Chip filter | ''·pending·confirmed·doing·done·rejected |
| listEmpty/listError | EmptyChrome | no mock · keep back · toastFail |
| row.screenName/status/sender/meta/submittedAt | Text/Badge | DTO · ICT |
| search/export/body | OUT | cấm invent |

## Screens / zones (ids only)
- S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST · btnNew · statusFilter · listEmpty · listError · row.card
- filter=status chips · export=none · Leave N/A
- reviewUrlIos/Android=prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET integration/feedbacks
- **T-IOS-TGY** done · **T-AND-TGY** done · T-BE=n/a · T-KIT=n/a
- **T-QA-TGY-01** queued

## Debt
- DEP-MOI / DEP-DETAIL · GAP-F-TGY-02

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/task/toi-gop-y.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/STATUS.md
