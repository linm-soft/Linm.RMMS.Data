# Handoff compact — design

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
workflowVersion: 2026.11.18.1
rulesVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:20:00.000Z
taskId: task_39c55563
versionGate: ok
dorGate: PASS

## Decisions
- changeScope: new_page (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent)
- formPattern: N/A (readonly timeline · no Primary write)
- packKind: **list** (PO chốt · ≠ overwrite peer mnt-log sheet)
- real_view_parity: dual proto `#sc-cv-nhat-ky` · kit TopBar/ListRow/Timeline/Empty/Toast · peerStdUrl=—
- mfe / be: native · GET `maintenance/work-orders/{id}` · init-data opt · **cấm** ERP.* / mfeStdUrl / `…/logs`
- design_confirm: approve (autoApprove ON)
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- filter/export/toolbar/tabs: none · shell Tab 5 work
- open: HIST-01 DEFER · URLMAP-01 SA · ENTRY-01 done-only · CMT-01 sibling · PACK-01 closed
- chain: không (roleOnly=design · GAP-PKT-ROLE-01)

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
- reviewUrl iOS: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/ios/index.html`
- reviewUrl Android: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/android/index.html`
- contentHash: sha256:cong-viec-nhat-ky-design-list-20261120a
- priorHash: sha256:cong-viec-nhat-ky-control-hint-20261120

## API / tasks (ids only)
- GET `maintenance/work-orders/{id}` · init-data opt
- OUT: …/logs · progress POST · comments · invent API · export
- next: `/agent-sa-mobile` · enqueue sibling: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/html-to-native-map.md
- proto iOS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/ios/index.html
- proto Android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/STATUS.md
