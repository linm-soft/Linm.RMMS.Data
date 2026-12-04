# Team lead — Task — toi (mobile shell)

| Field | Value |
|-------|-------|
| feature | `toi` |
| packKind | **`shell`** |
| changeScope | `new_page` (native greenfield · web MeTabPage SSOT) |
| formPattern | N/A (shell list · no submit) |
| thisAction | **1 action** slug `toi` only — hub `#meRoot` / S-TOI-01 · **cấm** implement sibling screens |
| route_confirm | **approve** (autoApprove ON) — `route_toi` |
| ios_repo_confirm | **confirm** · `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android_repo_confirm | **confirm** · `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| taskId | `task_798ac6d5` |
| skillVersion | `2026.11.15.2` |
| updatedAt | `2026-11-15T03:40:00.000Z` |

## Source lock

| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** · **cấm** Step 4b / migration |
| kit | **shared_kit** cite `ui/html-to-native-map.md` — `LinmLargeTitle` · `LinmStatusCapsule` · `LinmNetSignalMark` · `LinmListRow` (listLeading 30 · chevron · badge) · `LinmPrimaryButton` · `LinmBadge` · `LinmToast` · `LinmTabBar` (`shell-tabs`) · **cấm** T-KIT control mới (reuse peer `me` kit) |
| demo | N/A · zone `DES-MOB-ME` · peerStdUrl= — · **cấm mfeStdUrl** |

### route_toi

| | |
|--|--|
| Tab | Shell **Tôi** · `LinmTabBar` / `DES-MOB-TABBAR` · glyph 22 · `tabLabel` 13 · **cấm** pill |
| Deep link | `/toi` (URL-MAP MeTabPage) |
| Screen | S-TOI-01 · `DES-MOB-ME` · `#meRoot` · `#meProfile` · rows `#meOffline`…`#meLogout` · guest `#meLoginCta` |
| Nav out | sibling rows **nav only** → enqueue pending_confirm (không code sibling trong pack này) |
| Logout | Confirm → `reuse=login-logout` POST `auth/logout` · **cấm** T-BE logout trong `toi` |

## Screens / zones (ids)

- S-TOI-01 · DES-MOB-ME · `#meRoot` · `#meProfile` · `data-field=views` · `#meOffline` · `#meNotify` · `#meFeedback` · `#meChainage` · `#meDevices` · `#mePassword` · `#meInfo` · `#meLogout` · `#meLoginCta` (guest)
- Prototype: `specs/toi/ui/prototype/ios/index.html` · `…/android/index.html`
- Map cite: `specs/toi/ui/html-to-native-map.md`

## API (FormMode↔API)

| Mode | API | Notes |
|------|-----|-------|
| view S-TOI-01 | **API-01** GET `auth/profile` | enrich roleCaps / jobTitle* · displayName |
| logout | **reuse** POST `auth/logout` | slug `login-logout` only |
| views.* | local `viewRole` | **không** BFF |
| OUT | PUT profile · change-password · sessions · feedbacks | sibling packs |

**T-BE-\* = n/a** · Step 4b **SKIP** · entity/migration **none**.

## Tasks

| id | layer | status | deps | skills / devSlash | DoD |
|----|-------|--------|------|-------------------|-----|
| **T-IOS-TOI** | ios | pending | — | `/agent-dev-ios` · `/dev-ios-swiftui` | Feature `Presentation/Features/Toi` (hoặc Me-align `toi`) · LargeTitle hero + org/signal + view tiles + `LinmListRow` rows + guest login CTA + logout confirm · GET `auth/profile` live · signal Tốt/TB/Yếu/Mất mạng · type ≥13 · kit map cite · field parity prototype iOS · offline hub row → `luu-tru` nav only · **cấm** WebView / ERP.* / invent API · build dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS |
| **T-AND-TOI** | android | pending | — | `/agent-dev-android` · `/dev-android-compose` | Feature `presentation/feature/toi` · parity dual kit · same API + zones · type ≥16 · `assembleDebug` PASS · **cấm** `Icons.Filled` tab / wifi glyph trên signal |
| **T-BE-API** | be | **n/a** | — | — | Auth profile + enrich **live** · không đổi contract |
| **T-BE-MIG** | be | **n/a** | — | — | Step 4b SKIP |
| **T-QA-TOI-01** | qa | queued | T-IOS-TOI · T-AND-TOI | `/agent-qa-mobile` | scenarios shell · profile load · guest CTA · logout reuse · sibling nav smoke · signal copy · **T-QA-TAB-01** cite `tab-index-analy-review.md` (tab Tôi) · e2eQa ON → `yarn e2e-qa-mobile` **chỉ** role QA |

## Sibling (analy enqueue — cấm pack submit API vào `toi`)

`toi-gop-y` · `toi-ly-trinh` · `toi-thiet-bi` · `toi-doi-mat-khau` · `toi-cap-nhat` · `thong-bao` · `luu-tru` · (+ host `cau-hinh-chuc-vu` / LinmSoft mimic) — **pending_confirm** only.

Peer P1 slug `me` = hub riêng — **không** gộp artifact / task.

## Notes

- `changeScope=new_page` · packKind=`shell` · formType N/A (không dùng T-UI-LIST web pack)
- autoApprove ON · design_confirm=approve · solution_confirm=approve
- e2eQa ON — **queued** QA · **cấm** e2e / start:std / yarn build ở TL
- Dev handoff: iOS trước (native cwd) rồi Android · compact `handoff/team_lead-compact.md`

## Version meta

skillId=agent-tl-mobile · skillVersion=2026.11.15.2 · workflowVersion=2026.11.15.2 · generatedAt=2026-11-15T03:40:00.000Z · analyHash=sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b
