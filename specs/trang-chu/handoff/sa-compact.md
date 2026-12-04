# Handoff compact — sa

schemaVersion: 1
feature: trang-chu
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T12:05:00.000Z
taskId: task_2a52ee21

## Decisions
- changeScope: new_page (native greenfield · web HomePage SSOT · BY-URL `/trang-chu`)
- formPattern: N/A (hub · no submit)
- solution_confirm: approve (autoApprove ON)
- FormMode↔API: hub N/A · read-only GET on appear (API-01…04)
- entity/migration: none · Step 4b N/A · T-BE n/a
- TZ: tz_na · XCO: xco_na · SHARE: n/a
- mfe / be: native dual · BFF `mobile-bff/api/v1` · BackendRoot Linm.RMMS.WebService · **cấm ERP.*** · **cấm** HomeController / invent `api/v1/home`
- offline: no queue · hub vẫn mở · GPS n/a · camera n/a
- peer pack `home`: keep separate
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.fullName | Họ tên / Khách | Text | API-01 auth/profile |
| orgSignal | company + signal | Text + SignalQuality | JWT + OS |
| activeView | View chip | Chip | toast → web-rmms-role-gate |
| guest* | login / FAQ / privacy | Button / Sheet | dang-nhap · local |
| qa* / supervise* / grid* | tiles | Quick/HomeTile | toast sibling |
| walletAsset | Hồ sơ tài sản | WalletCard | API-03+04 |

## Screens / zones (ids only)
- HM-00…HM-06 · LAY-SUP · #sc-faq · #sc-privacy · DES-MOB-TABBAR
- reviewUrlIos/Android: file://…/ui/prototype/{ios|android}/index.html
- peerStdUrl= — · real_view_parity=v1

## API / tasks (ids only)
- API-01 GET auth/profile
- API-02 GET notification/overview
- API-03 GET integration/road-routes/search
- API-04 GET integration/asset-types
- FormMode↔API: hub N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=n/a
- T-*: T-IOS-TRANG-CHU · T-AND-TRANG-CHU · T-BE n/a
- next: /agent-tl-mobile · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/design.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/STATUS.md
