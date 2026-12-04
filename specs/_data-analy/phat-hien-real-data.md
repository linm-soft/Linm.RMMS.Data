# Real-data bind — phat-hien

| | |
|---|---|
| feature | `phat-hien` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · GET `patrol/sessions` |
| taskId | `task_52a881f3` |
| packKind | `hub` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP `/phat-hien` · `FindingEntryPage.tsx` · `PatrolSessionsController` · peer `web-rmms-cam-finding.md` | empty «Chưa có đợt» + CTA tuần kiểm | loadError inline · **cấm** fake session |
| `lookup` | title OMS / static `phatHien.hub.*` · status/type constants web (`Đang tuần` · `Tuần kiểm`) | — | fallback label |
| `gate` | access token | guest empty + login CTA | **không** mock resolve |
| `seedCite` | Patrol sessions Live · peer tuần kiểm mở đợt | empty OK | Dev/QA seed nếu AC cần |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Phiếu phát hiện | LargeTitle | — | local | — | yes | yes |
| loading | Đang tải… | Loading | — | local | — | yes | yes |
| emptyTitle | Chưa có đợt | Empty | — | GET 0 inspect | — | yes | yes |
| emptyHint | Mở đợt tuần kiểm… | Text | — | local | — | yes | yes |
| btnToInspect | Về tuần kiểm | Button primary | — | nav | — | yes | yes |
| errorText | (message) | Text error | — | catch | — | yes | yes |
| resolve.sessionId | (hidden) | Nav replace | session | GET items[].id | — | yes | yes |
| resolve.patrolType | Tuần kiểm | filter client | typeConst | GET items | — | yes | yes |
| guestLogin | Đăng nhập | Button primary | — | nav | — | yes | yes |

§B path **khớp** `phat-hien-bff-endpoints.md` — **không** invent phat-hien resource · **không** bind ERP.*.

Fixed query: `status=Đang tuần` · `audience=self` · client pick first `patrolType=Tuần kiểm`.

Forward deep-link: `?status=` (finding list filter) → append khi replace list URL · **không** bind API trên hub.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| session | `GET patrol/sessions` | Patrol Live · peer `tuan-kiem` | Invent mobile phat-hien path |
| typeConst | static `Tuần kiểm` | web `PATROL_TYPE_INSPECT` | Invent type lệch BE |
| statusConst | static `Đang tuần` | web `PATROL_STATUS_ACTIVE` | Invent status ngoài BE |

## §D — Map / vẽ (`packKind=hub`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | — |
| Layer | — |
| Load | GET sessions resolve |
| Save | **none** trên hub |
| Pick | auto first inspect · empty → CTA `/tuan-kiem` |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| authed | token | login | local | guest vs resolve |
| loading / error | local | load | GET | chrome |
| resolvedSessionId | API items | load | GET | replace navigate |
| noSession | empty match | load | GET | empty + CTA |

`progress: none` workflow trên hub — resolve → child list · open/close đợt = peer `tuan-kiem`.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «hub = BFF thật sessions · resolve inspect · empty CTA» · dual · CTX missing · children riêng |
| Design | control hub §B · loading/empty/error · **cấm** export/list chips · **cấm** gộp FIND-* |
| SA | giữ Patrol sessions · Mobile.Bff proxy · **cấm invent** · **cấm** ERP |
| Dev iOS+Android | cùng §B · prefix mobile-bff · replace nav · forward `?status=` |

## § Cấm

- Mock / hardcode sessionId khi BFF OK → **GAP-MOB-REAL-02**  
- Invent phat-hien API · ERP.* · mfeStdUrl · WebView  
- Export toolbar / DELETE / typed CRUD trên hub  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Gộp list/form/detail vào hub slug  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-real-hub-20261120a |
| status | done |
| taskId | task_52a881f3 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
