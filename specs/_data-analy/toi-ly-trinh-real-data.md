# Real-data bind — toi-ly-trinh

| | |
|---|---|
| feature | `toi-ly-trinh` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · GET `auth/profile` enrich · peer shell `toi` |
| taskId | `task_062afa92` |
| packKind | `sheet` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `toi-ly-trinh.md` · URL-MAP `/toi/ly-trinh` · `MyChainagePage.tsx` · `roleGate.ts` · BFF enrich | noSpan / noHistory copy | toast · **cấm** fake 200 / demoItems |
| `derived` | `spanLine` / `chainageStampText` format | `—` nếu thiếu name+km | — |
| `derived` | manager row `isManager && !routeCode` | manager copy | — |
| `seedCite` | RMMS user route-confirm history | empty OK | Dev/QA seed nếu AC cần ≥1 segment |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Lý trình của tôi | LargeTitle | — | local | — | yes | yes |
| currentTitle | Lý trình hiện tại | SectionTitle | — | local | — | yes | yes |
| segment.line | (span) | Text | — | GET `auth/profile` → `segments[]` | — | yes | yes |
| noSpan | Chưa có tuyến… | Text empty | — | segments.length=0 | — | yes | yes |
| historyTitle | Lịch sử xác nhận | SectionTitle | — | local | — | yes | yes |
| confirmation.when | (datetime) | Text datetime | — | `confirmations[].confirmedAt` | — | yes | yes |
| confirmation.meta | span / manager | Text | — | confirmations row | — | yes | yes |
| noHistory | Chưa có lần xác nhận. | Text empty | — | confirmations.length=0 | — | yes | yes |
| updateChainage | Cập nhật lý trình | Button primary | — | **nav** sibling · **không** write | — | yes | yes |
| back | (system) | BackButton | — | local → `toi` | — | n/a | yes |

§B path **khớp** `toi-ly-trinh-bff-endpoints.md` — **không** invent `ly-trinh` resource · **không** bind GIS chainage.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Profile enrich | `GET auth/profile` | RMMS users/me gate | Invent mobile ly-trinh controller |
| Route confirm write | sibling `xac-nhan-tuyen` | DOMAIN Integration | Wire POST trên slug này |

## §D — Map / vẽ (`packKind=sheet`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | **none** |
| Layer | — |
| Load | GET profile only |
| Save | **none** P1 trên slug (write = sibling) |
| Pick | n/a |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| segments | RMMS gate via enrich | sibling confirm | GET profile | current card |
| confirmations | RMMS history | sibling confirm | GET profile | history card |
| empty / fail | — | network / no data | — | empty copy / toast |
| CTA | local nav | user | — | → `xac-nhan-tuyen?cap-nhat=1` |

`progress: none` lifecycle entity trên sheet — refresh after sibling.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở = segments/history thật» · CTA sibling · dual gaps |
| Design | control sheet §B · empty/manager · **cấm** export toolbar |
| SA | giữ GET `auth/profile` enrich · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · format mirror web |

## § Cấm

- Mock / `demoItems` / hardcode spans khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `ly-trinh` API · ERP.* · mfeStdUrl · WebView  
- POST route-confirm / GIS trên slug  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:43:00.000Z |
| versionGate | ok |
| contentHash | sha256:tlt-real-20261119a |
| status | done |
| taskId | task_062afa92 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
