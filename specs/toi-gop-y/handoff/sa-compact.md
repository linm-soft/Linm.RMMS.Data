# Handoff compact — sa

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:35:00.000Z
taskId: task_15d2b39c
changeScope: new_page
autoApprove: ON
solution_confirm: approve
contentHashPrior: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461

## Decisions
- List FEEDBACK-LIST only · chips status · CTA→moi · row→detail · **cấm** typed CRUD/search/export
- BFF: catch-all `mobile-bff/api/v1` → GET `integration/feedbacks?page=1&pageSize=50[&status=]` · **cấm** invent feedback/nhan-dan · **cấm** ERP.* · **cấm** mfeStdUrl
- Offline: require network · GPS N/A · auth bearer same BFF
- Peer `feedback` P1 **không** overwrite · parent back → `toi` `#meFeedback`
- Step 4b skip · schema live · GAP-F-TGY-02 hard (no search UI)
- open questions: none

## Screens / zones (ids only)
- S-TGY-01 · FEEDBACK-LIST · btnNew · statusFilter · row.card · empty/error
- kit: LargeTitle · LinmPrimaryButton · chip · LinmCard/LinmListRow · LinmBadge · EmptyChrome dual
- filter=status chips · export=none · GPS=N/A
- reviewUrlIos/Android= prototype paths (design) · real_view_parity=v1

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle | Góp ý hệ thống |
| btnNew | Button primary | → toi-gop-y-moi |
| statusFilter | Chip filter | ''·pending·confirmed·doing·done·rejected |
| listEmpty/listError | EmptyChrome | no mock · keep back |
| row.screenName/status/meta/submittedAt | Text/Badge | DTO bind · ICT |
| search/export/body | OUT | cấm invent |

## API / gaps
- GET integration/feedbacks only on slug
- OUT: search UI · create/status/files · invent paths · ERP.*
- Gaps: F-TGY-02 · DEP-MOI · DEP-DETAIL · MOB-TGY-NAV/DATA/PEER
- next: /agent-team-lead · then /agent-dev-ios + /agent-dev-android · QA queued

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/handoff/design-compact.md
- po-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/STATUS.md
