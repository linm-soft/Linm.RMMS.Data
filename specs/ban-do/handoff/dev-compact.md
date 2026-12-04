# Handoff compact — dev

schemaVersion: 1
feature: ban-do
packKind: map
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T16:48:24.000Z
taskId: task_1c2dd1a1

## Decisions
- changeScope: new_page (specs) · native = **reuse** GisMap · **cấm** fork BanDo/
- formPattern: N/A (Map full · FormMode none)
- mfeStdUrl: — (native · **cấm** mfeStdUrl · **cấm** start:std)
- build PASS: iOS xcodegen+Pro Max+Pro+iPad M5 · Android assembleDebug · BFF dotnet build
- APIs: reuse GET gis/geojson/{all|incidents|tuyen-duong} · tiles · clusters · asset/road-assets/{id}
- Step 4b: N/A · T-BE n/a · **cấm** invent ban-do / ERP.*
- dual chrome: iOS Lớp+search+Hành lang · Android Danh sách (no search/corridor chip P1)
- debt: none (peer MLN actor warning pre-existing · not ship-block)
- open questions: none
- next: `/agent-qa-mobile` · e2eQa queued · **cấm** e2e ở Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | reuse GisClip · sc-ban-do |
| overlayTs/Sc | Pin TS/SC | MapPin | all · incidents |
| corridor | Hành lang | Polyline | tuyen-duong · iOS legend |
| baseStd/Sat/fit | Basemap | Chip | clip · Fit |
| lg* | Legend | Chip | isolate |
| searchHint | Tìm… | SearchField | iOS P1 |
| navLayers/List | Lớp/Danh sách | TextButton | dual |
| focusPin | Focus | MapPin | GetById |

## Screens / zones (ids only)
- DES-MOB-BD `#sc-ban-do` · BD-00..08 · peer `#sc-gis-map`
- route VN `/ban-do` · Android nav `ban-do` (+ alias gis-map)
- peerStdUrl= — (native · **cấm** mfeStdUrl)

## API / tasks (ids only)
- FormMode↔API: Map→GET gis/* · focus GetById · CRUD n/a
- T-IOS-BAN-DO · T-AND-BAN-DO **done** · T-BE n/a · T-QA-BAN-DO pending
- debt: none

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/task/ban-do.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/STATUS.md
