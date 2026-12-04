# Handoff compact — review

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: review
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:45:00.000Z
taskId: task_b12c6e82
autoApprove: ON
e2eQa: ON
review_confirm: approve
changeScope: new_page
analyHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461
bffContentHash: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461

## Decisions
- thisAction: List FEEDBACK-LIST only · chips status · CTA→moi · row→detail · **không** write trên slug
- formPattern: N/A (list + chips + CTA/nav)
- verdict: **PASS (artifact + code)** · dual peer Feedback list · GET integration/feedbacks · EmptyChrome · senderName · **cấm** search/ERP.*/invent
- visual: **SKIP** · no CORE PNG · residual **GAP-QA-E2E-MOB-02** Pending capture
- QA prior: fail infra · A10-BFF PASS · **cấm** re-run e2e ở Review
- review_confirm: **approve** · autoApprove ON
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: queue completed · Pending capture khi env adb sẵn (ngoài task này)

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle/TopBar | Góp ý hệ thống |
| btnNew | Button primary | → toi-gop-y-moi |
| statusFilter | Chip filter | ''·pending·confirmed·doing·done·rejected |
| listEmpty/listError | EmptyChrome | dual · toastFail |
| row.* | Text/Badge | DTO · ICT · senderName |
| search/export/body | OUT | cấm invent |

## Screens / zones (ids only)
- S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST · btnNew · statusFilter · listEmpty · listError · row.card
- PNG: none · store manifest ok=false
- reviewUrlIos/Android=prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET integration/feedbacks
- T-IOS-TGY · T-AND-TGY done · T-QA-TGY-01 fail capture · review task_b12c6e82 done

## Debt
- GAP-QA-E2E-MOB-02 Pending capture
- DEP-MOI / DEP-DETAIL · GAP-F-TGY-02

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/STATUS.md
