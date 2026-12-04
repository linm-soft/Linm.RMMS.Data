# Real-data bind — bien-ban

| | |
|---|---|
| feature | `bien-ban` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · GET `patrol/petitions` |
| taskId | `task_9c1c605a` |
| packKind | `list` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP `/bien-ban` · `BienBanListPage.tsx` · `PatrolPetitionsController` · peer `web-rmms-bien-ban.md` | empty «Chưa có đề nghị hành lang» | loadError inline/toast · **cấm** fake rows |
| `lookup` | `BIEN_BAN_LOOKUP_STATIC` · `PETITION_STATUS_LOOKUP_STATIC` · OMS `web-rmms-bien-ban` | — | fallback label |
| `gate` | access token | guest empty + login CTA | **không** mock list |
| `seedCite` | Patrol petitions Live · peer D | empty OK | Dev/QA seed nếu AC cần |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Đề nghị biên bản | LargeTitle | — | local | — | yes | yes |
| search | Tìm mã, tuyến, nội dung… | Text search | — | GET `search` | — | yes | yes |
| btnCreateTd | Từ tuần đường | Button chip | — | nav | — | yes | yes |
| btnCreateTk | Từ tuần kiểm | Button chip | — | nav | — | yes | yes |
| row.code | (mã) | Text | petition | GET items | — | yes | yes |
| row.status | (trạng thái) | Badge | statusOpt | GET | — | yes | yes |
| row.kind | (loại) | Text meta | kindOpt | GET | — | yes | yes |
| row.route | (tuyến) | Text meta | — | GET | — | yes | yes |
| row.km | (km) | Text meta | — | GET `kmText` | — | yes | yes |
| row.content | (nội dung) | Text | — | GET | — | yes | yes |
| listEmpty / listError / listLoading | states | Empty/Error/Loading | — | local | — | yes | yes |
| guestLogin | Đăng nhập | Button primary | — | nav | — | yes | yes |

§B path **khớp** `bien-ban-bff-endpoints.md` — **không** invent bien-ban resource · **không** bind ERP.*.

Fixed query: `kind=hanh-lang` (list scope TT 72 hành lang).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| petition | `GET patrol/petitions` | Patrol Live · peer D | Invent mobile bien-ban path |
| statusOpt | static PETITION_STATUS (+ OMS) | web lookup | Invent status ngoài BE |
| kindOpt | static PETITION_KIND · prefer `hanh-lang` | web lookup | Invent kinds lệch BE |

## §D — Map / vẽ (`packKind=list`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | — |
| Layer | — |
| Load | GET list `kind=hanh-lang` |
| Save | **none** trên list |
| Pick | search debounce · row → detail · pills → create |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| authed | token | login | local | guest vs list |
| searchApplied | debounce search | user | GET list | reload |
| items | API page | load | GET | cards |
| loading / error | local | load | GET | chrome |
| status (row) | petition | peer flows | GET only list | chip RO |

`progress: none` workflow trên list — status display only · close/create = peers.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «list = BFF thật kind=hanh-lang» · dual · CTX missing · child sheets riêng |
| Design | control list §B · cards · 2 CTA · **cấm** export/filter-chip P1 |
| SA | giữ Patrol petitions · Mobile.Bff proxy · **cấm invent** · **cấm** ERP |
| Dev iOS+Android | cùng §B · prefix mobile-bff · debounce search · nav children |

## § Cấm

- Mock / `demoItems` / hardcode rows khi BFF OK → **GAP-MOB-REAL-02**  
- Invent bien-ban API · ERP.* · mfeStdUrl · WebView  
- Filter chip bar status/route P1 / export toolbar / DELETE  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Gộp create/detail forms vào list slug  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:26:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-real-list-20261119a |
| status | done |
| taskId | task_9c1c605a |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
