# Team lead — Task — toi-thiet-bi (mobile)

> Status: **confirmed** · `/agent-tl-mobile` · autoApprove route_confirm · 2026-11-19T07:40:00.000Z · task `task_96ad8129`

| Field | Value |
|-------|-------|
| feature | `toi-thiet-bi` |
| title | [Mobile] Thiết bị đăng nhập |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (list sessions · **cấm** typed CRUD) |
| packKind | **`list`** |
| stack | `native_dual` |
| formPattern | N/A — list + revoke confirm · `#sc-toi-thiet-bi` · `DES-MOB-DEVICES` · `ME-DEVICES` |
| Feature Kind | list child under `toi` · **cấm** Kind web / Lin* / mfeStdUrl |
| route_confirm | **route_a** (autoApprove=ON) — `toi` `#meDevices` → push full-page devices · back → `toi` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · `yarn e2e-qa-mobile` · **cấm** TL/Dev chạy e2e / `start:std` |
| Step 4b | **SKIP** · `be_repo_confirm=rmms` · migration **none** |
| T-BE | **n/a** — BFF `AuthSessionsController` live · **cấm** invent RMMS devices |
| scaffold | **không** — repos có sẵn · **không** `/mobile-app-architecture` |
| thisAction | List ME-DEVICES only · revoke + confirm · current → reuse `login-logout` |
| prior · data_analy | **confirmed** · analyHash `sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_76e468b5` |
| prior · design | **confirmed** · dual proto · `design_confirm=approve` · `task_24371b0f` |
| prior · sa | **confirmed** · `solution_confirm=approve` · `task_f1352c71` |
| taskId | `task_96ad8129` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T07:40:00.000Z` |

**Cấm:** `ERP.Service.*` · invent `devices` RMMS API · `mfeStdUrl` · raw `UIAlert`/`AlertDialog` · wire revoke-all UI · bind `ipAddress` · filter/export · gộp shell `toi` · GPS/cam · mock sessions.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Auth `users/me/sessions*` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth live | BFF `AuthSessionsController` → Auth `api/v1/users/me/sessions*` |
| kit | `LinmCard`/`LinmListRow` · `LinmBadge` · confirm kit · `LinmToast` · EmptyChrome · `LinmLargeTitle`/`LinmTopBar` · **không** `T-KIT-*` mới (`kit_skip` / reuse · `kit_missing_confirm=implement_kit` nếu thiếu dual) |
| changeScope | `new_page` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Parent `toi` tap `#meDevices` → push `#sc-toi-thiet-bi` (S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES) · Back → `toi`. **Không** URL HTTP mới · **không** deep-link web. |
| route_b | — không dùng |
| route_c | — không dùng |

AskQuestion (autoApprove=ON · không chờ board): `route_confirm=route_a` · `2026-11-19T07:40:00.000Z`.

IA: `(toi) → Thiết bị đăng nhập → back toi`. **Cấm** tab trên slug · **cấm** gộp shell.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| BFF `AuthSessionsController` GET/POST revoke | **DONE** (SA) | **T-BE** = **n/a** · verify keep · **cấm** Step 4b / migration |
| Auth `users/me/sessions*` | **DONE** | keep · **cấm** invent |
| iOS MyDevices screen + VM + API | **GAP** | **T-IOS-TTB** |
| Android MyDevices screen + VM + API | **GAP** | **T-AND-TTB** |
| Parent `toi` `#meDevices` → push | wire dual | keep · back only |
| Revoke current → logout reuse | reuse `login-logout` | **cấm** invent logout |
| revoke-all / ipAddress UI | **OUT** | **cấm** wire |
| Kit card/badge/confirm/toast | dual reuse / implement_kit | **cấm** raw alert |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-* | kit | — | **n/a** | — | reuse · `kit_missing_confirm=implement_kit` nếu thiếu · **cấm** invent control ngoài map |
| **T-BE** | bff/be | — | **n/a** | — | AuthSessions live · Step 4b **SKIP** · migration **none** · **cấm** `/new-endpoint` RMMS devices |
| **T-IOS-TTB** | ios | SA | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | ME-DEVICES parity · API-01+02 · confirm revoke · e2e ids · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** (+ Max / **iPad Pro 13-inch (M5)** nếu skill) **PASS** · `implement/ios.md` |
| **T-AND-TTB** | android | SA | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` | Same field/API/DoD dual · `./gradlew :app:assembleDebug` **PASS** · `implement/android.md` |
| T-QA-TTB | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | Maestro slug `toi-thiet-bi` · `yarn e2e-qa-mobile` · store PNG · **cấm** TL chạy e2e |

**1 action = 1 feature.** List + revoke only — **cấm** enqueue revoke-all / gộp `toi`.

---

## T-BE — n/a (Step 4b SKIP)

| | |
|--|--|
| `source.repo` | BFF `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · Auth via WebService config |
| Decision | SA `solution_confirm=approve` · controller **DONE** · **không** enqueue Dev BE |
| Contract | GET `auth/sessions` · POST `auth/sessions/{deviceId}/revoke` body `{}` · forward Bearer + `X-Device-Id` |
| OUT | revoke-all UI · ipAddress bind · invent devices RMMS · ERP.* · DbContext trên BFF |

---

## T-IOS-TTB — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `S-TTB-01` · `DES-MOB-DEVICES` · `ME-DEVICES` · `#sc-toi-thiet-bi` · `data-field=device` |
| Pattern | List push từ `toi` · **không** tab · LargeTitle «Thiết bị đăng nhập» |
| Prototype | `ui/prototype/ios/index.html` |
| Map | `ui/html-to-native-map.md` |

### UI (kit cite)

| id | Kit | Notes |
|----|-----|-------|
| pageTitle | `LinmLargeTitle` / TopBar | «Thiết bị đăng nhập» · back → `toi` · e2e `btn-back` |
| devicesHint | Text meta | native adapt · **cấm** browser-only copy |
| device.label | `LinmCard` / `LinmListRow` title | GET `label` · fallback «Thiết bị» · e2e `device-row` |
| device.isCurrent | `LinmBadge` | «Thiết bị này» · ẩn nếu false |
| device.signedInAt | Text datetime | `dd/MM/yyyy HH:mm` · invalid `—` |
| device.lastSeenAt | Text datetime | same |
| deviceLogout | danger button | Confirm trước POST · e2e `btn-device-logout` |
| confirmRevoke | confirm kit | «Đăng xuất thiết bị này?» · **cấm** raw UIAlert · e2e `btn-confirm-ok` / `btn-confirm-cancel` |
| toastOk | `LinmToast` | «Đã đăng xuất thiết bị» |
| empty / loading / error | EmptyChrome / Text / Toast | live-only · **cấm** mock rows |
| ipAddress / revokeAll | — | **OUT** |

### API / client

| Case | Behavior |
|------|----------|
| Load | GET `auth/sessions` · Bearer + **`X-Device-Id` required** |
| Empty | empty chrome · keep back |
| Offline / fail | error toast · **cấm** crash · **cấm** queue |
| Revoke other | Confirm → POST `auth/sessions/{deviceId}/revoke` `{}` → toast OK → refresh list |
| Revoke current (`isCurrent`) | Confirm → POST revoke → **reuse login-logout** (clear session → Login) · **cấm** invent |
| Array shape | root array hoặc `{ data: [] }` — mirror web `asRows` |

### Router

`toi` `#meDevices` → push `MyDevicesView` / equivalent · Back pop `toi`. **Cấm** mfeStdUrl.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. Ghi `implement/ios.md`.

---

## T-AND-TTB — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng S-TTB-01 / DES-MOB-DEVICES / ME-DEVICES · frame proto Android |
| Pattern | List push · **không** tabbar trên slug · **không** `AlertDialog` system |
| Prototype | `ui/prototype/android/index.html` |

### UI / API

Cùng inventory · copy VN · API-01+02 · confirm kit · toast · X-Device-Id · current→logout reuse · OUT ipAddress/revoke-all. Kit cite `html-to-native-map.md`.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

Fail → `build_fail_confirm`. Ghi `implement/android.md`.

---

## DoD (PO lock · Dev must meet)

| id | Criterion |
|----|-----------|
| DOD-01 | Live GET sessions (không mock) |
| DOD-02 | Empty + error states |
| DOD-03 | Card fields: label · badge current · signedInAt · lastSeenAt |
| DOD-04 | Confirm trước revoke · **cấm** raw alert |
| DOD-05 | Revoke other → toast + refresh |
| DOD-06 | Revoke current → reuse logout |
| DOD-07 | Dual ME-DEVICES parity (iOS + Android) |
| DOD-08 | offline→error · token Keychain/secure + X-Device-Id · no GPS/cam |
| DOD-09 | Type ≥13/16 · kit tokens · **cấm** mfeStdUrl / ERP.* |

## Out

- revoke-all UI · ipAddress row  
- invent RMMS devices / DbContext BFF  
- filter · export · tabs · typed CRUD  
- Step 4b / migration · TL e2e / `yarn start:std`

## Next

- Dev: `/agent-dev-ios` (T-IOS-TTB) + `/agent-dev-android` (T-AND-TTB)  
- QA: `/agent-qa-mobile` (queued e2e)  
- Review: `/agent-review-mobile`
