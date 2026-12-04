# Handoff compact — sa

schemaVersion: 1
feature: cuc-nghiem-thu
packKind: hub
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:06:22.000Z
taskId: task_45419e8c
priorTaskId: task_57698ec6
contentHash: sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e
analyHash: sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589
autoApprove: ON
solution_confirm: approve
formPattern: N/A (hub · FormMode none)
changeScope: new_page

## Decisions
- changeScope: new_page · hub static · **cấm** typed CRUD / invent hub API / invent `to` pay / PhPay / ERP / mfeStdUrl
- mfe / be: BY-URL `/cuc/nghiem-thu` · AcceptHubPage · URL-MAP **api: —** · BE N/A · **BFF none**
- FormMode↔API: N/A → none
- entity/migration: none · Step 4b N/A
- TZ/XCO/SHARE: tz_na · xco_na · share_na
- Offline: OK sau auth · static LOOKUP + local nav · **cấm** fake API / demoItems · GPS n/a
- dual chrome: LAY-NT · PH-HUB · iOS≡Android
- CTA: tileAccept → cuc-nghiem-thu-danh-sach · tilePay placeholder no to
- twin: hoat-dong-nghiem-thu = pending_confirm · **cấm** invent route
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nghiệm thu, thanh toán | Text | LOOKUP acceptTitle |
| navBack | Quay lại | BackButton | → cuc-dbvn / twin |
| tileAccept | Nghiệm thu | HubTile/NavLink | → cuc-nghiem-thu-danh-sach |
| tileAcceptSub | Quản lý hồ sơ… | Text | LOOKUP acceptListSub |
| tilePay | Thanh toán | HubTile placeholder | no to · data-placeholder=1 |
| tilePaySub | Quản lý hồ sơ… | Text | LOOKUP acceptPaySub |
| tilePayPending | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- DES-MOB-CUC-NGHIEM-THU `#sc-cuc-nghiem-thu` · LAY-NT · PH-HUB · data-testid=cuc-nghiem-thu
- DES-MOB-CUC-NGHIEM-THU-HUB
- reviewUrlIos=`…/ui/prototype/ios/index.html#sc-cuc-nghiem-thu`
- reviewUrlAndroid=`…/ui/prototype/android/index.html#sc-cuc-nghiem-thu`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=N/A · demo=N/A · tabs=none
- states: #guest · ?focus=acceptPay|pay
- devSlash=`/agent-dev-ios` + `/agent-dev-android`

## API / tasks (ids only)
- FormMode↔API: N/A → none · BFF none · Step4b=N/A
- OUT: invent hub API · invent to pay · ERP · mfeStdUrl · gộp list/detail
- T-*: T-HUB-UI · T-IOS-CUC-NGHIEM-THU · T-AND-CUC-NGHIEM-THU · T-BE n/a · next=/agent-tl-mobile
- AC: AC-HUB-01..08 · AC-OUT-01
- sibling: cuc-nghiem-thu-danh-sach=done · detail=done · hoat-dong-nghiem-thu=pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-HUB-UI · T-IOS/AND-CUC-NGHIEM-THU · dual hub · cấm invent API/to pay |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · invent to pay · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=cuc-nghiem-thu taskId=task_45419e8c -->
