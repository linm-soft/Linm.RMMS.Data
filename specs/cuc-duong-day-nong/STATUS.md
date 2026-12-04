# STATUS — cuc-duong-day-nong

| Field | Value |
|-------|-------|
| feature | `cuc-duong-day-nong` |
| phase | `dev` |
| status | `blocked` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-duong-day-nong.md` · **PO created** |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | `/cuc/duong-day-nong` (web peer) |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` · **api none** trên slug |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-18T14:47:54.734Z` |
| analySkillVersion | `2026.11.15.2` |
| analyContentHash | `sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002` |
| poSkillVersion | `2026.11.15.2` |
| designSkillVersion | `2026.11.15.2` |
| saSkillVersion | `2026.11.15.2` |
| teamLeadSkillVersion | `2026.11.15.2` |
| prototype.reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/ios/index.html` |
| prototype.reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/android/index.html` |
| prototype.artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-duong-day-nong-control-hint.md · cuc-duong-day-nong-bff-endpoints.md · cuc-duong-day-nong-real-data.md · cuc-duong-day-nong-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/cuc-duong-day-nong.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · ui/review/demo-parity.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-duong-day-nong.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md | **blocked** (failed) |
| 5 | qa | qa/scenarios.md · qa/store/cuc-duong-day-nong/CAPTURE.md | pending |
| 6 | review | review/findings.md | pending |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_e3f8a3d9 | cuc-duong-day-nong | data_analy | — | done | roleOnly · sheet static · BFF none · sibling phan-anh pending_confirm |
| task_f798c372 | cuc-duong-day-nong | po | data_analy | done | roleOnly · hash skip · CTX created · AC sheet+tel+CTA · autoApprove ON |
| task_46b16c30 | cuc-duong-day-nong | design | po | done | roleOnly · dual proto · design_confirm approve · demo-parity PASS · hash skip |
| task_0e21a51f | cuc-duong-day-nong | sa | design | done | roleOnly · solution_confirm approve · BFF/API none · FormMode↔API none · Step 4b N/A |
| task_d7fdc498 | cuc-duong-day-nong | team_lead | sa | done | roleOnly · T-IOS/T-AND-CUC-HOTLINE · T-BE n/a · route_confirm approve · compact OK |
| T-IOS-CUC-HOTLINE | cuc-duong-day-nong | dev_ios | team_lead | pending | /agent-dev-ios · sheet HOT-* · tel + CTA |
| T-AND-CUC-HOTLINE | cuc-duong-day-nong | dev_android | team_lead | pending | /agent-dev-android · sheet HOT-* · Intent dial |
| — | phan-anh | — | cuc-duong-day-nong CTA | pending_confirm | reuse URL-MAP · **cấm** auto start (GAP-MOB-ACT-06) |

## Blockers / open questions

- none (tl confirmed · UNCLEAR none · BFF/API none · T-BE n/a)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- web peer: `HotlinePage.tsx` · URL-MAP `/cuc/duong-day-nong`
- handoff compact: `handoff/team_lead-compact.md` · prior `handoff/sa-compact.md`
- reviewUrl: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`
- next: `/agent-dev-ios` + `/agent-dev-android`


## Retry

- from: `data_analy` · at: `2026-11-18T12:46:28.583Z` · board user Retry step
- resolved: `data_analy` **done** · at: `2026-11-18T14:20:19.000Z` · task `task_e3f8a3d9`
