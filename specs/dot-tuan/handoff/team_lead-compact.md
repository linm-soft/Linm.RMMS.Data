# Handoff compact — team_lead

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:09:19.000Z
taskId: task_5735e57a
autoApprove: ON
e2eQa: ON
route_confirm: route_a
analyHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
designHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
bffHash: sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74
hashSkip: yes

## Decisions
- changeScope: new_page (hub · WaveDHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub RO · **không** PUT/POST trên hub · ket-ca / petitions = siblings)
- route_confirm: route_a — `/dot-tuan` → WaveDHubPage `#sc-dot-tuan` · Back→tuan-duong · CTA→ket-ca/kien-nghi/tuan-kiem
- mfe / be: native_dual · BFF catch-all · BE Patrol · **cấm** ERP.* · invent DotTuanController · mfeStdUrl · Step 4b
- API: GET patrol/sessions status=Đang tuần audience=self pageSize=50 · client filter Tuần đường → card RO
- T-BE: n/a · T-KIT: n/a · scaffold_new: no
- peer: cite tuan-duong · web-rmms-mobile-d · **cấm** overwrite · **≠** Activity
- autoApprove: ON · open questions: none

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
- API-01 GET patrol/sessions · BFF proxy · Migration none · T-BE n/a
- T-DT-IOS-01..03 · T-DT-AND-01..03 · T-DT-QA-01 · T-KIT n/a
- OUT: invent DotTuanController · ERP · mfeStdUrl · PUT/POST/petitions trên hub · gộp Activity · mock · Step 4b
- sibling enqueue: tuan-duong-ket-ca/kien-nghi/kien-nghi-moi/kien-nghi-detail/tuan-kiem=pending_confirm
- next: /agent-dev-ios + /agent-dev-android · e2e = QA only
- Gaps: GAP-MOB-DT-HUB-01..05 · GAP-MOB-DT-PEER-01 → Dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/task/dot-tuan.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md
