# Handoff compact — sa

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.18.1
workflowVersion: 2026.11.18.1
rulesVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:30:00.000Z
taskId: task_4b82f57d
versionGate: ok
dorGate: PASS
solution_confirm: approve
contentHash: sha256:cong-viec-nhat-ky-sa-list-20261120a
designContentHash: sha256:cong-viec-nhat-ky-design-list-20261120a
bffContentHash: sha256:cong-viec-nhat-ky-bff-20261120

## Decisions
- changeScope: new_page (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent)
- formPattern: N/A (readonly timeline · FormMode=view · write **none**)
- packKind: **list** (≠ overwrite peer mnt-log sheet)
- mfe / be: native · BFF GET `maintenance/work-orders/{id}` · opt init-data · **cấm** invent logs/history · cấm ERP.* / mfeStdUrl
- FormMode↔API: view → GET `{id}` primary · write **none** · timeline = client derive WorkOrderDto
- entity/migration: reuse `rmms_work_orders` · Step 4b **N/A** · T-BE-MIG n/a
- TZ/XCO/SHARE: tz_na · xco_na · share_na
- offline: toast+empty · GPS/camera/push n/a · store: no new claim
- solution_confirm: approve (autoApprove ON)
- GAPs CLOSED: HIST-01 derive P1 DEFER · URLMAP-01=GetById · ENTRY-01 done-only · CMT-01 sibling · PACK-01 list
- chain: không (roleOnly=sa · GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký công việc | LargeTitle/TopBar | DES-MOB-CVNK |
| woHeader.* | code/title/status/route/type | Card RO | GET {id} |
| timeline.* | mốc xử lý | TimelineList | derive P1 · newest-first |
| empty/retry/back | Chưa có nhật ký | Empty + ghost | missing/fail |
| roHint | Nhật ký chỉ xem… | Caption | LOOKUP |
| export/CRUD/POST/logs | — | OUT | cấm invent |

## Screens / zones (ids only)
- `#sc-cv-nhat-ky` · `DES-MOB-CVNK` · `WORK-G` · FormMode=view
- `#wo-header` · `#timeline` · `#empty` · `#banner-missing` · `#ro-hint` · `#toast` · `#loading`
- entry: cong-viec act.log (done) · back → cong-viec · peerStdUrl=—
- reviewUrl: Design dual proto `#sc-cv-nhat-ky`

## API / tasks (ids only)
- FormMode↔API: view→GET `maintenance/work-orders/{id}` · opt init-data · write none · derive timeline
- API-01 GetById primary · API-02 init-data opt · **cấm** invent `…/logs`
- Tasks: `T-IOS-CVNK` · `T-AND-CVNK` · `T-BE-CVNK-HIST` DEFER · T-BFF/MIG n/a
- next: `/agent-tl-mobile` · enqueue sibling: none

## Gates
- solution_confirm=approve · be_repo_confirm=Linm.RMMS.WebService
- tz_na · xco_na · share_na · offline no-queue · GPS n/a · Step4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/handoff/design-compact.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/handoff/po-compact.md
- data_analy compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/handoff/data_analy-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/STATUS.md
