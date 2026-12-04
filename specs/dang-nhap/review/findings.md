# Review — Findings — dang-nhap

| Field | Value |
|-------|-------|
| feature | `dang-nhap` |
| title | [Mobile] dang-nhap · Đăng nhập shell |
| this role | `review` · `/agent-review-mobile` |
| status | **blocked** |
| review_confirm | **fix_gaps** (autopilot · `task_f1db6963` · autoApprove=ON) |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| packKind | **`shell`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở review |
| changeScope | `new_page` · dual native `#sc-login` |
| prior · qa | `handoff/qa-compact.md` · **blocked** · e2e FAIL · `task_b503d164` |
| prior · dev | `handoff/dev-compact.md` · **done** · builds PASS · `task_8e705c1c` |
| prior · sa | `handoff/sa-compact.md` · **done** · API-01/02/03 reuse · Step 4b N/A |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · bundle `com.drvn.rmms.store` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · applicationId `com.drvn.rmms.store` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `auth/*` + session-window |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** (prior QA FAIL · **cấm** re-run e2e ở role này) |
| updatedAt | `2026-11-18T18:28:00.000Z` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `LoginView` · `LoginViewModel` · `LoginUseCase` · `AuthRepositoryImpl` · `KeychainTokenStore` · shell gate |
| Android | `LoginScreen` · `LoginViewModel` · `LoginToastHub` · `AuthRepositoryImpl` · `TokenStore` EncryptedSharedPreferences |
| BFF / API | POST `auth/login` · POST `auth/refresh-token` · GET `contract-accounts/session-window` |
| QA store | `qa/store/dang-nhap/` · manifest `ok:false` · PNG **none** |
| contentHash | `sha256:5e477596185ad016424f84cb697ea22393bacd8b75813817ae87f67eb4dbc22f` |
| analyHashPrior | `sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899` |
| skillVersion | agent-review-mobile **2026.11.18.1** |

## Security + permission

| Check | Result |
|-------|--------|
| Token store iOS Keychain · Android EncryptedSharedPreferences | **PASS** — `KeychainTokenStore` · `TokenStore` AES · **cấm** UserDefaults JWT |
| Interceptor Bearer + `X-Company-Id` | **PASS** — iOS `ApiClient` · Android `AuthInterceptor` · company từ JWT claims |
| IDOR `{id}` | **N/A** — login self · no `{id}` mutate trên slug |
| Location/camera Info.plist / Manifest | **N/A** — login shell · GPS/camera OUT thisAction |
| `alert` / `UIAlert` / `AlertDialog` trên Login | **PASS** — toast via session / `LoginToastHub` · empty/fail/offline |
| Plaintext token / forked API | **PASS** — BFF auth only · **cấm ERP.*** |
| Mock ship (`demoItems` làm nguồn màn) | **PASS** — live login UseCase · **GAP-MOB-REAL-02 closed** |
| Invent sibling body / `mfeStdUrl` | **PASS** — forgot = stub sibling · **cấm** API-04 this turn |

## DTO parity (iOS = Android = Web)

| Field | Disposition |
|-------|-------------|
| FormMode↔API | Login → POST `auth/login` dual · body `userName`/`password` |
| Refresh | POST `auth/refresh-token` · shared coordinator |
| Session gate | GET `contract-accounts/session-window` after login |
| Fields `#f-user` / `#f-pass` / `#btn-login` / `#btn-forgot` | **OK** dual a11y/testTag |
| Tabs | **none** · GAP-TAB-01 N/A |
| Type scale / labels | **Accept** — design verified · vision deferred (no PNG) |

## UI align (vision · store PNG + QA Must)

| Zone | Result |
|------|--------|
| A3-CORE vs demo `#sc-login` | **OPEN** — no PNG · **GAP-MOB-E2E-VIS-01** |
| P6-CORE / P6-CORE-2 vs demo | **OPEN** — no PNG · store incomplete |
| demo-parity.md Must (design) | closed on dual HTML · **chưa** chứng native runtime |
| align-ux Must / COLOR / COMP / ICON | **OPEN** — blocked by missing CORE |
| CLI PASS without vision | **FAIL** — GAP-MOB-E2E-VIS-01 |
| bugs `qa/bugs/dang-nhap.md` | **OPEN** — GAP-QA-E2E-MOB-01 |

**Cấm** `review_confirm` PASS khi CORE vision / align Must / bugs OPEN.

## Store gate

| Check | Result |
|-------|--------|
| Store PNG A11/A9/A3/P6/P6-2 | **FAIL** — CAPTURE incomplete · launch FAIL |
| PrivacyInfo.xcprivacy / Play Data safety | **Accept** P2 → `/review-app-submit` (no signup delete-TK) |
| Landing HTTPS / signup delete | **N/A** — shell auth · no signup |
| Family `1` · **cấm** A4 listing | **PASS** — no submit images |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e; prior QA A11-LAUNCH FAIL |
| `qa/e2e/CLICKABLES.md` | inventory-only (no live PNG) · forgot sibling already `pending_confirm` |
| GAP-MOB-ACT-03 | **closed** — `login-forgot` enqueued pending_confirm · **cấm** start (`GAP-MOB-ACT-06`) |

## Real data (5e)

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 demoItems | **closed** — live AuthRepository dual |
| GAP-QA-REAL-01 BFF/DB chứng | **OPEN** — A10-BFF host PASS · launch fail → **không** chứng auth/login + session-window trên device |

AskQuestion (autoApprove=ON): `review_confirm=fix_gaps` · `align_confirm=blocked` · `post_review=re_qa`.

## Findings

| ID | Area | Sev | Finding | Disposition |
|----|------|-----|---------|-------------|
| R-01 | Security | — | Keychain/EncryptedPrefs · X-Company-Id · toast · no plaintext/fork | **OK** |
| R-02 | API | — | API-01/02/03 dual · Step 4b N/A · **cấm ERP.*** | **OK** |
| R-03 | DTO | — | Login DTO + a11y ids parity iOS/Android | **OK** |
| R-04 | Align | **P0** | No CORE PNG · cannot vision vs `#sc-login` | **OPEN** · GAP-MOB-E2E-VIS-01 |
| R-05 | QA | **P0** | e2e launch `org.linmsoft.rmms` ≠ store id `com.drvn.rmms.store` · simctl code=4 | **OPEN** · GAP-QA-E2E-MOB-01 / GAP-QA-E2E-02 |
| R-06 | Store | **P0** | A3/P6/P6-2 missing · capture skip | **OPEN** · GAP-QA-STORE-03 |
| R-07 | Real | **P0** | Device login chưa chứng BFF/DB · GAP-QA-REAL-01 | **OPEN** |
| R-08 | Scope | P2 | sibling `login-forgot` pending_confirm · logout backlog | **Accept** / **Defer** |
| R-09 | Store | P2 | PrivacyInfo / Data safety | **Accept** |
| R-10 | Crawl | — | e2e crawl skipped (role gate) | **Defer** → re-QA |

**Counts:** P0 open=**4** · Must align open=**yes** · security P0=**0**

## Task gate

| Task | Result |
|------|--------|
| T-IOS-01 | PASS (prior Dev) |
| T-AND-01 | PASS (prior Dev) |
| T-BE-01 | **n/a** |
| T-QA-LOGIN-01 | **FAIL** (`task_b503d164`) |
| T-REVIEW-SEC | PASS |
| T-REVIEW-DTO | PASS |
| T-REVIEW-ALIGN | **FAIL** — vision blocked |

## VERIFY GATE (`task_f1db6963` · roleOnly=review)

| Gate | Result |
|------|--------|
| Prior Dev builds (`task_8e705c1c`) | **PASS** — cite compact · **cấm** re-build |
| Prior QA e2e (`task_b503d164`) | **FAIL** — cite compact/CAPTURE/bugs |
| Visual Must | **OPEN** |
| Step 4b BE align | **N/A** |
| This role | **cấm** yarn build/e2e/start:std — artifact + STATUS only |

## Verdict

Shell login dual-native security/DTO/real-source code OK · **không** approve: prior QA FAIL + CORE vision OPEN + GAP-QA-REAL-01. **`review_confirm=fix_gaps`**. Next: board `qa_fail_rollback` → re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` → capture CORE → `/agent-review-mobile` lại. **Cấm** phase=done.

## Handoff

| Field | Value |
|-------|-------|
| write | `specs/dang-nhap/review/findings.md` |
| compact | `specs/dang-nhap/handoff/review-compact.md` |
| review_confirm | **fix_gaps** |
| next | `/agent-qa*` rollback flags · rồi review lại |
| siblings | `login-forgot` = pending_confirm |
