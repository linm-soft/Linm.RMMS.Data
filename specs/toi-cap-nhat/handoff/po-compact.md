# Handoff compact — po

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:44:21.000Z
taskId: task_274e9ff6

## Decisions
- changeScope: new_page (sheet ME-INFO · **cấm** typed CRUD / ERP.*)
- thisAction: GET hydrate · dual PUT Auth+RMMS (404 OK) · toast → /toi replace · dirty leave confirm
- parent: toi #meInfo · back only · peer me-profile **không** overwrite
- validate: fullName* · email optional `@` if set
- mfeStdUrl: — (**cấm**) · demo=N/A
- open: Design dual HTML + leave copy (GAP-MOB-TCN-LEAVE-01 / SCR-01) — không block PO
- filter/export/map: none

## Screens / AC (ids)
- ME-INFO · DES-MOB-INFO · frame=430
- inventory: pageTitle · fullName* · phone · email · btnSave · toastOk · formError · leaveModal · navBack
- AC: NAV-01 · GET-01 · VAL-01/02 · PUT-01/02/03 · LEAVE-01/02 · PEER-01 · OFF-01 · KIT-01
- action-tree: toi→ME-INFO → LOAD/EDIT/SAVE/BACK (1 action)

## API (ids)
- GET auth/profile
- PUT auth/profile { fullName, phoneNumber, email }
- PUT integration/users/me/profile { fullName, phone, email } · 404 OK
- OUT: invent cap-nhat · users/{id} · password · sessions · ERP.*

## UNCLEAR
- none

## Full paths
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/data_analy-compact.md
