# Handoff compact — sa

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:20:00.000Z
taskId: task_daafadf6
autoApprove: ON
e2eQa: ON
solution_confirm: approve
be_repo_confirm: rmms
analyHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
bffHash: sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74
designHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
hashSkip: yes

## Decisions
- changeScope: new_page (hub · WaveDHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub RO · **không** PUT/POST trên hub · ket-ca / petitions = siblings)
- mfe / be: native_dual · BFF `mobile-bff/api/v1` catch-all · BE Linm.RMMS.WebService Patrol · **cấm** ERP.* · invent DotTuanController · mfeStdUrl · Step 4b
- API: GET patrol/sessions status=Đang tuần audience=self pageSize=50 · client filter Tuần đường → card RO
- CTA/nav: tuan-duong-ket-ca · kien-nghi · tuan-kiem · back tuan-duong
- offline: toast.loadFail · **cấm** invent queue API · GPS N/A hub
- peer: cite tuan-duong · web-rmms-mobile-d · **cấm** overwrite · **≠** Activity
- solution_confirm: approve (autoApprove=ON)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết ca | NavTitle | shell · Back→tuan-duong |
| loading/error/empty | boot states | Status/Banner/Empty | live · cấm fake |
| card.* | code · status · route · chainage | Text/Chip RO | PatrolSessionDto |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | → tuan-duong-ket-ca |
| btnPetitions | Sổ kiến nghị | SecondaryButton | → kien-nghi |
| btnInspect | Tuần kiểm… | SecondaryButton | → tuan-kiem |
| toast.loadFail | Không tải ca | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-DT-HUB `#sc-dot-tuan` · card.* · btnClose/Petitions/Inspect · empty/loading/error
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/ios/index.html#sc-dot-tuan
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/android/index.html#sc-dot-tuan
- peerStdUrl=— · mfeStdUrl=cấm · route `/dot-tuan`

## API / tasks (ids only)
- API-01 GET patrol/sessions (active self · filter road) · BFF proxy · Migration none
- OUT: invent dot-tuan ctrl · ERP · mfeStdUrl · PUT/POST/petitions trên hub · gộp Activity · mock · Step 4b
- sibling enqueue: tuan-duong-ket-ca/kien-nghi/kien-nghi-moi/kien-nghi-detail/tuan-kiem=pending_confirm
- next: /agent-team-lead-mobile · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next) · e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/design-compact.md
- po-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/po-compact.md
- data_analy-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/data_analy-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md
