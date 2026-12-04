# Real-data bind — cham-cong-day

| | |
|---|---|
| feature | `cham-cong-day` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol GetList attendance-logs + client day filter |
| taskId | `task_98e5a1d4` |
| packKind | `list` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T02:05:00.000Z` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | peer CTX `attendance-day.md` · BY-URL `/cham-cong/day/:key` · `AttendanceLogsController.GetList` · `AttendanceLogDto` | 0 logs → EmptyChrome Nghỉ · **cấm** demoDays | toast · empty · **cấm** fake 200 |
| `nav` | parent row pass `dayKey` + `dayTitle` | thiếu dayKey → back hub · toast | — |
| `derived` | hub day bucket 1 ngày | badge/range/count | — |
| `seedCite` | table `rmms_attendance_logs` · Patrol | empty OK | Dev/QA seed nếu AC cần |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| dayHero | (T7 09/08) | Text display | — | nav | `dayTitle` | gap | yes |
| dayBadge | Đủ công / Nghỉ | Badge | — | derived | log count / InZone | yes | yes |
| rowRange | Khoảng giờ | ListRow | — | derived | min/max `CheckInAt` | yes | yes |
| rowRoute | Tuyến · ca | ListRow | — | GET first log | `Route` | yes | yes |
| rowCount | Số lần chấm | ListRow | — | derived | count filtered | yes | yes |
| logTime | HH:mm | ListRow | — | GET per log | `CheckInAt` | yes | yes |
| logSub | Route · Status · InZone | ListRow | — | GET per log | `Route` · `Status` · `InZone` | yes | yes |
| logBadge | Trong vùng | Badge | — | GET | `InZone` | yes | yes |
| emptyDay | Không có lần chấm… | EmptyChrome | — | derived | count=0 | — | yes |
| toastErr | (lỗi) | Toast | — | after GET fail | — | — | yes |

§B path **khớp** `cham-cong-day-bff-endpoints.md` — **không** invent `attendance-day` / `cham-cong-day` path · **không** bind ERP.*.

### Display rules

| Line | Rule |
|------|------|
| dayHero | nav `dayTitle` hoặc format `E dd/MM` từ `dayKey` |
| badge | 0 → Nghỉ · 1 → Đã chấm · ≥2 → Đủ công · any outZone → Lệch zone optional |
| range | 0 → «—» · 1 → `HH:mm` · ≥2 → `{min} – {max}` local |
| route | first log `Route` · missing → «—» · **cấm** invent QL.1 / Ca sáng |
| count | `{n} lần chấm` · 0 → hide section / show empty |
| log row | sort `CheckInAt` asc · sub = `{Route} · {Status} · {InZone VN}` |
| inZone | `true` → Trong vùng · `false` → Ngoài vùng |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| attendanceLog | `GET patrol/attendance-logs` | `rmms_attendance_logs` · Patrol | Invent mobile attendance-day path |
| status display | — (client map) | control-hint · hub same | Invent status catalog API |
| — | — | — | In-app `demoDays` khi BFF OK |

## §D — Map / vẽ (`packKind=list`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — day detail không map |
| Tools | — |
| Layer | — |
| Load | GET attendance-logs + client dayKey |
| Save | **none** — RO |
| Pick | — |

`map: none` trên `#sc-attendance-day`. **Không** CTA bản đồ P1.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Day load | AttendanceLog[] filtered | appear / nav dayKey | GET list + filter | bind summary + rows |
| Empty day | count=0 | derived | GET ok empty | EmptyChrome Nghỉ |
| GET fail | — | network | GET error | toast · empty · **cấm** demo SSOT |
| Tap log row | Id | user | nav sibling | push `cham-cong-log` |
| Create/update/delete | — | — | POST/PUT/DELETE | **OUT** — owner `cham-cong` |

`progress: none` entity workflow — RO day aggregate.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «row hub → push · GET filter dayKey · summary + logs · live-only · tap → cham-cong-log» · GAP pack list vs peer sheet |
| Design | dual `#sc-attendance-day` · DES-MOB-ATT-DAY · control-map khớp §B · **cấm** export |
| SA | giữ GetList proxy · **cấm** ERP.* · Step 4b N/A · date filter BE = P2 optional |
| Dev iOS + Android | cùng §B · pass dayKey · prefix mobile-bff · **cấm** mfeStdUrl |
| QA | empty Nghỉ · GET fail · nav back · tap log |

## § Delta Current vs New (real-data)

| ID | Current | New |
|----|---------|-----|
| GAP-MOB-CCD-NAV-01 | VN slug queued | Nav dayKey + GET filter · `/cham-cong/day/:key` |
| GAP-MOB-CCD-EMPTY-01 | peer demo SSOT fallback | Live-only empty/fail |
| GAP-MOB-CCD-LOG-01 | peer toast P1 | push `cham-cong-log` (BY-URL) |

## § Cấm

- Watermark / «bản Gói N» / process text  
- Fake success khi GET fail  
- Invent mobile-only path `attendance-day` / `cham-cong-day`  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Ship từ hardcode khi BFF live → **GAP-MOB-REAL-02**  
- Enqueue POST/PUT/DELETE · GetById primary trên day → **GAP-MOB-ACT-07**  
- Gộp hub hero · report · supervise-detail  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T02:05:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:cham-cong-day-real-20261120 |
| taskId | `task_98e5a1d4` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
