# Real-data bind — tuan-duong (mobile hub)

| | |
|---|---|
| feature | `tuan-duong` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Patrol proxy · same paths web |
| packKind | `hub` |
| taskId | `task_c10bacd4` |
| webPage | `PatrolHubPage.tsx` · zones `sc-patrol-home` / `patrol-*` |
| peer | `patrol-home` cite — **cấm** overwrite |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `tuan-duong-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · GET `patrol/sessions` · `patrol/check-ins` · `patrol/sessions/start-options` · POST `patrol/sessions` | hero empty · today empty · start list ẩn | Toast loadFail / checkInFail / startFail · **không** chặn tab |
| `session` | Bearer · roleCaps · menuMode · ordinaryPatrol | redirect tuan-kiem / home · ẩn staff | Giữ hub |
| `local` | offlineQueue pendingCount · OS net signal | badge ẩn | — |
| `derived` | active = Status Đang tuần · KPI remaining · todayGroups | `—` | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| hero.route | Tuyến | Text RO | — | GET `patrol/sessions` | — | yes | yes |
| hero.user | Người tuần | Text RO | — | GET sessions | — | yes | yes |
| hero.checkInCount | Điểm tuần | Number RO | — | GET sessions | — | yes | yes |
| hero.coverage | Độ phủ % | Number RO | — | GET sessions | — | yes | yes |
| hero.signal | Tín hiệu | SignalQuality | — | OS net | — | yes | yes |
| kpi.* | KPI strip | KPI RO | — | derived sessions | — | yes | yes |
| todayGroups | Hôm nay | List + expand | — | GET sessions + `patrol/check-ins` | — | yes | yes |
| startOptions | Tuyến bắt đầu | ListRow CTA | — | GET `sessions/start-options` | POST `patrol/sessions` | yes | yes |
| staffItems | Ca nhân sự | List + search | — | GET sessions audience=staff | — | yes | yes |
| offlineBadge | Queue | Badge | — | local store | — | yes | yes |
| btnOpenSession | Mở ca | Button | — | — | opens `tuan-duong-mo-ca` | yes | yes |
| btnPinHere | Ghim | Button | — | GPS | opens diem-tuan + handoff | yes | yes |
| btnCheckIn | Ghi điểm | Button | — | — | opens session diem-tuan | yes | yes |
| btnContinueMap | Bản đồ | Button | — | — | opens `ban-do-tuan` | yes | yes |
| quick.* | Thao tác nhanh | ListRow | — | — | sibling routes | yes | yes |
| segAttendance | Chấm công | Segment | — | — | opens `cham-cong` | yes | yes |

§B path **khớp** `tuan-duong-bff-endpoints.md`.

### POST begin-shift body (mandatory)

| Field | Rule |
|-------|------|
| UserName | loadDefaultPatrolActor · trống → toast noActor |
| Route / RouteCode | start-option.routeCode · **cấm** invent QL.1 |
| PatrolType | `Tuần đường` / PATROL_TYPE_ROAD |
| Status | Đang tuần (active const) |
| PlannedDate | today ICT |
| StartedAt | now ISO |
| CheckInCount / CoveragePercent | 0 |
| OfflineQueued | false |
| Note | option note + optional GPS encode |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| start-options | GET `patrol/sessions/start-options` | BE profile/plan | Invent dropdown tuyến ngoài API |
| status filter staff | formOptions / LOOKUP | web staffStatus | Invent status enum |

## §D — Map / vẽ

`map: none` trên hub — bản đồ ca = sibling `ban-do-tuan`. Pin chỉ handoff lat/lng.

## §E — Progress / vòng đời

| State | UI | API |
|-------|----|-----|
| no active | hero empty + mở ca | GET list empty active |
| Đang tuần | hero + KPI + check-in CTA | GET filter active |
| Hoàn thành | today row badge | GET list · **không** PUT trên hub |
| begin-shift | toast success → detail | POST sessions |
| conflict 409 | toast reuse · reload | POST |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «hub = data thật sessions/check-ins» · sibling AC riêng · **cấm** mock hero |
| Design | zones `sc-patrol-home` / `patrol-*` · dual · signal 4 mức |
| SA | giữ Patrol proxy · **cấm** ERP.* · **cấm** invent TuanDuongController · Step 4b N/A |
| Dev iOS + Android | cùng §B · prefix mobile-bff · peer `patrol-home` cite parity · **cấm** sample Km/user |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `sc-patrol-home` · `patrol-hero*` · `patrol-kpi` · `patrol-today*` · `patrol-quick` · `patrol-staff*` |
| loadFail | Không tải được danh sách phiên tuần đường. |
| checkInFail | Không tải được điểm tuần hôm nay. |
| Signal ship | Tốt / Trung bình / Yếu / Mất mạng |
| dash | `—` |

## § Cấm

- In-app mock sessions làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only `tuan-duong/*` path  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Enqueue FilterBar/export/typed CRUD trên hub → **GAP-MOB-ACT-07**  
- Overwrite peer `patrol-home` artifacts  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:32:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
