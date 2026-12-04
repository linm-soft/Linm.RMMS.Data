# Handoff compact — po

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:10:00.000Z
taskId: task_c78d2426

## Decisions
- changeScope: new_page (hub · WaveDHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub RO · **không** PUT/POST trên hub · ket-ca / petitions = siblings)
- mfe / be: BY-URL `/dot-tuan` → WaveDHubPage · BFF patrol proxy · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** invent DotTuanController · **cấm** mfeStdUrl
- CTA/nav: tuan-duong-ket-ca · kien-nghi · tuan-kiem · back tuan-duong
- peer: cite tuan-duong · web-rmms-mobile-d · **cấm** overwrite · **≠** Activity cuc/hoat-dong
- DoD: live GET sessions active self · filter road · empty/fail no mock · 1 action=1 feature
- open questions: none · autoApprove ON · e2eQa queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết ca | NavTitle | shell |
| loading/error/empty | boot states | Status/Banner/Empty | live · cấm fake |
| card.* | code · status · route · chainage | Text/Chip RO | PatrolSessionDto |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | → tuan-duong-ket-ca |
| btnPetitions | Sổ kiến nghị | SecondaryButton | → kien-nghi |
| btnInspect | Tuần kiểm… | SecondaryButton | → tuan-kiem |
| toast.loadFail | Không tải ca | Toast | cấm alert |

## Screens / zones (ids only)
- D-00 · `#sc-dot-tuan` · card.* · btnClose/Petitions/Inspect · empty/loading/error
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · route `/dot-tuan`
- Device AC: iOS sim 6.9" + Android emulator · dual §B · no mock card

## API / tasks (ids only)
- GET patrol/sessions (active self · filter road)
- OUT: invent dot-tuan ctrl · ERP · mfeStdUrl · PUT/POST/petitions trên hub · gộp Activity · mock session
- sibling enqueue: tuan-duong-ket-ca/kien-nghi/kien-nghi-moi/kien-nghi-detail/tuan-kiem=pending_confirm
- T-*: (TL next) · Step 4b N/A · e2e = QA only
- analyHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14

## real-data
- §A/B: yes · §D map: none · §E: loading/empty/active/paused/fail

## UNCLEAR
- (none)

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-action-tree.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/dot-tuan-bff-endpoints.md
- prior-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md
