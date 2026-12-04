# Solution discovery — cham-cong-day

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_387e8060` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · **no** feature controller |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `AttendanceLogsController` |
| Auth | shell Bearer · forward `Authorization` (+ `X-Company-Id` nếu shell) |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/attendance-logs` GET list (reuse parent) |
| DB | **none** this turn — reuse `rmms_attendance_logs` · **cấm** new table / invent attendance-day path |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/attendance-day` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · Excel · POST/PUT/DELETE trên slug này · GetById primary.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Day detail VN · BY-URL `/cham-cong/day/:key` · `#sc-attendance-day` / DES-MOB-ATT-DAY · data-feature=`cham-cong-day` |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT (+ `X-Company-Id` nếu shell) → Patrol attendance-logs |
| persist | **RO** — GET list + client `dayKey` filter · **không** write · **không** invent day aggregate API |
| SSOT anti-duplicate | **reuse** live Patrol list · parent hub `cham-cong` · siblings log/report **không** gộp |
| Step 4b / migration | **SKIP** — endpoints **DONE** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| DES-MOB-ATT-DAY · `#sc-attendance-day` | navBack · title · dayHero · dayBadge · rowRange · rowRoute · rowCount · sectionLogs · logRows · emptyDay | GET list + nav dayKey/dayTitle · client aggregate | AttendanceLog (existing) | N/A · demo=N/A · **cấm** demoDays · **cấm** re-scan |
| Empty Nghỉ | EmptyChrome · badge Nghỉ | GET OK · filtered `[]` | — | live-only |
| Fail | empty + toast | GET fail / offline | — | **cấm** fake 200 |
| Offline | toast · empty chrome | network | — | **cấm** invent offline queue |

formPattern: **summary + log list · filter=none · export=none · RO** · changeScope: **new_page** · packKind: **list** · thisAction: day detail only (GET + client dayKey)

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| BackButton «Chấm công» | pop hub `cham-cong` · **không** API |
| TopBar «Chi tiết ngày công» | shell title · **không** API field |
| Text dayHero ≥24/28 | nav `dayTitle` · **không** API |
| Badge dayBadge | derived from filtered logs (Đủ công/Nghỉ/…) · **không** invent status API |
| ListRow rowRange | min/max `CheckInAt` local trong dayKey |
| ListRow rowRoute | first/majority `Route` · missing «—» |
| ListRow rowCount | count filtered logs |
| SectionLabel sectionLogs | hide when empty |
| ListRow logRows | time · Route/Status/InZone sub · badge · tap → push `cham-cong-log` |
| EmptyChrome emptyDay | GET OK empty · badge Nghỉ · **cấm** demoDays |
| Toast | GET fail / offline · dual kit · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | GET unwrap → client filter `dayKey` → summary + logRows · **no** POST/PUT/DELETE |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/cham-cong-day-bff-endpoints.md` · bffContentHash `sha256:patrol-attendance-logs-list-day-filter`

### API-01: GET patrol/attendance-logs

| | |
|--|--|
| Purpose | Hydrate day summary + log list for nav `dayKey` (client filter) |
| Permission | `[Authorize]` · JWT |
| Tenant | self / company forward `Authorization` · `X-Company-Id` nếu shell |
| Request | query optional: `search` · `status` · `route` · `onlyOutZone` · `page` · `pageSize` (50 default) · **không** `fromDate`/`toDate`/`dayKey` query P1 |
| Client filter | nav `dayKey` = epoch start-of-day local · `CheckInAt` → startOfDay == dayKey |
| Response | `AttendanceLogDto[]`: bind P1 `Id` · `CheckInAt` · `Route` · `Status` · `InZone` · (Lat/Lng **không** bind list row) |
| Errors | offline/5xx → empty chrome + toast · **cấm** demoDays · **cấm** fake 200 |
| Form surfaces | dayBadge · rowRange · rowRoute · rowCount · logRows · emptyDay |
| Field map | dayHero ← nav dayTitle · range ← min/max CheckInAt · route ← Route · count ← n · logRow ← CheckInAt/Route/Status/InZone · Id → nav sibling |
| **gates.tz** | display CheckInAt local · dayKey = local start-of-day |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/attendance-day.md` (peer · `cham-cong-day.md` MISSING) |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `AttendanceLogsController.GetList` |

### API-02: GET patrol/attendance-logs/{id} (sibling only)

| | |
|--|--|
| Purpose | Log detail RO — **không** primary trên day |
| Permission | `[Authorize]` |
| Request | path `id` |
| Response | `AttendanceLogDto` |
| Form surfaces | sibling `cham-cong-log` only · day = push nav with Id · **cấm** start sibling this turn |
| Migration | **none** |
| BFF | catch-all → GetById |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| invent | `attendance-day` · `cham-cong-day` · date-filter BE | **cấm** |
| POST/PUT/DELETE | `patrol/attendance-logs*` | **OUT** — owner hub / CRUD |
| GET | `/attendance/report` · `/attendance/summary` | **MISSING** P2 — owner `cham-cong-report` |
| — | filter bar / export / Excel / typed CRUD | **OUT** |
| — | ERP.* · Domains/Master · web-bff | **cấm** |
| GetById | primary wire on day | sibling only |

## 4. BFF vs API · tenant

- Decision: **reuse Mobile.Bff catch-all** · **không** mobile-only invent · **không** new RMMS controller
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: RMMS `:5101` · controller internals
- x-company-id: forward nếu shell đã có
- Optional: reuse parent hub cached logs when present · still allow refresh GET

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| AttendanceLog (existing) | cite DTO · seed `rmms_attendance_logs` | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **display-local** | GET CheckInAt · dayKey local | — | no write body |
| XCO | **forward-only** | GET logs | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | GET fail → empty + toast · **không** invent offline cache as SSOT · optional parent cache OK if already loaded |
| GPS | **N/A** this screen · Lat/Lng **không** bind P1 list · **cấm** fake GPS |
| Camera / upload | **N/A** |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · **không** require X-Device-Id riêng |
| Confirm / Toast | dual kit Toast · busy=loading · **cấm** raw Alert |
| Store (GAP-SA-STORE-01) | Patrol existing · **cấm** localhost/LAN in solution |
| GAP-MOB-BFF-01 | none — BY-URL `/cham-cong/day/:key` → attendance-logs live + client dayKey |
| GAP-MOB-ACT-02 | day detail only · siblings log/report **không** gộp · **cấm** invent day API |
| NAV / AC | AC-NAV-01/02/03 · AC-DATA-01..04 · AC-LOG-01 · AC-PACK-01 · AC-OUT-01 · dual parity |
| Kit | LinmTopBar · Text · LinmBadge · LinmListRow · LinmSectionLabel · LinmEmptyChrome · LinmToast |
| Gaps close | NAV-01 · SCR-01 · API-01 · EMPTY-01 · PACK-01 · LOG-01 (design PASS → SA keeps) |

## 6. Validation / AC map (ids)

| AC | Rule |
|----|------|
| AC-NAV-01/02/03 | entry hub 7d row · back pop hub · title fixed |
| AC-DATA-01..04 | GET live · client dayKey · summary derived · missing Route/Status «—» |
| AC-LOG-01 | tap log → push `cham-cong-log` (Id) · **cấm** start sibling implement here |
| AC-PACK-01 | packKind **list** · full screen · **không** sheet |
| AC-OUT-01 | **cấm** invent path · ERP.* · Excel · GetById primary · mfeStdUrl · demoDays |
| empty | GET OK `[]` → EmptyChrome Nghỉ |
| fail/offline | empty + toast · **cấm** fake |
| dual | iOS + Android parity · kit reuse |
| token | Bearer required |
| no raw alert | Toast only |

## 7. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | DES-MOB-ATT-DAY screen + ApiClient GET + dayKey filter + summary/log bind + nav | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (catch-all live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 8. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-DAY-IOS-01 | iOS `#sc-attendance-day` shell TopBar + dayHero + kit | — | NAV · kit |
| T-DAY-IOS-02 | iOS GET list → client dayKey → summary + logRows + empty | T-DAY-IOS-01 | DATA · EMPTY |
| T-DAY-IOS-03 | iOS tap log → push cham-cong-log + fail toast | T-DAY-IOS-02 | LOG · OFF |
| T-DAY-AND-01 | Android `#sc-attendance-day` shell TopBar + dayHero + kit | — | NAV · kit |
| T-DAY-AND-02 | Android GET list → client dayKey → summary + logRows + empty | T-DAY-AND-01 | DATA · EMPTY |
| T-DAY-AND-03 | Android tap log → push cham-cong-log + fail toast | T-DAY-AND-02 | LOG · OFF |
| T-DAY-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | AC-NAV/DATA/LOG/PACK |
| T-BE | n/a | — | Step 4b SKIP |

## 9. Risks / OUT

- UNCLEAR: **none**
- Siblings `cham-cong-log` · `cham-cong-report` = pending · **cấm** start
- PACK list chốt (peer EN was sheet — **không** dùng)
- CTX `cham-cong-day.md` MISSING → peer `attendance-day.md` (non-blocking)
- **Cấm** invent path · **cấm** ERP.* · **cấm** Write MFE/native ở role SA · **cấm** e2e / yarn build / start:std ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| confirmedAt | 2026-11-20T02:30:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `cham-cong-day` · list |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | RO summary+logs → API-01 GET · API-02 sibling GetById nav only |
| Screens / Pattern / devSlash | DES-MOB-ATT-DAY · `#sc-attendance-day` · summary+list · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html#sc-attendance-day |
| TZ/XCO/SHARE | display-local · forward-only · n/a |
| entity / migration | none new · Step 4b SKIP |
| BFF vs API | Mobile.Bff catch-all · Patrol attendance-logs live · client dayKey |
| Open questions | none |
| Next | `/agent-tl-mobile` · T-DAY-IOS-* · T-DAY-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T02:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:cham-cong-day-sa-sol-20261120 |
| analyHash | sha256:cham-cong-day-bff-20261120 |
| bffContentHash | sha256:patrol-attendance-logs-list-day-filter |
| priorDesignHash | sha256:cham-cong-day-design-20261120 |
| status | confirmed |
| taskId | task_387e8060 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
