# Solution discovery — cham-cong

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_1fad6f07` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · **no** feature controller |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `AttendanceLogsController` |
| Auth | shell Bearer · `userName` từ profile / displayName (cite `auth/profile`) |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/attendance-logs` GET/POST/(GET by id sibling) |
| DB | **none** this turn — reuse `rmms_attendance_logs` · **cấm** new table / invent attendance domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/attendance/*` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · Excel · Face-NFC · supervise/zone.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Hub Chấm công · BY-URL `/cham-cong` · ATT-01 / `#sc-attendance` / DES-MOB-ATT · data-feature=`web-rmms-attendance` |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT (+ `X-Company-Id` nếu shell) → Patrol attendance-logs |
| persist | POST create AttendanceLog · GPS lat/lng required on submit · **không** invent offline POST queue |
| SSOT anti-duplicate | **reuse** live Patrol · peer MFE `web-rmms-attendance` cite only · siblings report/day/log **không** gộp |
| Step 4b / migration | **SKIP** — endpoints **DONE** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| ATT-01 · DES-MOB-ATT · `#sc-attendance` | largeTitle · segPatrol/segAtt · hero · checkIn · report · section7d · dayRows · gpsDeny | GET list + device GPS + POST create | AttendanceLog (existing) | N/A · demo=N/A · **cấm** demoDays · **cấm** re-scan |
| Hero empty | hero «—» · dayRows `[]` | GET `[]` | — | live-only |
| Check-in write | Pattern B CTA · GpsDenyModal | GPS + POST | AttendanceLog | deny → no POST |
| Offline | toast / block save | network | — | **cấm** fake success |

formPattern: **hero check-in GPS + 7-day list aggregate · Pattern B CTA** · changeScope: **new_page** · packKind: **hub** · thisAction: Hub only (GET+POST)

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle «Chấm công» | shell title · **không** API field |
| Segment Tuần đường / Chấm công | idx 0 pop · idx 1 owner · **không** API |
| HeroCard status + GPS meta | GET today → Chưa/Đã chấm · meta = GPS + ca/route cite |
| Button primary «Chấm vào» | Pattern B · disabled=saving only · on click: GPS → POST |
| Button ghost «Báo cáo» | nav sibling `cham-cong-report` · **không** invent report API |
| SectionLabel «7 ngày gần đây» | client copy |
| ListRow day · time · badge | GET list · client group by local day · tap → `cham-cong-day` |
| GpsDenyModal | DES-MOB-GPS-DENY · deny on submit · **no POST** · **cấm** fake GPS |
| Toast dual | API/network fail · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | POST `CreateAttendanceLogRequest` → `AttendanceLogDto` · list GET unwrap → hero + 7d aggregate |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/cham-cong-bff-endpoints.md` · bffContentHash `sha256:cham-cong-mobile-bff-20261119`

### API-01: GET patrol/attendance-logs

| | |
|--|--|
| Purpose | Hydrate hero (today) + 7-day rows (client aggregate) |
| Permission | `[Authorize]` · JWT |
| Tenant | self / company forward `Authorization` · `X-Company-Id` nếu shell |
| Request | query optional: `search` · `status` · `route` · `onlyOutZone` · `page` · `pageSize` (50 default) · hub P1: pageSize enough for 7d |
| Response | `AttendanceLogDto[]`: `Id` · `Code` · `UserName` · `Route` · `CheckInAt` · `KmPoint` · `Lat` · `Lng` · `InZone` · `Status` · `Note` |
| Errors | offline/5xx → toast · screen vẫn mở · empty=`[]` live · **cấm** demoDays |
| Form surfaces | ATT-01 hero · dayRows · after POST refresh |
| Field map | heroTitle ← any today · days[] ← group CheckInAt · badge ← Status/InZone |
| **gates.tz** | display CheckInAt local · POST body UTC |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/attendance.md` (peer · `cham-cong.md` MISSING) |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `AttendanceLogsController.GetList` |

### API-02: POST patrol/attendance-logs

| | |
|--|--|
| Purpose | Chấm vào — create AttendanceLog with GPS |
| Permission | `[Authorize]` · JWT |
| Tenant | self · forward JWT (+ company) |
| Request | `CreateAttendanceLogRequest`: `userName` (auth displayName) · `route` (Field ca / profile · **cấm** hardcode seed) · `checkInAt` (UTC now) · `kmPoint?` · `lat`/`lng` (GPS) · `inZone` (P1 default `true`) · `status` (P1 «Đúng tuyến» / derived) · `note?` |
| Response | `AttendanceLogDto` · IdCode peer `CC-yyyyMMdd-nnn` |
| Errors | Pattern B: validate on click · GPS deny → GpsDenyModal · no auth/route/network → toast · **cấm** fake success · **cấm** offline invent queue |
| Form surfaces | checkIn primary · saving disables CTA only |
| Nav after success | stay hub · refresh GET · hero «Đã chấm» |
| Migration | **none** |
| BFF | catch-all → `CreateAsync` |

### API-03: GET patrol/attendance-logs/{id} (sibling only)

| | |
|--|--|
| Purpose | Log detail RO — **không** hub CTA |
| Permission | `[Authorize]` |
| Request | path `id` |
| Response | `AttendanceLogDto` |
| Form surfaces | sibling `cham-cong-log` only · **cấm** start sibling this turn |
| Migration | **none** |
| BFF | catch-all → GetById |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| invent | `/attendance/report` · `/summary` · `/zones` · `/validate-checkin` | **cấm** |
| — | filter / export / typed CRUD / Excel | **OUT** |
| — | Face-NFC · supervise · zone UI | **OUT** P1 |
| — | ERP.* · Domains/Master | **cấm** |
| GET by id | hub wire | sibling only |

## 4. BFF vs API · tenant

- Decision: **reuse Mobile.Bff catch-all** · **không** mobile-only invent · **không** new RMMS controller
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: RMMS `:5101` · controller internals
- x-company-id: forward nếu shell đã có

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| AttendanceLog (existing) | cite DTO · seed `rmms_attendance_logs` | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **display-local / write-UTC** | GET CheckInAt · POST checkInAt | — | hero/list local · body UTC |
| XCO | **forward-only** | GET/POST logs | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | GET fail → toast · list empty OK · POST → **block** + toast · **không** invent offline POST queue |
| GPS | **required on submit** · Pattern B · deny → GpsDenyModal · **cấm** fake · **cấm** khóa CTA trước click |
| Camera / upload | **N/A** |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · **không** require X-Device-Id riêng |
| Confirm / Toast | dual kit Toast · GpsDenyModal · busy=saving · **cấm** raw Alert |
| Store (GAP-SA-STORE-01) | Patrol existing · **cấm** localhost/LAN in solution |
| GAP-MOB-BFF-01 | none — BY-URL `/cham-cong` → attendance-logs live |
| GAP-MOB-ACT-02 | hub check-in + 7d only · siblings report/day/log **không** gộp |
| NAV / AC | AC-CC-01..15 · appear live · empty live-only · Pattern B · GpsDeny · push report/day · seg0 pop · dual parity |
| Kit | LinmLargeTitle · LinmSegment · LinmHeroCard/Action · LinmSectionLabel · LinmListRow · GpsDenyModal · Toast dual |
| Gaps close | NAV-01 · SCR-01 · API-01 · EMPTY-01 · CTA-01 (design PASS → SA keeps) |

## 6. Validation / AC map (ids)

| AC | Rule |
|----|------|
| AC-CC appear | GET live → hero + 7d · empty `[]` / «—» |
| Pattern B | CTA always enabled except `saving` · validate on click |
| GPS deny | GpsDenyModal · **no POST** |
| POST ok | refresh GET · hero Đã chấm |
| POST/offline fail | toast · **cấm** fake success |
| report / day | push siblings · **cấm** invent API |
| seg0 | pop · seg1 owner |
| dual | iOS + Android parity · kit reuse |
| token | Bearer required · guest → Pattern B banner/toast on click |
| no raw alert | Toast / modal only |

## 7. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | ATT-01 hub + ApiClient GET/POST + GPS + GpsDenyModal + 7d aggregate | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (catch-all live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 8. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-CC-IOS-01 | iOS ATT-01 shell + segment + LargeTitle + kit | — | appear · kit |
| T-CC-IOS-02 | iOS GET list → hero + 7d aggregate + empty | T-CC-IOS-01 | AC-CC appear · EMPTY |
| T-CC-IOS-03 | iOS Pattern B POST + GPS + GpsDenyModal + toast | T-CC-IOS-02 | CTA · GPS · OFF |
| T-CC-IOS-04 | iOS nav report/day + seg0 pop | T-CC-IOS-01 | NAV |
| T-CC-AND-01 | Android ATT-01 shell + segment + kit | — | appear · kit |
| T-CC-AND-02 | Android GET list → hero + 7d + empty | T-CC-AND-01 | AC-CC appear · EMPTY |
| T-CC-AND-03 | Android Pattern B POST + GPS + GpsDenyModal + toast | T-CC-AND-02 | CTA · GPS · OFF |
| T-CC-AND-04 | Android nav report/day + seg0 pop | T-CC-AND-01 | NAV |
| T-CC-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | AC-CC-01..15 |
| T-BE | n/a | — | Step 4b SKIP |

## 9. Risks / OUT

- UNCLEAR: **none**
- Siblings `cham-cong-report` · `cham-cong-day` · `cham-cong-log` = pending_confirm · **cấm** start
- Report/day = **client aggregate** from GET list · **cấm** invent report API
- CTX `cham-cong.md` MISSING → peer `attendance.md` (non-blocking)
- **Cấm** invent path · **cấm** ERP.* · **cấm** Write MFE/native ở role SA · **cấm** e2e / yarn build / start:std ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| confirmedAt | 2026-11-20T00:20:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `cham-cong` · hub |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | hub Pattern B → API-01 GET · API-02 POST · API-03 sibling only |
| Screens / Pattern / devSlash | ATT-01 · DES-MOB-ATT · `#sc-attendance` · hero+7d · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html |
| TZ/XCO/SHARE | display-local/write-UTC · forward-only · n/a |
| entity / migration | none new · Step 4b SKIP |
| BFF vs API | Mobile.Bff catch-all · Patrol attendance-logs live |
| Open questions | none |
| Next | `/agent-tl-mobile` · T-CC-IOS-* · T-CC-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:cham-cong-sa-sol-20261120 |
| analyHash | sha256:cham-cong-mobile-hub-20261119 |
| bffContentHash | sha256:cham-cong-mobile-bff-20261119 |
| priorDesignHash | sha256:cham-cong-mobile-design-20261120 |
| status | confirmed |
| taskId | task_1fad6f07 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
