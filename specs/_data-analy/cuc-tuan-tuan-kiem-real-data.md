# Real-data bind — cuc-tuan-tuan-kiem

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol · twin `hoat-dong-tuan-tuan-kiem` |
| taskId | `task_5c7886be` |
| packKind | `list` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `cuc-tuan-tuan-kiem.md` · `PatrolSessionsController` · `PatrolFindingsController` · URL-MAP `/cuc/tuan/tuan-kiem` · `PatrolInspectListPage.tsx` · BFF table | EmptyState + retry · needSession | toast + errorState + retry · **cấm** fake 200 |
| `derived` | search draft → client haystack filter · pager local page · sessionId gate | — | — |
| `seedCite` | DB patrol sessions `patrolType=Tuần kiểm` + findings theo session | empty OK | Dev/QA seed nếu AC cần ≥1 row |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| sessionPicker | Phiên tuần kiểm | Select | — | appear = GET `patrol/sessions?patrolType=Tuần kiểm` | — | yes (`PatrolInspectListPage`) | yes |
| searchInput | Tìm… | SearchField | — | client filter haystack | — | yes | yes |
| searchBtn | Tìm | TextButton | — | submit → page=1 | — | yes | yes |
| listHost | Phát hiện | List | — | `sessionId` set = GET `patrol/findings` | — | yes | yes |
| rowCode | Mã | Text | — | `code` | — | yes | yes |
| rowHangMuc | Hạng mục | Text | — | `hangMuc` | — | yes | yes |
| rowKind / rowStatus | Loại / Status | Chip | — | `findingKind` / `status` | — | yes | yes |
| rowKm / rowDue | KM / Hạn xử lý | Text | — | km* / `dueAt` | — | yes | yes |
| journalHost | Nhật ký đã duyệt | List | — | GET `…/reviewed-journal-lines` | — | yes | yes |
| journal* | kind/narrative/review/at/km | Text/Chip | — | journal DTO | — | yes | yes |
| pager* | Trang | IconButton/Text | — | `page`/`totalPages` | — | yes | yes |
| needSession / empty / error / retry | — | EmptyState / SecondaryButton | — | local + reload | — | yes | yes |
| navBack / title | hub / Tuần kiểm | BackButton / NavTitle | — | local | — | n/a | yes |
| finding row tap | → detail | ListRow | — | sibling GET `findings/{id}` | — | yes | yes |

§B path **khớp** `cuc-tuan-tuan-kiem-bff-endpoints.md` — **không** invent `cuc-tuan-tuan-kiem` resource · **không** write trên list · **không** findings-without-session.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Inspect sessions | `GET patrol/sessions?patrolType=Tuần kiểm` | seed Patrol | Invent mobile list controller |
| Findings | `GET patrol/findings?sessionId=` | seed findings | GET thiếu sessionId |
| Reviewed journal | `GET …/reviewed-journal-lines` | seed journal reviews | Invent book controller |
| Labels | LOOKUP_STATIC patrolInspect* | web lookup | Hardcode EN labels |

## §D — Map / vẽ

`packKind=list` → **N/A** map tools. **không** MapLibre trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| sessions / sessionId | DB Patrol | appear / picker | GET sessions | Select |
| items / total | DB Findings | sessionId / page / search | GET findings | list / pager |
| journal | DB reviewed lines | sessionId | GET reviewed-journal-lines | journal list |
| search draft | local | user | — | SearchField |
| loading / failed | local | network | — | hint / empty+retry |
| Offline / fail | — | network | — | empty + toast · **cấm** mock rows |

`progress: none` lifecycle entity trên list — refresh GET only. Write = **OUT** slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «list mở = picker + phát hiện + journal thật» · dual gaps |
| Design | control-list §B · PH zones · **cấm** export CTA |
| SA | giữ `patrol/sessions` + `patrol/findings` · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · twin reuse · session gate |

## § Cấm

- Mock / `demoItems` / hardcode rows khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `cuc-tuan-tuan-kiem` API · ERP.* · mfeStdUrl · WebView  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Typed CRUD / export trên slug list  
- Findings GET không `sessionId`  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:05:54.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-kiem-real-data-20261119 |
| taskId | `task_5c7886be` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
