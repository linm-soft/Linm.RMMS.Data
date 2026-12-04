# Handoff compact — qa

schemaVersion: 1
feature: dot-tuan
packKind: hub
role: qa
status: fail
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:20:31.000Z
taskId: task_a9956f8f
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page
analyHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
designHash: sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14
bffHash: sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74
hashSkip: yes

## Decisions
- formPattern: N/A (hub RO · không PUT/POST trên hub)
- thisAction: WaveDHubPage `#sc-dot-tuan` · GET patrol/sessions · CTA sibling/toast
- verdict: **FAIL** · CLI e2e-qa-mobile ×1 `ok=false` · A10-BFF PASS · A11+ blocked · visual **SKIP** (no CORE PNG)
- error: simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 · installed=`com.drvn.rmms.store`
- **cấm** re-run Maestro/xcodebuild/assemble · worker skip capture → Pending capture / review code
- mfeStdUrl: — (**cấm**)
- runtime: API:5101 · BFF:5202 healthy · iPhone 17 Pro Max Booted · Android adb empty
- DoR: **không PASS** · **không** yarn queue completed → queue `failed`
- open questions: none
- next: Pending capture re-run e2e (fix bundle id + attach emulator) · then `/agent-review-mobile` when capture PASS / worker review-code path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kết ca | NavTitle | not captured |
| loading/error/empty | boot states | Status/Banner/Empty | live · cấm fake |
| card.* | code · status · route · chainage | Text/Chip RO | not captured |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | toast sibling |
| btnPetitions | Sổ kiến nghị | SecondaryButton | toast sibling |
| btnInspect | Tuần kiểm… | SecondaryButton | → tuan-kiem |
| toast.loadFail | Không tải ca | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-DT-HUB `#sc-dot-tuan` · session-card · btn-close/petitions/inspect
- PNG: none (launch FAIL) · store `qa/store/dot-tuan/` manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html#sc-dot-tuan · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- A10-BFF PASS · GET patrol/sessions not exercised in UI
- **T-DT-QA-01** FAIL (capture) · deps T-DT-IOS-03,T-DT-AND-03 done

## Debt
- **GAP-QA-E2E-MOB-02** — CLI bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store`
- Android emulator not attached at run
- sibling ket-ca/kien-nghi toast-only (dev debt)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/qa/store/dot-tuan/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/qa/store/dot-tuan/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/STATUS.md
