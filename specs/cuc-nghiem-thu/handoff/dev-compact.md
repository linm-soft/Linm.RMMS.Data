# Handoff compact — dev

schemaVersion: 1
feature: cuc-nghiem-thu
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:18:08.000Z
taskId: task_605be44a
contentHash: sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e
priorHash: sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e
analyHash: sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## Decisions
- changeScope: new_page (native dual · URL-MAP `/cuc/nghiem-thu` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- route_a: `#sc-cuc-nghiem-thu` · LAY-NT · PH-HUB · data-testid=cuc-nghiem-thu · push từ cuc-dbvn rowAccept
- tileAccept → cuc-nghiem-thu-danh-sach · tilePay placeholder no to · toast LOOKUP placeholder
- parent rowAccept DELTA: interim list → hub (iOS+Android)
- twin: hoat-dong-nghiem-thu pending_confirm (cấm auto start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nghiệm thu, thanh toán | Text | LOOKUP acceptTitle ≥16 |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| tileAccept | Nghiệm thu | HubTile/NavLink | → cuc-nghiem-thu-danh-sach |
| tileAcceptSub | Quản lý hồ sơ… | Text | LOOKUP acceptListSub |
| tilePay | Thanh toán | HubTile placeholder | no to · data-placeholder=1 |
| tilePaySub | Quản lý hồ sơ… | Text | LOOKUP acceptPaySub |
| tilePayPending | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- DES-MOB-CUC-NGHIEM-THU `#sc-cuc-nghiem-thu` · LAY-NT · PH-HUB
- iOS: `Presentation/Features/CucNghiemThu/*`
- Android: `presentation/feature/cucnghiemthu/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/ios/index.html#sc-cuc-nghiem-thu
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/android/index.html#sc-cuc-nghiem-thu
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none · T-BE/T-BFF n/a · Step 4b N/A
- T-IOS-CUC-NGHIEM-THU done · T-AND-CUC-NGHIEM-THU done
- Gates: xcodegen PASS · xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet PASS
- debt: twin pending_confirm · pay placeholder
- next: `/agent-qa*` (e2eQa ON · **cấm** mfeStdUrl / yarn start:std / e2e ở Dev)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/task/cuc-nghiem-thu.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| QA | `/agent-qa-mobile` · e2e-qa-mobile · **cấm** mfeStdUrl |
| Review | After QA · `/agent-review-mobile` |

## Cấm
- ERP.* · invent hub API · invent to pay · mfeStdUrl · e2e/start:std ở Dev · gộp list/detail/NghiemThu*

<!-- compact schemaVersion=1 role=dev feature=cuc-nghiem-thu taskId=task_605be44a -->
