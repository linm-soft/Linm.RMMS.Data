# Real-data bind — cong-viec-nhat-ky (mobile list · timeline)

| | |
|---|---|
| feature | `cong-viec-nhat-ky` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Maintenance proxy · same paths web `MntLogPage` |
| packKind | `list` |
| taskId | `task_7e536c2e` |
| webPage | `MntLogPage.tsx` · zone `WORK-G` |
| peer | `mnt-log` · `web-rmms-mnt-log` cite — **cấm** overwrite |
| demo | **N/A** · **cấm** demo-json / itemsOrDemo |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `cong-viec-nhat-ky-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | GET `maintenance/work-orders/{id}` · init-data | «Chưa có nhật ký» | Toast loadError · **cấm** fake rows |
| `nav` / `query` | `?id=` từ `cong-viec` act.log | missingId banner/empty | chặn GET |
| `derived` | `deriveTimelineRows` từ `WorkOrderDto` | emptyTimeline nếu 0 row | — |
| `session` | Bearer JWT | — | giữ empty |
| `local` | navigator.onLine | — | offline toast · **không** fake |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Nhật ký công việc | LargeTitle | — | LOOKUP | — | yes | yes |
| woCode | (code) | Text | — | GET `{id}` | display | yes | yes |
| woTitle | (title) | Text | — | GET `{id}` | display | yes | yes |
| woStatus | (badge) | Status | status | GET + init-data | display VN | yes | yes |
| woRouteName | (tuyến) | Text | — | GET `{id}` | display | yes | yes |
| woWorkType | (loại) | Text | workType | init-data | display | yes | yes |
| sectionLog | Nhật ký xử lý | SectionLabel | — | LOOKUP | — | yes | yes |
| timeline[].title | (mốc) | Text | — | derived | — | yes | yes |
| timeline[].body | (chi tiết) | Text | — | derived | — | yes | yes |
| timeline[].at | (thời điểm) | Caption | — | derived CreatedAt/DueAt/UpdatedAt | — | yes | yes |
| empty / retry / back | Chưa có… | Empty + Button | — | local | — | yes | yes |
| export / logs API / POST | — | OUT | — | — | **cấm** | — | — |

§B path **khớp** `cong-viec-nhat-ky-bff-endpoints.md`.

### Derive map (P1 · signed only)

| row.kind | when | body VN | at |
|----------|------|---------|-----|
| `created` | always | Tạo công việc | `CreatedAt` |
| `due` | DueAt set | Hạn: {fmt} | `DueAt` |
| `description` | Description≠"" | Mô tả: {Description} | `CreatedAt` |
| `progress` | %>0 hoặc in_progress/done | Tiến độ hiện tại {n}% | `UpdatedAt` |
| `note` | Note≠"" | {Note} | `UpdatedAt` |
| `done` | status=done | Hoàn thành | `UpdatedAt` |

Sort default **newest-first**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| status / workType | GET `maintenance/work-orders/init-data` | Maintenance | Invent enum ngoài DTO/LOOKUP |
| History catalog | — | **không live** | Invent `…/logs` |

## §D — Map / vẽ

`map: none` — không GPS/map trên nhật ký.

## §E — Progress / vòng đời

| State | UI | API |
|-------|----|-----|
| loading | «Đang tải…» | GET in-flight |
| missing id | empty + missingId hint | **không** GET |
| empty timeline | «Chưa có nhật ký» | GET ok · 0 derive |
| offline | toast · empty | **không** fake |
| load error | toast + retry | catch 404/5xx |
| status display | badge VN | GET status |
| write progress/comments | **OUT** | siblings |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = GetById thật · derive» · **cấm** mock timeline |
| Design | zone `WORK-G` · dual · `filter: none` · `export: none` · `toolbar: none` |
| SA | giữ GetById proxy · history DEFER · **cấm** ERP.* · Step 4b N/A |
| Dev iOS + Android | cùng §B · prefix mobile-bff · peer cite parity · **cấm** demo fallback |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `WORK-G` · `woHeader` · `timeline` · `emptyState` |
| loadError | Không tải được công việc (404). |
| missingId | Thiếu mã công việc. Mở từ danh sách công việc để xem nhật ký. |
| empty | Chưa có nhật ký |
| roHint | Nhật ký chỉ xem, lấy theo công việc. |
| dash | `—` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-real-data-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
