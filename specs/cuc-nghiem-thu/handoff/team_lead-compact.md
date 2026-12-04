# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-nghiem-thu
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:09:00.000Z
taskId: task_70e293ec
priorTaskId: task_45419e8c
contentHash: sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e
analyHash: sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589
route_confirm: approve
autoApprove: ON
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (hub static · formPattern=N/A)
- route_a: `/cuc/nghiem-thu` · `#sc-cuc-nghiem-thu` · LAY-NT · PH-HUB · auth · entry cuc-dbvn
- T-IOS-CUC-NGHIEM-THU · T-AND-CUC-NGHIEM-THU = pending · T-BE-* / T-KIT-* = n/a
- CTA P1: tileAccept → cuc-nghiem-thu-danh-sach (done) · tilePay placeholder no to · cấm invent PhPay
- cấm gộp NghiemThu* · CucNghiemThuDanhSach* · list/detail
- twin hoat-dong-nghiem-thu pending_confirm · cấm auto-start
- Step 4b N/A · BFF none · api —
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
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/ios/index.html#sc-cuc-nghiem-thu
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/android/index.html#sc-cuc-nghiem-thu
- peerStdUrl=—
- states: #guest · ?focus=acceptPay|pay · tabs=none

## API / tasks (ids only)
- BFF: none · T-BE-API/MIG: n/a · FormMode↔API: N/A
- T-IOS-CUC-NGHIEM-THU · T-AND-CUC-NGHIEM-THU · T-QA-CUC-NGHIEM-THU
- live gap: hub MISSING dual · danh-sach/detail EXISTS · NghiemThu* ≠ slug
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile
- AC: AC-HUB-01..08 · AC-OUT-01
- OUT: invent hub API · invent to pay · ERP · mfeStdUrl · gộp list/detail/NghiemThu*

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/task/cuc-nghiem-thu.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/design.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/html-to-native-map.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/be/solution-discovery.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/po/requirement.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Dev | `/agent-dev-ios` then `/agent-dev-android` · implement/ios.md · implement/android.md |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |
| Review | After QA · `/agent-review-mobile` |

## Cấm
- ERP.* · invent API/to pay · migration/e2e/build/start:std ở TL · implement native · start role khác (GAP-PKT-ROLE-01)

<!-- compact schemaVersion=1 role=team_lead feature=cuc-nghiem-thu taskId=task_70e293ec -->
