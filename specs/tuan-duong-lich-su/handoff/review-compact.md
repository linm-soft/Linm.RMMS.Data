# Handoff compact — review

schemaVersion: 1
feature: tuan-duong-lich-su
packKind: list
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T11:15:00.000Z
taskId: task_8add0960
contentHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
priorQaHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
priorDevHash: sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (list · HistoryPage SSOT · cite peer patrol-history · BY-URL `/tuan-duong/lich-su` · **cấm** typed CRUD / Excel / sessions primary)
- formPattern: N/A (journal list · filter sheet ≠ dirty form · **không** POST)
- review_confirm: **fix_gaps** (autoApprove) — chain data_analy→dev PASS · QA FAIL blocks ship
- blocking: GAP-QA-E2E-LAUNCH-01 (simctl org.linmsoft.rmms code=4) · GAP-MOB-E2E-VIS-01 (no CORE PNG · visual SKIP · store_qa=skip)
- A10-BFF PASS · A11/A9/A3/P6/P6-2 FAIL · Maestro SKIP
- security/DTO (spec+Dev): Keychain/EncryptedPrefs · Bearer · live check-ins · last-good Toast · **cấm** demoItems
- mfe / be: native_dual · BFF GET check-ins + patrolType=Tuần đường · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***
- residual: GAP-MOB-TDLS-MAP-01 docs later · sibling tuan-duong-detail pending_confirm
- next: install app on sim · `/agent-qa-mobile` Pending capture · then visual re-Review
- DoR: role PASS (findings+compact) · product **không** PASS

## Inventory (slim)
| id | label | review |
|----|-------|--------|
| pageTitle | Nhật ký tuần đường | aligned |
| navPrint / navFilter | In · Lọc | aligned |
| search / filter* / chip | debounce 300 · ≤62d | aligned |
| journal / caHead | day→ca→points · → detail stub | aligned |
| empty/error | live · last-good | aligned (no e2e proof) |
| e2e / visual | CORE | **FAIL / SKIP** |

## Screens / zones (ids only)
- DES-MOB-TDLS-LIST `#sc-patrol-history` · history-search · history-filter-chip · row-history-* · sheet-history-filter · history-list-empty · history-filter-empty
- PNG: **none** · reviewUrlIos/Android = prototype file:// … `#sc-patrol-history`
- peerStdUrl= — (native · **cấm** mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · search/status/from/to · page/pageSize)
- OUT: invent · sessions primary · ERP.* · Excel · mfeStdUrl
- T-TDLS-IOS/AND-01..04: Dev done · T-TDLS-QA-01: **fail** · T-BE n/a

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/qa/store/tuan-duong-lich-su/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| Ops/QA | Install app on sim · `/agent-qa-mobile` re-QA capture CORE |
| Review | After QA PASS · visual align vs prototype `#sc-patrol-history` |

## Cấm
- ERP.* · e2e/build ở Review · implement · mfeStdUrl · start role khác

<!-- compact schemaVersion=1 role=review feature=tuan-duong-lich-su taskId=task_8add0960 -->
