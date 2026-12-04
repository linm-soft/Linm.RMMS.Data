# Handoff compact — review

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T20:29:45.000Z
taskId: task_9ee58a7d
slash: /agent-review-mobile
autoApprove: ON
review_confirm: fix_gaps
e2eQa: ON (cite QA FAIL · **cấm** e2e@review)
contentHash: sha256:tstt-ch-20261119a+qa-fail-20261119a+review-9ee58a7d
analyHash: sha256:tstt-ch-20261119a

## Decisions
- changeScope: new_page (sheet create Pattern B · POST Source=manual · **cấm** invent CollectController/Excel/media)
- formPattern: create (Pattern B · CTA luôn bật trừ saving · GPS deny on submit · Leave dirty)
- review_confirm: **fix_gaps** (autoApprove ON · không ship)
- reason: QA **FAIL** · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · no CORE PNG · A10-BFF only PASS
- paper: data→po→design→sa→tl→dev compact **khớp** · Dev VERIFY compile **PASS** · spot `#sc-tai-san-thu-thap` + Source=manual dual OK
- visual: **blocked** · PNG none · **cấm** PASS align
- mfe / be: native dual · BFF RoadAssetsMobile + Integration · Step 4b N/A · **cấm ERP.*** · **cấm** mfeStdUrl
- code P0/P1: **none** · **cấm** fix_gaps Dev dual (infra only)
- debt: GAP-MOB-ASSET-COLLECT-MEDIA-01 local photos · media POST later (non-block create)
- open questions: none mới (QA rollback known)
- next: `qa_fail_rollback` · Pending capture · re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- ship: **NO** · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | TopBar | paper OK · device unproven |
| name AC-02 | Tên tài sản | TextInput | POST Name · unproven E2E |
| type AC-03 | Loại tài sản | Select | asset-types · unproven |
| route AC-04 | Tuyến đường | SearchInput | road-routes/search · unproven |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | KmTo optional · unproven |
| status AC-06 | Tình trạng | Select | default tot · unproven |
| gps AC-07 | Vị trí định vị | Text RO | deny on submit · unproven |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | local · media GAP |
| btnSubmit AC-09 | Lưu | PrimaryButton | Source=manual · spot OK |
| btnCancel AC-10 | Hủy | Secondary | leave dirty → hub |
| errBanner / leave / guest | … | Banner / Modal / Empty | Pattern B · unproven E2E |

## Screens / zones (ids only)
- DES-MOB-ASSET-COLLECT `#sc-tai-san-thu-thap` · AC-02…AC-10 · errBanner · acGuestGate · leave-modal · alias `#sc-asset-collect`
- PNG: **none** · align blocked
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap

## API / tasks (ids only)
- FormMode↔API: Create→POST asset/road-assets Source=manual · catalogs GET · opt sessions
- T-IOS/T-AND: prior Dev **PASS** (không re-claim)
- T-QA-TAI-SAN-THU-THAP: **fail** · rollback
- T-BE n/a
- Findings: REV none code · GAP-QA-E2E-MOB-01 / GAP-MOB-E2E-VIS-01 P0 · media GAP P1
- OUT: invent CollectController · media POST · Excel · ERP · mfeStdUrl · e2e@review · implement@review

## VERIFY
- Spec chain hash: consistent (tstt-ch-20261119a)
- Dev compile: prior PASS · **cấm** xcodegen/assemble/e2e lần này
- QA e2e: FAIL · A10-BFF only PASS
- Visual: N/A (no PNG)

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/qa/store/tai-san-thu-thap/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/STATUS.md

<!-- compact schemaVersion=1 role=review feature=tai-san-thu-thap taskId=task_9ee58a7d -->
