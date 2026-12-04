# Handoff compact — data_analy

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:41:28.000Z
taskId: task_550397d8

## Decisions
- changeScope: new_page (sheet form contact · **cấm** typed CRUD)
- formPattern: 3 TextField (fullName*/phone/email) + primary dual PUT · dirty leave confirm
- mfe / be: BY-URL `/toi/cap-nhat` → UpdateInfoPage · GET/PUT `auth/profile` · PUT `integration/users/me/profile` (404 OK) · **cấm ERP.***
- parent: `toi` `#meInfo` · back only (dirty leave confirm)
- peer: `me-profile` form — **không** overwrite
- CTX: docs/context/features/toi-cap-nhat.md (written this turn)
- open questions: none (Design dual + leave copy)
- filter: none · export: none
- validate: name required · email optional but must contain `@` if set

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Cập nhật thông tin | TopBar | infoTitle |
| fullName | Họ tên | TextField | required · → fullName |
| phone | Điện thoại | TextField | Auth phoneNumber · RMMS phone |
| email | Email | TextField | optional · `@` check |
| btnSave | Lưu thông tin | PrimaryButton | dual PUT · busy Đang lưu… |
| toastOk / formError | Đã cập nhật… / Không cập nhật… | Toast / error | after ok / fail |
| leaveModal | dirty discard | Confirm | **cấm** UIAlert |
| export / map / filter | — | OUT | **cấm** invent |

## Screens / zones (ids only)
- ME-INFO · DES-MOB-INFO · data-phone-frame=430 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET auth/profile → hydrate fullName/phone/email
- PUT auth/profile { fullName, phoneNumber, email }
- PUT integration/users/me/profile { fullName, phone, email } · 404 tolerated
- OUT: invent api/v1/cap-nhat · admin users/{id} · change-password · sessions
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: GET → edit → dual PUT → toast → /toi replace

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-cap-nhat-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-cap-nhat.md
