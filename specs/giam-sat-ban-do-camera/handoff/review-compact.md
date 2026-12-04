# Handoff compact — review

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T00:50:00.000Z
taskId: task_ef1da5a8
priorTaskId: task_40e42114
contentHash: sha256:giam-sat-ban-do-camera-control-hint-20261119
bffContentHash: sha256:cameras-gis-tiles-live-20261119
realDataHash: sha256:giam-sat-ban-do-camera-real-data-20261119
autoApprove: ON
review_confirm: fix_gaps
changeScope: new_page
formPattern: N/A (Map + sheet + live · FormMode none)
e2eQa: ON (queued re-QA — **cấm** e2e ở review)

## Decisions
- Artifact chain analy→PO→Design→SA→TL→Dev: **PASS** (GSCAM-00..09 · cameras+gis+live · OUT wall/patrol/ERP/mfeStdUrl)
- Hash SSOT aligned · Step4b N/A · Dev build verify prior PASS
- QA **FAIL** · GAP-QA-E2E-MOB-01 (A11-LAUNCH wrong bundle `org.linmsoft.rmms` ≠ `com.drvn.rmms.store`)
- Visual: SKIP · PNG none · **cấm** PASS static
- review_confirm: **fix_gaps** · **cấm** phase=done
- Next: qa_fail_rollback → re-QA store ids → Pending capture → re-review visual

## Inventory (slim)
| id | controlHint | review |
|----|-------------|--------|
| mapHost | Map | desk OK · runtime blocked |
| overlayPins | MapPin | desk OK · no PNG |
| baseStd/Sat · locateMe | Chip | desk OK · no PNG |
| searchHint · camRow · btnMore | Search/List/Button | desk OK · no PNG |
| livePane | VideoPlayer | LIVE-01 artifact OK · no PNG |
| guestMsg · btnLogin | Empty/Button | desk OK · no PNG |
| emptySheet · toastErr | Empty/Toast | desk OK · no PNG |

## Screens / zones (ids only)
- `#sc-giam-sat-ban-do-camera` · GSCAM-00..09
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/ios/index.html#sc-giam-sat-ban-do-camera`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/android/index.html#sc-giam-sat-ban-do-camera`
- PNG: — · peerStdUrl= — · demo=N/A

## Gaps
- GAP-QA-E2E-MOB-01 P0 · A11-LAUNCH
- GAP-QA-CAPTURE-01 P0 · A3/P6 missing

## UNCLEAR
- none (gaps known)

## Full paths
- findings: …/review/findings.md
- CAPTURE: …/qa/store/giam-sat-ban-do-camera/CAPTURE.md
- prior: …/handoff/qa-compact.md · dev-compact.md
- STATUS: …/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Board / QA | qa_fail_rollback · re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · capture CORE |
| Review | after re-QA + PNG · visual gate |

## Cấm
- ERP.* · phase=done · e2e/start:std ở review · mfeStdUrl · start role khác

<!-- compact schemaVersion=1 role=review feature=giam-sat-ban-do-camera taskId=task_ef1da5a8 -->
