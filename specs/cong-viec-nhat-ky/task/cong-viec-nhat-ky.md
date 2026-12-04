# Team lead — Task — cong-viec-nhat-ky (mobile list · Nhật ký công việc · VN `/cong-viec/nhat-ky`)

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| title | [Mobile] Nhật ký công việc (`/cong-viec/nhat-ky`) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent) |
| packKind | **`list`** (PO + Design + SA confirm · ≠ overwrite peer mnt-log sheet) |
| stack | `native_dual` |
| Feature Kind | **list** · `DES-MOB-CVNK` · `#sc-cv-nhat-ky` · `WORK-G` · FormMode=view · **cấm** Kind A–G web / Grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — entry `cong-viec` act.log (status=done) → push VN **`/cong-viec/nhat-ky?id=`** · back → `cong-viec` · **cấm** `mfeStdUrl` / Modal / invent tab |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **path** (repos đã có · **không** `scaffold_new`) |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **path** (repos đã có · **không** `scaffold_new`) |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cong-viec-nhat-ky` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/cong-viec-nhat-ky-*` · compact `handoff/data_analy-compact.md` · `task_7e536c2e` |
| prior · po | **confirmed** · `po/requirement.md` · compact `handoff/po-compact.md` · AC-NAV..AC-AUTH · `task_4cfdb2c9` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-cv-nhat-ky` · `design_confirm=approve` · `task_39c55563` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · `be_repo_confirm=Linm.RMMS.WebService` · Step 4b **N/A** · compact `handoff/sa-compact.md` · `task_4b82f57d` |
| taskId | `task_90b1845b` |
| updatedAt | `2026-11-20T00:45:00.000Z` |
| contentHashPrior | `sha256:cong-viec-nhat-ky-sa-list-20261120a` |
| contentHash | `sha256:cong-viec-nhat-ky-tl-task-20261120a` |
| thisAction | **Readonly nhật ký** only · GET `maintenance/work-orders/{id}` · WO header + client-derive timeline (newest-first) · empty/retry · **cấm** invent `…/logs` / progress POST / comments / export / typed CRUD |

**Cấm:** invent history API / `…/logs` / `api/v1/cong-viec-nhat-ky` · ERP.* · export · POST progress/comments · gộp comments (`cong-viec-trao-doi` sibling) · overwrite peer `mnt-log` / `web-rmms-mnt-log` · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw product chrome · fake timeline rows · demo/mock ship · start sibling packs · `scaffold_new` · Step 4b / migration · TL e2e / `yarn build` / `yarn start:std` · Write native code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all Maintenance |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP **Maintenance** · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth | Bearer + `X-Company-Id` + `X-Timezone` interceptor chung |
| API P1 | `GET maintenance/work-orders/{id}` (primary) · opt `GET maintenance/work-orders/init-data` · timeline = **client derive** WorkOrderDto · **cấm** invent `…/logs` |
| kit | Design kit TopBar/ListRow/Timeline/Empty/Toast · map `ui/html-to-native-map.md` · `kit_missing_confirm` = implement trong T-*-CVNK · **không** `T-KIT-*` riêng |
| peer | `mnt-log` · `web-rmms-mnt-log` · parent `cong-viec` · CTX cite · **không** overwrite peer STATUS |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A / SKIP** — reuse live GetById · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |
| GAPs | HIST-01 CLOSED P1 (derive · history DEFER) · URLMAP-01 CLOSED (live=GetById) · PACK-01 CLOSED list · ENTRY-01 done-only · CMT-01 sibling chat |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: parent `cong-viec` act.log khi status=**done** → push VN **`/cong-viec/nhat-ky?id={workOrderId}`** · `#sc-cv-nhat-ky` / `DES-MOB-CVNK` / `WORK-G` · FormMode=view. Back/chrome ← → `cong-viec`. Missing `id` → `#banner-missing` + empty + back. Tab shell **giữ**. Deep link VN **`/cong-viec/nhat-ky`**. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab / Modal sheet overwrite peer mnt-log) |

IA lock:

```
(auth) Login → Tab shell
  cong-viec (list) → act.log (status=done) ──→ /cong-viec/nhat-ky?id=  DES-MOB-CVNK  ← this pack
      ← back cong-viec
      → GET maintenance/work-orders/{id}
      → #wo-header + #timeline (derive P1) | #empty / #banner-missing / #toast
      → write none · comments = cong-viec-trao-doi (OUT)
  Tab shell giữ
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm=path` · `android_repo_confirm=path` · `route_confirm=route_a` · `version_mismatch_action=recheck_new` · `2026-11-20T00:45:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `/cong-viec/nhat-ky` | **GAP** — native WORK-G chưa ship theo Design dual | **T-IOS-CVNK-01..04** = new_page · a11y `#sc-cv-nhat-ky` · kit map |
| Android `/cong-viec/nhat-ky` | **GAP** — dual same | **T-AND-CVNK-01..04** |
| `GET maintenance/work-orders/{id}` | BE + BFF **live** (SA) | **reuse** · bind header + derive · **cấm** invent logs path |
| init-data | opt | không block P1 DoD |
| Timeline history API | **DEFER** (HIST-01) | **T-BE-CVNK-HIST** = defer · P1 client derive |
| Empty / offline / missingId | live-only + toast/retry · **cấm** fake rows | SA gates |
| Comments | OUT → `cong-viec-trao-doi` | **cấm** gộp |
| New BE / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** / **T-BFF** = **n/a** |
| Kit | Design implement_kit | Dev map kit · **cấm** `T-KIT-*` task riêng |

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-CVNK | kit | — | **n/a** | — | Dev map kit trong T-*-CVNK · **không** giao kit task riêng |
| **T-IOS-CVNK-01** | ios | SA · route_a | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` | Shell/route VN `/cong-viec/nhat-ky` · `#sc-cv-nhat-ky`/`DES-MOB-CVNK`/`WORK-G` · LargeTitle «Nhật ký công việc» · back `cong-viec` · entry act.log done · cite peer mnt-log · **cấm** invent folder thừa |
| **T-IOS-CVNK-02** | ios | T-IOS-CVNK-01 | pending | **`/agent-dev-ios`** · `/ios-new-api-call` | `#wo-header` bind GetById (code/title/status/route/type) · opt init-data labels · `#ro-hint` · `#loading` · **cấm** invent PlaceName |
| **T-IOS-CVNK-03** | ios | T-IOS-CVNK-02 | pending | **`/agent-dev-ios`** | `#timeline` client-derive WorkOrderDto · newest-first · TimelineList kit · emptyTimeline khi derive rỗng · **cấm** invent `…/logs` / fake rows |
| **T-IOS-CVNK-04** | ios | T-IOS-CVNK-01 | pending | **`/agent-dev-ios`** | `#empty` / `#banner-missing` / fail+offline toast+retry · write **none** · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad Pro 13" M5) PASS · `implement/ios.md` |
| **T-AND-CVNK-01** | android | SA · route_a | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` | Same shell/route dual · `testTag("sc-cv-nhat-ky")` |
| **T-AND-CVNK-02** | android | T-AND-CVNK-01 | pending | **`/agent-dev-android`** · `/android-new-api-call` | Same `#wo-header` + GetById · Material chrome OK |
| **T-AND-CVNK-03** | android | T-AND-CVNK-02 | pending | **`/agent-dev-android`** | Same timeline derive dual |
| **T-AND-CVNK-04** | android | T-AND-CVNK-01 | pending | **`/agent-dev-android`** | Same empty/error · `./gradlew :app:assembleDebug` PASS · `implement/android.md` · **cấm** AlertDialog |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **N/A** · reuse GetById · **cấm** invent logs/history |
| **T-BE-MIG** | be | — | **n/a** | — | entity reuse `rmms_work_orders` · **không** migration |
| **T-BFF** | bff | — | **n/a** | — | catch-all Maintenance live · **không** `/create-bff-api-feature` |
| **T-BE-CVNK-HIST** | be | — | **defer** | — | GAP-MOB-CVNK-HIST-01 · history API DEFER · P1 = client derive only |
| **T-CVNK-QA-01** | qa | T-IOS-CVNK-* · T-AND-CVNK-* | pending | `/agent-qa-mobile` | AC-NAV · AC-HDR · AC-TL · AC-EMPTY · AC-ERR · AC-RO · AC-KIT · AC-AUTH · zones `#sc-cv-nhat-ky` · `yarn e2e-qa-mobile` · store `qa/store/cong-viec-nhat-ky` · **cấm** e2e ở TL |

**1 action = 1 feature `cong-viec-nhat-ky`.** Serial Dev: iOS → Android (cùng field/API). SA umbrella `T-IOS-CVNK` / `T-AND-CVNK` = các subtask trên. Sibling comments/list **cấm** auto start.

---

## T-IOS-CVNK-01 — shell / route / chrome

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-CVNK` · `#sc-cv-nhat-ky` · `WORK-G` · FormMode=view |
| Pattern | Push from parent list · **không** Modal route · **không** sheet overwrite peer mnt-log |
| `devSlash` | `/agent-dev-ios` |

### Scope

1. VN owner `/cong-viec/nhat-ky` · query `?id=` · screen `#sc-cv-nhat-ky`.
2. Chrome: LargeTitle/TopBar **Nhật ký công việc** · back → `cong-viec`.
3. Entry chỉ từ `cong-viec` act.log khi status=**done** (ENTRY-01).
4. Cite peer `mnt-log` / `web-rmms-mnt-log` — **không** overwrite.

### OUT

invent tab · `mfeStdUrl` · `UIAlert` · fork ERP · Modal sheet peer.

---

## T-IOS-CVNK-02 — WO header + GetById

### Scope

1. Appear → `GET maintenance/work-orders/{id}` (API-01 primary).
2. `#wo-header` bind: code · title · status · route · type (Design inventory).
3. `#ro-hint` caption «Nhật ký chỉ xem…» · `#loading` skeleton.
4. Opt init-data labels (API-02) — không block P1.

### OUT

POST · invent PlaceName/OrgName · invent `…/logs`.

---

## T-IOS-CVNK-03 — timeline derive

### Scope

1. Client-derive timeline từ WorkOrderDto (HIST-01 P1) · newest-first.
2. `#timeline` TimelineList kit · row title/time/actor per Design map.
3. Derive rỗng → `#empty` / emptyTimeline copy «Chưa có nhật ký».
4. **Cấm** call invent history / `…/logs` · **cấm** fake rows khi GET OK.

### OUT

T-BE-CVNK-HIST implement ở P1 · progress POST · comments CRUD.

---

## T-IOS-CVNK-04 — empty / error / build

### Scope

1. Missing `id` → `#banner-missing` + empty + back.
2. Fail/offline → toast + retry · screen **vẫn mở** · live-only.
3. Write controls **none** · deny Primary mutate.
4. Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · `implement/ios.md`.

### OUT

e2e ở Dev trừ khi role QA · watchOnly block list · Alert chrome.

---

## T-AND-CVNK-01..04 — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng iOS · `testTag("sc-cv-nhat-ky")` · frame Design Android |
| Pattern | Push · TopBar · Timeline · Empty · Material chrome OK |
| `devSlash` | `/agent-dev-android` |

Cùng field/API/DoD dual với T-IOS-CVNK-01..04.  
DoD build: `./gradlew :app:assembleDebug` PASS · `implement/android.md`.  
**Cấm** AlertDialog.

---

## T-BE-* / T-BFF — n/a · HIST defer

| id | Why |
|----|-----|
| T-BE-API | SA: Step 4b **N/A** · GetById live · **cấm** invent logs |
| T-BE-MIG | entity reuse · migration **none** · TZ/XCO/SHARE n/a |
| T-BFF | catch-all live · **không** new BFF feature |
| T-BE-CVNK-HIST | **defer** · GAP-MOB-CVNK-HIST-01 · P1 client derive |

---

## QA handoff (queued · không chạy ở TL)

- Role: `/agent-qa-mobile` · **T-CVNK-QA-01**
- AC: AC-NAV · AC-HDR · AC-TL · AC-EMPTY · AC-ERR · AC-RO · AC-KIT · AC-AUTH
- Zones: `#sc-cv-nhat-ky` · `#wo-header` · `#timeline` · `#empty` · `#banner-missing` · `#ro-hint`
- Store: `qa/store/cong-viec-nhat-ky` · proto cite Design dual
- **Cấm** TL chạy `yarn e2e-qa-mobile` / `yarn build` / `yarn start:std`

---

## Handoff next

1. STATUS: team_lead → **confirmed** · lock → Dev.
2. Compact: `handoff/team_lead-compact.md`.
3. Next role: `/agent-dev-ios` (puis `/agent-dev-android`) · **GAP-PKT-ROLE-01** — không start trong task này.
4. e2eQa ON → queue QA sau Dev — **không** chạy ở TL.
