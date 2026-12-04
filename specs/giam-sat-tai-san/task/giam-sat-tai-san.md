# Team lead — Task — giam-sat-tai-san (mobile hub dash RO)

| Field | Value |
|-------|-------|
| feature | `giam-sat-tai-san` |
| title | [Mobile] Giám sát → Thông tin tài sản (hub dash by type) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (hub · dash count by type · **cấm** typed CRUD · **cấm** FilterBar/export/map-on-slug) |
| packKind | **`hub`** (PO + Design + SA confirm · Live GET `gis/summary-by-type` · dual chrome · guest/empty/error+Retry · LABEL-01 client map) |
| stack | `native_dual` |
| Feature Kind | **hub dash RO** push `#sc-supervise-asset-dash` `DES-MOB-GSTS` · zones GSTS-00…07 · **cấm** Kind A–G web / Grid / Report / `mfeStdUrl` / invent dash ctrl |
| formPattern | N/A (hub · FormMode View only · no submit) |
| route_confirm | **route_a** (autoApprove=ON) — entry `/giam-sat/tai-san` → push `#sc-supervise-asset-dash` · Back → `giam-sat` · typeRow → `tai-san-danh-sach?type=` · segMap → `ban-do` · guest → `dang-nhap` · **cấm** invent tab / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/giam-sat-tai-san` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/giam-sat-tai-san-*.md` · `handoff/data_analy-compact.md` · `task_fece9d2c` · skillVersion `2026.11.18.1` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_4526fedc` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-supervise-asset-dash` · `handoff/design-compact.md` · `task_1308c045` · `design_confirm=approve` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step4b=N/A · `task_5cc64b68` |
| taskId | `task_3a9c189a` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-20T02:15:00.000Z` |
| thisAction | **Hub dash RO** `#sc-supervise-asset-dash` only · GET `gis/summary-by-type` · total + typeRow · LABEL-01 client assetTypeLabel/icon · nav siblings cite · guest/empty/error+Retry · dual chrome · **cấm** invent API / ERP / fake counts / gộp AssetHub `tai-san` / `cuc-tai-san` / primary `asset/road-assets/summary-by-type` |

**Cấm:** invent `GET giam-sat-tai-san` / dash controller · invent label API · ERP.* · WebView HTML · `mfeStdUrl` · CRUD/FilterBar/export/map-on-slug/POST · fake counts · `UIAlert` / `AlertDialog` · raw `TabView` / M3 `NavigationBar` · gộp AssetHub / `cuc-tai-san` · primary `asset/road-assets/summary-by-type` · Step 4b / migration / e2e / `yarn build` / `yarn start:std` ở TL · implement native Write ở role TL · enqueue sibling start.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **reuse** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · Gis summary-by-type proxy |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP **Gis** · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET gis/summary-by-type` Bearer · optional `zoneOrgCode` omit P1 · OUT `totalCount` / sum · `items[]` type/count/assetCode · **cấm** invent path |
| kit | reuse map dual — `LinmTopBar` · Segment · ListRow/RichCard · Empty/Error+Retry · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **N/A** |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse live GET · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — xem bảng dưới + `task/route_confirm.md` |
| `kit_skip` | yes · kit map dual · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — Gis GET **LIVE** · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — BFF proxy `gis/summary-by-type` đủ |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/giam-sat/tai-san` → push `#sc-supervise-asset-dash` / `DES-MOB-GSTS` (data-testid=`giam-sat-tai-san`). Back / leading → parent `giam-sat`. Appear (auth): GET `gis/summary-by-type` · bind total + typeRows · empty → EmptyChrome · fail/offline → Error+Retry · **cấm** fake counts. typeRow tap → `tai-san-danh-sach?type=` (cite sibling **done**). segMap → `ban-do` (cite **done**). Guest → Empty+CTA Login → `dang-nhap` · **no GET**. Pack `tabs: none` · shell Tab 5 **giữ**. LABEL-01: client `assetTypeLabel`/`icon` map · **cấm** invent label API. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) Login → Giám sát hub → push #sc-supervise-asset-dash · back pop giam-sat · typeRow = tai-san-danh-sach?type= · segMap = ban-do`. Peer ≠ AssetHub `tai-san` · ≠ `cuc-tai-san`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar` / `LinmTopBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-20T02:15:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-supervise-asset-dash` | **DELTA** — Design dual prototype · native screen **chưa** ship owner slug | **T-IOS-GIAM-SAT-TAI-SAN** |
| Android `#sc-supervise-asset-dash` | **DELTA** — same | **T-AND-GIAM-SAT-TAI-SAN** |
| `GET gis/summary-by-type` | BE Gis + Mobile.Bff proxy **live** | **reuse** · bind total + rows |
| Entry hub → `/giam-sat/tai-san` | **DELTA** wire push owner slug | phần T-IOS/AND |
| LABEL-01 client label/icon | Design AC | **DELTA** client map · **cấm** invent API |
| Sibling `tai-san-danh-sach` / `ban-do` | STATUS **done** | **cite** nav only · **cấm** re-enqueue |
| Peer AssetHub `tai-san` / `cuc-tai-san` | live khác slug | **cấm gộp** |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-GIAM-SAT-TAI-SAN | kit | — | **n/a** | — | Kit hub **đã map dual** · Design `kit_missing_confirm` **N/A** — **không** giao Dev kit |
| **T-IOS-GIAM-SAT-TAI-SAN** | ios | SA · route_a · kit_skip | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | New `#sc-supervise-asset-dash` · GSTS-00…07 · TopBar «Thông tin tài sản» · Segment List/Map · total Live · typeRow + LABEL-01 · guest/empty/error+Retry · GET `gis/summary-by-type` · nav siblings · **cấm** invent/ERP/fake/AssetHub gộp · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-AND-GIAM-SAT-TAI-SAN** | android | SA · route_a · kit_skip · T-IOS | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same zones/API/DoD dual · Compose parity · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — Gis GET live · Step 4b **N/A** · **cấm** ERP.* |
| **T-BFF-*** | bff | — | **n/a** | — | proxy `gis/summary-by-type` đủ |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · migration=none |
| **T-QA-GIAM-SAT-TAI-SAN** | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | AC hub AUTH/LOAD/TOTAL/ROWS/NAV/EMPTY/ERR/OFFLINE/DUAL · dual PNG · e2e-qa-mobile · **cấm** TL chạy |

### Deps

```
T-BE-API (n/a) → T-IOS-GIAM-SAT-TAI-SAN → T-AND-GIAM-SAT-TAI-SAN → T-QA-GIAM-SAT-TAI-SAN
```

Serial Dev: iOS trước · Android sau (parity).

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông tin tài sản | NavTitle | LOOKUP |
| navBack | Giám sát | BackButton | → `giam-sat` |
| guest*/Login | Đăng nhập… | Empty+CTA | → `dang-nhap` · no GET |
| segList/Map | Danh sách / Bản đồ | Segment | map → `ban-do` |
| totalLabel/Count | Tổng số | Text | Live totalCount/sum |
| typeRow* | loại · count | ListRow/RichCard | → `tai-san-danh-sach?type=` · LABEL-01 |
| empty*/err*/Retry | empty · lỗi | Empty/Error | **cấm** fake |

controlHint cite: `specs/_data-analy/giam-sat-tai-san-control-hint.md`

---

## Screens / zones

- `DES-MOB-GSTS` `#sc-supervise-asset-dash` · GSTS-00…07 · guestGate · data-testid=`giam-sat-tai-san`
- tabs: none · Pattern=Hub dash RO · FormMode=View only
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html#sc-supervise-asset-dash`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html#sc-supervise-asset-dash`
- peerStdUrl: — (native · **cấm** mfeStdUrl)
- Frame: iOS 390×844 · Android 412×915
- Grid/Report AC: **N/A** · Leave: **N/A** (RO hub)

---

## T-IOS-GIAM-SAT-TAI-SAN — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-GSTS` · GSTS-00…07 · `#sc-supervise-asset-dash` |
| Pattern | Hub dash RO · frame proto 390×844 |
| Feature path | `Presentation/Features/GiamSatTaiSan/*` |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| navBack | GSTS-01 | `LinmTopBar` leading | **Giám sát** · pop hub · dual chrome iOS text |
| pageTitle | GSTS-02 | `LinmTopBar` | NavTitle «Thông tin tài sản» |
| guestGate/Login | GSTS-00 | Empty+CTA | → `dang-nhap` · **no GET** |
| segList/Map | GSTS-03 | Segment | List selected · Map → `ban-do` |
| totalLabel/Count | GSTS-04 | Text | Live totalCount / sum items |
| typeRow* | GSTS-05 | ListRow/RichCard | type + count · LABEL-01 label/icon · tap → list?type= |
| empty* | GSTS-06 | EmptyChrome | items empty · **cấm** fake |
| err*/Retry | GSTS-07 | Error+Retry | fail/offline · Retry re-GET · **cấm** `UIAlert` |

### API / store

| Step | Spec |
|------|------|
| Appear (auth) | `GET gis/summary-by-type` Bearer · optional zoneOrgCode omit P1 |
| Bind | `totalCount` (or sum counts) · `items[]` → typeRow (type/count/assetCode) |
| LABEL-01 | client map assetType → label/icon · **cấm** invent label API |
| Guest | static Empty+CTA · **no GET** |
| Fail / offline | Error+Retry · **cấm** fake counts · **cấm** native alert |
| Headers | Bearer · `X-Company-Id` · `X-Timezone` · interceptor chung |

### Router / shell

AppRouter: entry `/giam-sat/tai-san` → show GiamSatTaiSan · back pop `giam-sat`. Shell **giữ**. Wire Giám sát hub tile nếu toast pending. **Cấm** WebView HTML · **cấm** invent tab.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. **Cấm** chạy build ở TL.

---

## T-AND-GIAM-SAT-TAI-SAN — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES-MOB-GSTS / GSTS-00…07 / `#sc-supervise-asset-dash` · frame 412×915 |
| Pattern | Hub dash RO · **không** `AlertDialog` system |
| Feature path | `presentation/feature/giamsattaisan/*` |

### UI / store / API

Cùng bảng field + API như T-IOS. Dual chrome: Android **icon** back. LABEL-01 client map · nav siblings · guest/empty/error+Retry · **cấm** invent/ERP/fake/AssetHub gộp.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — N/A)

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` + Mobile.Bff |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| Scope | Reuse live `GET gis/summary-by-type` via BFF proxy · **cấm** invent dash controller · **cấm** ERP.* |
| Build (baseline) | Mobile.Bff `dotnet build` PASS · **không** delta BE this pack |

**BE ALIGN:** SA chốt Step 4b **N/A**. Sau FE Dev **không** bắt buộc BE align delta.

---

## Client contract (SSOT SA — bind Dev)

| Header | When |
|--------|------|
| `Authorization: Bearer {token}` | GET summary |
| `X-Company-Id` | interceptor chung |
| `X-Timezone` | interceptor chung · `tz_na` hub |
| `Accept` | `application/json` |

| Envelope | Rule |
|----------|------|
| 200 | `totalCount` + `items[]` {type, count, assetCode?} · bind Live |
| EMPTY / Fail / offline | Empty / Error+Retry · **cấm** fake counts · **cấm** native alert |
| Guest | no GET |

Permissions reuse: Gis summary read · **cấm** invent permission · POST = OUT.

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Entry `/giam-sat/tai-san` | push `#sc-supervise-asset-dash` |
| Back | pop `giam-sat` |
| Appear (auth) | GET `gis/summary-by-type` |
| typeRow | → `tai-san-danh-sach?type=` (cite done) |
| segMap | → `ban-do` (cite done) |
| guest Login | → `dang-nhap` |
| Retry | re-GET |
| Offline | Error+Retry · **cấm** fake |

---

## Siblings (reuse · cấm start/overwrite)

| slug | reason |
|------|--------|
| `giam-sat` | parent hub entry · wire tile if needed · **cấm** rewrite hub body |
| `tai-san-danh-sach` | typeRow nav · STATUS **done** · cite only |
| `ban-do` | segMap nav · STATUS **done** · cite only |
| `dang-nhap` | guest CTA · cite |
| `tai-san` / `cuc-tai-san` | AssetHub peers · **≠** this · **cấm gộp** |

---

## Device AC (slim · PO)

AUTH / LOAD / TOTAL / ROWS / NAV-TYPE / NAV-MAP / EMPTY / ERR / OFFLINE / DUAL / PEER / LEAVE

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-GIAM-SAT-TAI-SAN` |
| then | `T-AND-GIAM-SAT-TAI-SAN` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.18.1 | 1 |

<!-- task role=team_lead feature=giam-sat-tai-san taskId=task_3a9c189a packKind=hub -->
