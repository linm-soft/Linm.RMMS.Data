# Real-data bind — cham-cong

| | |
|---|---|
| feature | `cham-cong` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · GET+POST `patrol/attendance-logs` |
| taskId | `task_aeaa739b` |
| packKind | `hub` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T17:05:00.000Z` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | peer CTX `attendance.md` · `web-rmms-attendance.md` · BY-URL `/cham-cong` · `AttendanceLogsController` | hero «—» · list `[]` · **cấm** demoDays | toast · screen mở |
| `device` | GPS fix on Chấm vào | — | `GpsDenyModal` · no POST |
| `derived` | group logs by local day → 7-day rows · badge Đủ công/Nghỉ/Lệch zone | empty section OK | — |
| `seedCite` | table `rmms_attendance_logs` · Patrol domain | empty OK first use | Dev/QA seed nếu AC cần |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | Chấm công | LargeTitle | — | local | — | yes | yes |
| heroEyebrow | Chấm công theo định vị | Text | — | local | — | yes | yes |
| heroTitle | Chưa / Đã chấm vào | Text | — | GET today / POST | — | yes | yes |
| heroMeta | Vị trí · Ca · ngày | Text | — | GPS + auth | lat/lng | yes | yes |
| checkIn | Chấm vào | Button primary | attendanceLog | POST create | body | yes | yes |
| report | Báo cáo | Button ghost | — | nav sibling | — | yes | yes |
| days[].title | (weekday date) | Text | — | GET CheckInAt | — | yes | yes |
| days[].sub | (time range) | Text | — | GET CheckInAt min/max | — | yes | yes |
| days[].badge | Đủ công / Nghỉ / … | Badge | — | GET Status/InZone | — | yes | yes |
| emptyList | (empty) | EmptyState | — | GET `[]` | — | yes | yes |

§B path **khớp** `cham-cong-bff-endpoints.md` — **không** invent attendance report/zones · **không** bind ERP.*.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| attendanceLog | `GET patrol/attendance-logs` | `rmms_attendance_logs` · Patrol | Invent mobile attendance CRUD path |
| attendanceLog write | `POST patrol/attendance-logs` | `CreateAttendanceLogRequest` | App → RMMS host trực tiếp |
| roadRoute (peer) | cite Field ca / profile · optional `integration/road-routes/search` | Integration | Seed hardcode QL.* trên hub CTA |

## §D — Map / vẽ (`packKind=hub`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — hub không map |
| Tools | GPS on check-in only |
| Layer | — |
| Load | GET attendance-logs |
| Save | POST attendance-logs |
| Pick | — |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| isLoading | local | appear GET · POST | GET/POST | spinner |
| heroCheckedIn | any log today / POST ok | user | GET/POST | hero title |
| saving | local | Chấm vào | POST | disable CTA Pattern B |
| dayRows | GET list aggregate | appear / after POST | GET | 7-day section |
| gpsDenied | device | user deny | — | modal · no POST |

`progress: none` entity workflow — mỗi lần chấm = 1 AttendanceLog.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD live GET+POST · Pattern B · empty live-only · siblings report/day/log |
| Design | DES-MOB-ATT hub · hero + 7-day · GpsDenyModal · **cấm** export |
| SA | giữ Patrol attendance-logs · **cấm invent** · DOMAIN Patrol only |
| TL/Dev | dual iOS+Android · Mobile.Bff catch-all · Step 4b N/A |
| QA | GPS deny · empty · POST success/fail · nav siblings |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:05:00.000Z |
| contentHash | sha256:cham-cong-mobile-real-20261119 |
