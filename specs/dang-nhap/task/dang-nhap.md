# Team lead — Task — dang-nhap

> Status: **confirmed** · 2026-11-18T18:14:00.000Z · task `task_992ae6be` · `/agent-tl-mobile`  
> packKind: **shell** · changeScope: **new_page** · autoApprove: ON · e2eQa: ON (queued QA)

| | |
|--|--|
| Feature | `dang-nhap` |
| Title | [Mobile] Đăng nhập (shell auth gate) |
| Role | `team_lead` |
| thisAction | Đăng nhập only · sibling `login-forgot` = pending_confirm · **cấm** gộp (**GAP-MOB-ACT-01/02**) |
| formPattern | Full (shell auth · tabs none) |
| leave | N/A dirty · toast fail/offline · **cấm** native alert |
| mfe | — (native · **cấm** mfeStdUrl / Lin* / ERP.*) |
| ios_repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **confirmed** |
| android_repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **confirmed** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| scaffold_new | no (repos exist) |
| route_confirm | **approve** (autoApprove) · cold start `#sc-login` · root khi unauthenticated · deep link N/A |
| skillVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| contentHashPrior | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |

## Notes

- changeScope=`new_page` · shell login · `#sc-login` · zones DES-MOB-LOGIN / BRAND / FORM
- Kit reuse (cite map · **cấm** T-KIT-* mới): `LinmTextField` · `LinmSecureTextField` · `LinmPrimaryButton` · `LinmNetSignalMark` · `LinmToast` · `LinmKeyboardAwareScroll` · tokens `LinmTokens`
- API reuse SA: API-01/02/03 exist · **T-BE = n/a** · **cấm** app gọi Auth/WebService trực tiếp (qua BFF)
- API-04 forgot = sibling feature · stub UI only · **cấm** pack submit API trong task này
- Dev slash: **`/agent-dev-ios`** + **`/agent-dev-android`** · QA sau: `/agent-qa*` + `yarn e2e-qa-mobile` (role QA only)

## Screens / zones

| id | Surface | Pattern | Route / open | FormMode | Actions | devSlash |
|----|---------|---------|--------------|----------|---------|----------|
| DES-MOB-LOGIN | Login shell | Full | cold start `#sc-login` | Login | submit | /agent-dev-ios · /agent-dev-android |
| DES-MOB-LOGIN-BRAND | Brand | — | — | — | — | same |
| DES-MOB-LOGIN-FORM | Form | — | #f-user · #f-pass · #btn-login | Login | submit | same |
| DES-MOB-HOME-STUB | Post-login stub | — | after API-01 OK | — | — | same |

reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html#sc-login`  
reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html#sc-login`

## Inventory → fields

| id | label | controlHint | kit / notes |
|----|-------|-------------|-------------|
| brand | Logo app | Image | AppIcon 192 alpha · DES-MOB-LOGIN-BRAND · **cấm** device label / rmms.png |
| tagline | Quản lý bảo trì đường bộ | Static | title only |
| userName | Tài khoản | Text | #f-user · required · body.userName |
| password | Mật khẩu | SecureText | #f-pass · eye=chrome · body.password |
| submit | Đăng nhập | Button | #btn-login · POST auth/login |
| forgot | Quên mật khẩu? | Text link | sibling stub · **cấm** API-04 this turn |
| signal | Tín hiệu | SignalQuality | chrome · **cấm** tap cycle |

## FormMode ↔ API

| FormMode / trigger | API | Task |
|--------------------|-----|------|
| Login submit | POST `mobile-bff/api/v1/auth/login` | T-IOS-01 · T-AND-01 (client) |
| Token refresh | POST `mobile-bff/api/v1/auth/refresh-token` | T-IOS-01 · T-AND-01 (session) |
| Session gate | GET `mobile-bff/api/v1/contract-accounts/session-window` | T-IOS-01 · T-AND-01 (post-login) |
| Forgot | POST auth/forgot-password | **out of scope** · sibling |

## Tasks

| id | role | deps | repo | devSlash | skills | status | DoD |
|----|------|------|------|----------|--------|--------|-----|
| T-IOS-01 | Dev | — | Linm.RMMS.Mobile.iOS | `/agent-dev-ios` · `/dev-ios-swiftui` | agent-dev-ios · kit map cite · offline toast | pending | SwiftUI Login = zones + inventory · wire API-01/02/03 via BFF · JWT store · cold start unauth → Login · success → HOME-STUB · fail/offline = LinmToast (**cấm** UIAlert) · field parity html-to-native-map · **cấm** mfeStdUrl · `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · write `implement/ios.md` |
| T-AND-01 | Dev | — | Linm.RMMS.Mobile.Android | `/agent-dev-android` · `/dev-android-compose` | agent-dev-android · kit map cite · offline toast | pending | Compose Login = zones + inventory · wire API-01/02/03 via BFF · JWT store · cold start unauth → Login · success → HOME-STUB · fail/offline = LinmToast (**cấm** AlertDialog native) · field parity · **cấm** mfeStdUrl · `./gradlew` assembleDebug PASS · write `implement/android.md` |
| T-BE-01 | — | — | — | — | — | **n/a** | SA reuse BFF auth/* + session-window · migration none · **GAP-MOB-BFF-01**=none · **không** Dev BE turn · **không** `dotnet build` gate |
| T-QA-LOGIN-01 | QA | T-IOS-01 · T-AND-01 | both | `/agent-qa-mobile` | e2e-qa-mobile | pending | scenarios login happy/fail/offline/validation · Maestro dual · store CAPTURE · **cấm** run ở role TL/Dev unless roleOnly=qa |

### T-IOS-01 detail

- Screen: DES-MOB-LOGIN · BRAND · FORM · `#sc-login`
- Controls: brand · tagline · userName · password(+eye) · submit · forgot(stub) · signal(chrome)
- Networking: BFF only · after login JWT · refresh API-02 · gate API-03
- Offline: toast · **no** auth request queue
- Offline GPS/camera/push: N/A
- Store: no signup delete-TK · **cấm** localhost/LAN ship URLs
- Cite: `ui/html-to-native-map.md` · `ui/design.md` · `handoff/design-compact.md` · `handoff/sa-compact.md`

### T-AND-01 detail

- Mirror T-IOS-01 trên Compose · cùng zone ids · cùng BFF contract · cùng toast/offline rules
- Cite cùng map/design/sa compact

### Explicit non-goals

- **cấm** implement sibling `login-forgot` submit / API-04
- **cấm** logout (backlog)
- **cấm** ERP.* / mfeStdUrl / yarn build|e2e|start:std ở Dev unless instructed
- **cấm** T-KIT-* (kit listed reuse)
- **cấm** gộp iOS+Android thành 1 task id không tách

## Skills pack (Dev)

| Task | Must load |
|------|-----------|
| T-IOS-01 | `/agent-dev-ios` · `/dev-ios-swiftui` · html-to-native-map · design-compact |
| T-AND-01 | `/agent-dev-android` · `/dev-android-compose` · html-to-native-map · design-compact |

## Handoff next

1. Dev: T-IOS-01 rồi T-AND-01 (parallel OK) · write `implement/ios.md` · `implement/android.md`
2. QA: T-QA-LOGIN-01 · `qa/scenarios.md` · e2e-qa-mobile
3. Review: `review/findings.md`

## Full paths

- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/task/dang-nhap.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/STATUS.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/design.md`
- html-to-native-map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/html-to-native-map.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/be/solution-discovery.md`
- prior compact: `handoff/{data_analy,po,design,sa}-compact.md`
