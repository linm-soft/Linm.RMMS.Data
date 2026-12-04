# Real-data bind — tuan-kiem (mobile hub)

| | |
|---|---|
| feature | `tuan-kiem` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Patrol proxy · same paths web |
| packKind | `hub` |
| taskId | `task_5505f9ea` |
| webPage | `InspectHubPage.tsx` · zones `inspect-*` / `btn-open-inspect` · `TK-00` |
| peer | `tuan-duong` cite — **cấm** overwrite |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `tuan-kiem-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · GET `patrol/sessions` (active+ended) · GET `patrol/sessions/start-options` | hero idle · empty active/ended · ẩn assigned | Toast loadFail · banner error · **không** fake rows |
| `session` | Bearer · roleCaps · staffAudience | ẩn staff ended → self | Giữ hub |
| `derived` | chosen = 1 item \|\| picked · sessionFacts route/person/chainage | `—` | — |
| `local` | — | — | offline badge **không** P1 |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| hero.route | Tuyến | Text RO | — | GET `patrol/sessions` active | — | yes | yes |
| hero.chainage | Lý trình | Text RO | — | sessions fromKm/toKm/note | — | yes | yes |
| hero.person | Người kiểm | Text RO | — | sessions | — | yes | yes |
| hero.code | Mã ca | Text RO | — | sessions | — | yes | yes |
| btnOpenInspect | Mở ca / Thêm ca | Button | — | — | opens `tuan-kiem-mo-dot` | yes | yes |
| assigned.* | Tuyến giao | ListRow | — | GET `sessions/start-options` | opens mo-dot + start | yes | yes |
| active.* | Đợt đang kiểm | CardList | — | GET sessions active | opens detail | yes | yes |
| ended.* | Đã kết thúc hôm nay | List | — | GET sessions done+day | opens detail | yes | yes |
| work.bao-ve/hu-hong/atgt | Nhóm việc | Tile | — | — | opens `tuan-kiem-nhom` | yes | yes |
| work.nhat-ky | Nhật ký | Tile | — | — | opens `tuan-kiem-so` | yes | yes |
| work.tan-suat | Tần suất | Tile | — | — | opens `tan-suat` | yes | yes |
| work.tam-dung | Tạm dừng | Tile | — | — | opens `tuan-kiem-ket-ca?action=tam-dung` | yes | yes |
| toast.* | load / needSession | Toast | — | — | — | yes | yes |

§B path **khớp** `tuan-kiem-bff-endpoints.md`.  
**Cấm** POST `patrol/sessions` trên hub (owner mo-dot).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| start-options | GET `patrol/sessions/start-options?patrolType=Tuần kiểm` | BE profile/shift | Invent dropdown tuyến ngoài API |
| status labels | LOOKUP / formOptions | web | Invent status enum |

## §D — Map / vẽ

`map: none` trên hub.

## §E — Progress / vòng đời

| State | UI | API |
|-------|----|-----|
| no active | hero idle + Mở ca | GET active empty |
| 1+ active | hero / cards · Thêm ca | GET active |
| ended today | section ended | GET done + day |
| needSession | toast + banner | work without chosen |
| pickSession | toast | N active · chưa pick |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «hub = data thật sessions/start-options» · sibling AC riêng · **cấm** mock hero · **cấm** KPI check-in |
| Design | zones `inspect-*` · dual VN · GAP-TK-CTX-05 ẩn check-in meta |
| SA | giữ Patrol proxy · **cấm** ERP.* · **cấm** invent TuanKiemController · Step 4b N/A |
| Dev iOS + Android | cùng §B · prefix mobile-bff · parity InspectHubPage · **cấm** sample Km/user |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `inspect-hero` · `btn-open-inspect` · `inspect-assigned-routes` · `inspect-work` · `inspect-active` · `inspect-ended` · `TK-00` |
| needSession | Mở ca trước khi vào màn này. |
| pickSession | Chọn một đợt bên dưới. |
| loadFail | Không tải đợt |
| dash | `—` |

## § Cấm

- In-app mock sessions làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only `tuan-kiem/*` path  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Enqueue FilterBar/export/typed CRUD trên hub → **GAP-MOB-ACT-07**  
- Overwrite peer `tuan-duong` / Activity artifacts  
- POST begin-shift trên hub  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T22:47:35.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
