# Handoff compact — dev

schemaVersion: 1
feature: cuc-nghiem-thu-danh-sach
packKind: list
role: dev
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T04:10:00.000Z
contentHash: sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3
taskId: task_4a911d10
priorTaskId: task_2813dcd9
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile
mfeStdUrl: —

## DoR
- dual list `#sc-cuc-nghiem-thu-danh-sach` PH-01..05: PASS
- GET `patrol/nghiem-thu` (?search&page&pageSize=20): PASS · live BFF catch-all
- empty/error/retry · pager · row→detail toast · back: PASS
- VERIFY: iOS xcodegen+iPhone17Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- T-BE/T-BFF/Step4b: n/a · **cấm** e2e / mfeStdUrl / yarn start:std
- UNCLEAR: none

## Decisions
- Screen owner: CucNghiemThuDanhSach · DES-MOB-ACCEPT-LIST · LOOKUP accept.*
- Twin hoat-dong-nghiem-thu-danh-sach = shared_action · **cấm** fork
- Entry interim: CucDbvn rowAccept → list (hub cuc-nghiem-thu draft)
- Detail sibling pending_confirm → toast only · **cấm** embed
- Repo paged: NghiemThuListPage · **cấm** invent path / Kind B / FAB / ERP.* / demoItems
- Step 4b: N/A

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle/navBack | Text/BackButton | accept.title · → CucDbvn (hub pending) |
| search/searchBtn | SearchField/Button | PH-02 · page=1 |
| list + rows | List/Text/Chip | code·route·status·result·km |
| empty/error/retry | EmptyChrome/Button | PH-04 |
| pager | Pagination | PH-05 · size 20 |

## Screens / zones (ids only)
- DES-MOB-ACCEPT-LIST `#sc-cuc-nghiem-thu-danh-sach` · PH-01..05
- reviewUrlIos/Android = design compact · peerStdUrl=—
- tabs: none · twin shared_action

## API / tasks (ids only)
- FormMode↔API: List RO → GET `patrol/nghiem-thu`
- OUT: invent · Kind B · FAB · `{id}` on list · ERP · mfeStdUrl · demoItems
- T-IOS/AND-CUC-NGHIEM-THU-DANH-SACH: done
- T-QA-CUC-NGHIEM-THU-DANH-SACH: queued `/agent-qa-mobile`

## Debt
- hub `cuc-nghiem-thu` pending · detail pending_confirm
- none compile

## Full paths
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/STATUS.md

## Handoff → QA
- Next: `/agent-qa-mobile` · AC-01..10 · Maestro slug · dual · **cấm** e2e ở Dev

<!-- compact schemaVersion=1 role=dev feature=cuc-nghiem-thu-danh-sach taskId=task_4a911d10 -->
