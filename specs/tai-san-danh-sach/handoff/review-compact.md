# Handoff compact — review

schemaVersion: 1
feature: tai-san-danh-sach
packKind: list
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T14:16:29.000Z
taskId: task_fcc57246
slash: /agent-review-mobile
autoApprove: ON
review_confirm: fix_gaps
e2eQa: ON (queued — **cấm** e2e@review)
contentHash: sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44

## Decisions
- changeScope: new_page (list+detail RO same-slug · **cấm** typed CRUD/PUT)
- formPattern: N/A (list+detail RO · Leave dirty N/A)
- review_confirm: **fix_gaps** (autoApprove ON · không ship)
- reason: QA **FAIL** · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · no CORE PNG · capture skip
- paper: data→po→design→sa→tl→dev compact **khớp** · Dev VERIFY compile **PASS**
- visual: **blocked** · `qa/screens/` empty · **cấm** PASS align
- mfe / be: native dual · GET asset/road-assets+/{id} · Step 4b N/A · **cấm ERP.*** · **cấm** mfeStdUrl
- open questions: none mới (QA rollback known)
- next: `qa_fail_rollback` · Pending capture · re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- ship: **NO** · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách tài sản | Text | paper OK · device unproven |
| navBack | Quay lại | BackButton | paper OK |
| guestGate/Login | Đăng nhập… | Empty+CTA | E2E not reached |
| search AL-03 | Tìm mã / loại / tuyến… | SearchText | debounce 320 · unproven E2E |
| list/row AL-04/06 | name/type/code·route·km | List/ListRow | pageSize 50 · unproven |
| empty/error/retry AL-05 | … | Empty/Text/Button | cấm demoItems |
| pager | Trước / Sau | Pagination | pageSize 50 |
| detail.* AL-11 | Chi tiết RO | ReadonlyField | ?id= · unproven |
| pinMap AL-12 | Xem trên bản đồ | Button | ban-do?focus= |
| detail empty AL-13 | notFound/loadError | EmptyChrome | retry |

## Screens / zones (ids only)
- DES-MOB-ASSET-LIST `#sc-tai-san-danh-sach` · AL-03…AL-13 · guestGate · hub `#sc-tai-san` `#tile-list`
- PNG: **none** · align blocked
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach

## API / tasks (ids only)
- FormMode↔API: List→GET asset/road-assets · Detail→GET /{id} · CRUD n/a
- T-IOS/T-AND: prior Dev **PASS** (không re-claim)
- T-QA-TAI-SAN-DANH-SACH: **fail** · rollback
- T-BE n/a
- OUT: invent path · CRUD · Kind B · ERP · mfeStdUrl · e2e@review · implement@review

## VERIFY
- Spec chain hash: consistent
- Dev compile: prior PASS · **cấm** xcodegen/assemble/e2e lần này
- QA e2e: FAIL · A10-BFF only PASS
- Visual: N/A (no PNG)

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/STATUS.md

<!-- compact schemaVersion=1 role=review feature=tai-san-danh-sach taskId=task_fcc57246 -->
