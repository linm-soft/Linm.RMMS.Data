# Handoff compact — dev

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:18:00.000Z
taskId: task_1baf1df3
autoApprove: ON
e2eQa: ON
route_confirm: route_a
analyHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
designHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
bffHash: sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74
hashSkip: yes

## Decisions
- changeScope: new_page (hub · WaveDHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub RO · **không** PUT/POST trên hub)
- mfe / be: native_dual · BFF catch-all · BE Patrol · **cấm** ERP.* · invent DotTuanController · mfeStdUrl · Step 4b
- API: GET patrol/sessions audience=self pageSize=50 patrolType=Tuần đường · client filter isActive · card RO
- CTA: btnClose/btnPetitions=sibling toast · btnInspect→tuan-kiem · Back→tuan-duong
- Build: iOS xcodegen+xcodebuild iPhone 17 Pro Max PASS · Android assembleDebug PASS · BFF dotnet build PASS
- T-BE: n/a · Step 4b SKIP
- peer: cite tuan-duong / NhatKy · **cấm** overwrite · **≠** Activity
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết ca | NavTitle | shell · Back→tuan-duong |
| loading/error/empty | boot states | Status/Banner/Empty | live · cấm fake |
| card.* | code · status · route · chainage | Text/Chip RO | PatrolSessionItem+chainage |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | toast sibling ket-ca |
| btnPetitions | Sổ kiến nghị | SecondaryButton | toast sibling kien-nghi |
| btnInspect | Tuần kiểm… | SecondaryButton | → tuan-kiem |
| toast.loadFail | Không tải ca | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-DT-HUB `#sc-dot-tuan` · session-card · card-code/status/route/chainage · btn-close/petitions/inspect
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/ios/index.html#sc-dot-tuan
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/android/index.html#sc-dot-tuan
- mfeStdUrl=cấm · route `/dot-tuan`

## API / tasks (ids only)
- API-01 GET patrol/sessions · BFF proxy · Migration none · T-BE n/a
- T-DT-IOS-01..03 · T-DT-AND-01..03 = done · T-DT-QA-01 pending
- OUT: invent DotTuanController · ERP · mfeStdUrl · PUT/POST trên hub · mock · Step 4b
- debt: sibling ket-ca/kien-nghi pending_confirm · PatrolHome entry CTA optional
- next: /agent-qa-mobile · e2eQa ON · **cấm** mfeStdUrl / yarn start:std

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md
