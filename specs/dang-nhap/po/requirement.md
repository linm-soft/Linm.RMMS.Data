# PO — Requirement — dang-nhap (mobile shell)

| Field | Value |
|-------|-------|
| feature | `dang-nhap` |
| title | [Mobile] Đăng nhập |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`shell`** (PO confirm · data-analy đề xuất) |
| stack | `native_dual` |
| thisAction | **Đăng nhập** `#sc-login` submit only · **không** gộp forgot / logout |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_4889607d` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/dang-nhap` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` |
| prior | data-analy **confirmed** · `specs/_data-analy/dang-nhap-control-hint.md` · `dang-nhap-bff-endpoints.md` · `dang-nhap-real-data.md` · `dang-nhap-action-tree.md` · `handoff/data_analy-compact.md` · contentHash `sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899` · bffContentHash `sha256:bb08689f33ad492e0147005028cc53b88fc55f5226ab4ea62e2eb126b714f594` · **hash skip** — **cấm** re-scan demo HTML (`GAP-PO-DEMO-RESCAN-01`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T18:01:18.000Z` |
| taskId | `task_4889607d` |

**Cấm:** gộp sibling `login-forgot` / `login-logout` (`GAP-MOB-ACT-01/02`) · Grid AC web / Report AC Lin* · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` / `window.alert` · watermark «bản Gói N» / «gen realapp» (`GAP-DEV-MOB-PLACEHOLDER-01`) · local `PasswordHash` · invent companyCode / biometric Gói 1 · clone AuthController · start sibling `pending_confirm` (`GAP-MOB-ACT-06`).

## 1. Goal

Shell **Đăng nhập** native dual (iOS SwiftUI + Android Compose): brand AppIcon · form Tài khoản + Mật khẩu · nút **Đăng nhập** → POST Auth thật · toast lỗi/success · navigate Home. Persona: Tuần đường / Ban QLDA / store reviewer. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · mật khẩu local · WebView bọc HTML demo · `mfeStdUrl`.

**1 action = 1 feature.** Slug `dang-nhap` = submit `#sc-login` `DES-MOB-LOGIN`. Link **Quên mật khẩu?** = sibling `login-forgot` (`pending_confirm`). **Đăng xuất** = sibling backlog `login-logout` trên `#sc-me`. Eye MK · tín hiệu · build meta = **chrome** (không enqueue).

## 2. changeScope `new_page`

Native shell login Gói 1 — SSOT visual = dual HTML `#sc-login` (iOS 390×844 · Android 412×915 · **parity copy** `#i-*` / `#f-user` / `#f-pass`). Không bảng Current vs New (`edit_page`). Field + API khớp CTX `dang-nhap.md` → `login.md` + data-analy — **cấm** clone web Kind G overlay «Về Trang Chủ» làm AC ship bắt buộc trên mobile launch (mobile = full shell auth gate).

## 3. DoD (đo được)

1. Dual native: iOS SwiftUI + Android Compose — **cùng** zone `#sc-login` / `DES-MOB-LOGIN`: brand · form · submit · meta forgot + tín hiệu. Frame proto iOS 390×844 · Android 412×915.
2. Brand = AppIcon `logo/mobile` (DES-MOB-LOGIN-BRAND) · tagline **Quản lý bảo trì đường bộ** · **cấm** `rmms.png` / wordmark invent.
3. Fields required: `userName` (Tài khoản · username hoặc SĐT · **cấm** mã đơn vị) · `password` (SecureText · eye = chrome).
4. Submit **Đăng nhập** → `POST auth/login` body `{ userName|username, password }` · success → toast in-app → Home · store JWT Keychain / EncryptedSharedPreferences · **chỉ** `{BffPrefix}`.
5. Sau login (INTERNAL skip): `GET contract-accounts/session-window?authUserId=` · 403 `CONTRACT_WINDOW_CLOSED` → toast + forceLogout · **cấm** fake 200.
6. Lỗi sai MK / Inactive / hết hạn HĐ / 4xx → `LinmToast` in-app · **cấm** system alert.
7. Offline → **không submit** · toast · **cấm** local PasswordHash / offline queue login.
8. Link **Quên mật khẩu?** → navigate/toast theo sibling stub **không** implement forgot API trong slug này · **cấm** enqueue `login-forgot` trước Approve (`GAP-MOB-ACT-06`).
9. Typography: label/tab ≥13 · field ≥16 (`typography-analy-qa.md`) · `tabs: none`.
10. Dual parity: cùng copy VN · cùng `#i-*` / `#f-user` / `#f-pass` · **cấm** invent icon · **cấm** AC bắt tap cycle tín hiệu / device label «iPhone» (`chrome-skip-and-field-parity.md`).
11. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
12. QA (role sau): Maestro slug `dang-nhap` only · live sim 6.9" + emulator · fill `#f-user` / `#f-pass` / submit · store PNG `qa/store/dang-nhap` · seed REVIEW-ACCOUNTS / Auth SeedDefaults — **cấm** in-app mock users · **cấm** `yarn e2e-qa` web.
13. BE align: **không** endpoint mới — reuse Auth NuGet + rewrite + session-window. Step 4b `/new-endpoint` **N/A**. **Cấm** invent `auth/refresh` (đúng = `refresh-token`).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/dang-nhap.md` | alias shell · packKind shell |
| CTX-02 | `docs/context/features/login.md` | SSOT login · §2 UI · §3 API · §7 demo |
| CTX-03 | `docs/plan/login-contract-lifecycle/SPEC.md` | contract window · Status |
| DEM-01 | `specs/mobile-p1/ui/prototype/ios/index.html` `#sc-login` | iOS 390×844 · `DES-MOB-LOGIN` · **hash skip cite** |
| DEM-02 | `specs/mobile-p1/ui/prototype/android/index.html` `#sc-login` | Android 412×915 · parity |
| DEM-03 | `specs/dang-nhap/ui/prototype/` | pack stub — Design chép dual |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/dang-nhap-control-hint.md` | controlHint · tech factors |
| DA-02 | `specs/_data-analy/dang-nhap-bff-endpoints.md` | BFF auth/* + session-window |
| DA-03 | `specs/_data-analy/dang-nhap-real-data.md` | §A/§B **PASS** · catalog none · map none |
| DA-04 | `specs/_data-analy/dang-nhap-action-tree.md` | 1 primary + sibling |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `mobile-bff/api/v1` · Auth rewrite |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | session-window · **cấm ERP.*** |
| STORE | `docs/plan/release-mobile/store/REVIEW-ACCOUNTS.md` | store review accounts |

**Cấm** cite `mfeStdUrl` / `http://localhost:9301/` trên artifact native. **Cấm** re-crawl DemoRoot.

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + `#sc-login` dual (hash skip).

| Field | VN | controlHint | Required | Kit / notes |
|-------|----|-------------|----------|-------------|
| brand | Logo app | Image | * | AppIcon `logo/mobile` · DES-MOB-LOGIN-BRAND · **cấm** wordmark |
| tagline | Quản lý bảo trì đường bộ | Static text | | chrome OS · demo `.login-brand p` |
| userName | Tài khoản | Text | * | `#f-user` · username/SĐT · **cấm** companyCode |
| password | Mật khẩu | SecureText | * | `#f-pass` · eye toggle = **chrome** |
| submit | Đăng nhập | Button primary | * | **this action** · POST `auth/login` |
| forgot | Quên mật khẩu? | Text link | | sibling `login-forgot` · **cấm** gộp |
| signal | Tín hiệu | SignalQuality | | Tốt / TB / Yếu · **chrome** · **cấm** AC tap cycle |
| buildMeta | bản Gói … | Static text | | chrome · **cấm** ship watermark AC |
| companyCode | Mã đơn vị | — | | **Ẩn Gói 1** |
| biometric | Khuôn mặt / vân tay | — | | **Ẩn Gói 1** · **cấm** invent |

Toast / banner → `LinmToast`. **Cấm** AC implement raw khi kit đã map.

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

| Action / zone | Method | Path | In slug `dang-nhap`? |
|---------------|--------|------|----------------------|
| Đăng nhập | POST | `auth/login` | **yes** — primary |
| Làm mới phiên | POST | `auth/refresh-token` | chrome post-login · path **refresh-token** |
| Cửa sổ HĐ | GET | `contract-accounts/session-window?authUserId=` | **yes** — sau login · skip INTERNAL |
| Quên MK | POST | `auth/forgot-password` | **no** — sibling |
| Đăng xuất | POST | `auth/logout` | **no** — backlog `#sc-me` |
| Sessions / mimic | — | `auth/sessions*` · `auth/mimic*` | **no** — không shell |

**Cấm** app biết Auth/WebService URL · DbContext trên Mobile.Bff · invent resource.

## 7. Open questions — PO chốt

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | data-analy `shell` | **Confirm `shell`.** **Cấm** Grid/Report AC Lin*. |
| GAP-LOGIN-01 | local vs Platform | **Platform only** — Auth NuGet qua Mobile.Bff rewrite |
| companyCode / biometric | demo ẩn | **Ẩn Gói 1** — **cấm** invent control |
| forgot link | sibling | **pending_confirm** `login-forgot` — shell chỉ wire link · **không** start pack |
| logout | sibling | backlog `login-logout` trên Tôi |
| offline | submit? | **no submit** · toast · **cấm** local hash |
| GAP-PO-STORE-01 | signup / xóa TK | **N/A** — shell **không** signup · không AC xóa tài khoản |
| hash skip | re-scan demo? | **Không** — cite DEM-01/02 + DA-* · `GAP-PO-DEMO-RESCAN-01` |
| Cluster path | `specs/dang-nhap/_data-analy/` | **N/A** — SSOT = `specs/_data-analy/dang-nhap-*` |

UNCLEAR field = **none** — không AskQuestion field.

## 8. Screens (REQUIRED)

| Surface | Demo | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|------|---------|----------|------------------------------|------------|
| Đăng nhập | `#sc-login` `DES-MOB-LOGIN` · zones BRAND + FORM · iOS + Android | **Full** (shell auth) | Login submit | Fill user/pass · POST login · session-window · toast · → Home | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: form quên MK · logout · companyCode · biometric · switch-company · change-password toolbar.

§ Tab index: `tabs: none`.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | **Cấm** submit · toast in-app · form giữ · **cấm** local PasswordHash |
| AC-D-02 | GPS deny | **N/A** — không GPS |
| AC-D-03 | Leave dirty | **N/A** — shell launch / không modal leave |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert`. Mọi phản hồi = `LinmToast` |
| AC-D-05 | Keyboard | Field focus · submit không bị che · dismiss sau success |
| AC-D-06 | Safe area | Brand + form + meta không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** Gói 1 |
| AC-D-08 | Signal | Chrome display Tốt/TB/Yếu · **cấm** AC bắt tap cycle |
| AC-D-09 | Token | Login response → Keychain / Encrypted · app chỉ `{BffPrefix}` |
| AC-D-10 | Camera / push | **N/A** |
| AC-F-01 | Empty required | Submit disabled hoặc toast thiếu field · **cấm** POST rỗng |
| AC-F-02 | Sai MK / Inactive | Toast · **không** navigate Home · **cấm** alert |
| AC-F-03 | Success | Toast → Home · token stored |
| AC-F-04 | CONTRACT closed | 403 `CONTRACT_WINDOW_CLOSED` → toast + forceLogout |
| AC-F-05 | Forgot tap | Sibling stub only · **không** POST forgot trong slug |
| AC-F-06 | Dual parity | iOS + Android cùng copy + `#f-user` / `#f-pass` / submit |
| AC-F-07 | Typography | label ≥13 · field ≥16 |
| AC-F-08 | Refresh path | Dùng `auth/refresh-token` · **cấm** invent `auth/refresh` |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| Offline / 4xx / Inactive / HĐ | `LinmToast` · **cấm** native alert |
| Success | Toast → Home |
| Forgot | Link sibling · không modal invent |

## 11. Out of scope (this pack)

- Sibling `login-forgot` / `login-logout` / reset-password / sessions / mimic / switch-company
- companyCode · biometric · WebView HTML login
- Local `rmms_users.PasswordHash` · in-app `demoItems` user list
- Grid AC / Report AC / Lin* / erp-form-context / `mfeStdUrl`
- ERP.WebService / Domains/Master / clone AuthController
- AC ship watermark «bản Gói N» / process «gen realapp»
- Start `pending_confirm` sibling

## 12. KPI (HĐ Gói 1 — màn này)

Shell đăng nhập platform JWT là cổng hiện trường: Auth thật + cửa sổ HĐ defense — **một** slug submit. DoD: dual `#sc-login` + POST `auth/login` + toast/no-alert + offline no-submit + token secure store.

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `dang-nhap` / **`shell`** (confirmed) |
| phase_from / phase_to | po **confirmed** → design pending |
| STATUS | `specs/dang-nhap/STATUS.md` |
| Context / Demo / DI | CTX-01/02 · DEM dual `#sc-login` (hash skip) · no Excel |
| controlHint / UNCLEAR | §5 · none |
| Screens / Pattern / `devSlash` | Full shell `#sc-login` · `/agent-dev-ios` + `/agent-dev-android` |
| Grid AC / Report AC | **N/A** — shell |
| Leave | N/A dirty · toast fail/offline |
| peerStdUrl / reviewUrl | **cấm** `mfeStdUrl` · Design mở dual `file://…/mobile-p1/ui/prototype/{ios,android}/index.html#sc-login` + pack stub `specs/dang-nhap/ui/prototype/` |
| ux-analy | `/mobile-ui-ux-analy` → `ui/ux-analy.md` §1–§9 **REQUIRED** trước `design_confirm` |
| Kit | TextField / SecureField + eye · PrimaryButton · Toast · Image AppIcon · Signal chrome — verify dual |
| BFF | DA-02 · login + refresh-token + session-window |
| real-data | DA-03 §A+§B **PASS** |
| Open questions | §7 đã chốt — Design **không** vẽ company/biometric · **không** gộp forgot |
| Next AskQuestion | autoApprove=ON — `design_confirm` khi Design xong **cả hai** mock + ux-analy |
| Next slash | `/agent-design-mobile` |
| Chain this turn | **không** (roleOnly=po) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** start:std / mfeStdUrl |

Design: HIG + Material · copy VN dual · zones DES-MOB-LOGIN* · **cấm** skin Ministry · **cấm** invent icon.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:01:18.000Z |
| versionGate | ok |
| contentHash | sha256:574ca993e1ce7ef35f53cdb214766946d102519c60049d9ff5266450c0ef2899 |
| bffContentHash | sha256:bb08689f33ad492e0147005028cc53b88fc55f5226ab4ea62e2eb126b714f594 |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
