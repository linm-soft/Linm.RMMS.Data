# Real-data bind — tuan-duong-lich-su (list · nhật ký)

| | |
|---|---|
| feature | `tuan-duong-lich-su` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Patrol check-ins proxy · same path web |
| packKind | `list` |
| taskId | `task_48f831aa` |
| webPage | `HistoryPage.tsx` · zones `sc-patrol-history` / `history-*` |
| peer | `patrol-history` cite — **cấm** overwrite |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `tuan-duong-lich-su-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | GET `patrol/check-ins` · patrolType=`Tuần đường` · search/status/from/to · sort=asc | emptyDefault / emptyFilter | Toast `history.toast.loadFail` |
| `session` | Bearer · viewRole (road vs inspect peer) · filter `patrol-journal` | redirect/peer title | Giữ list |
| `local` | phoneListFilterSession scope `patrol-journal` · legacy key remove | reset today | — |
| `derived` | groupJournal day→ca→points · badge tone · chipText · print payload | `—` | — |

## §B — Bind field (HARD · khớp BFF)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Nhật ký tuần đường | Title | — | LOOKUP road | — | yes | yes |
| search | Tìm… | Search | — | GET check-ins `search` | — | yes | yes |
| filterStatus | Trạng thái | Select | status enum | GET `status` | — | yes | yes |
| filterFrom/To | Từ / Đến | Date | — | GET `from`/`to` | — | yes | yes |
| journalDays | Nhật ký | Section list | — | GET check-ins → group | — | yes | yes |
| caHead.* | Ca + badge | ListRow+Badge | — | item session* | nav detail | yes | yes |
| point.* | Điểm tuần | Text rail | — | checkIn.* | — | yes | yes |
| print | In | Toolbar | — | derived items | local modal | yes | yes |
| empty/error | — | Empty/Toast | — | — | — | yes | yes |

§B path **khớp** `tuan-duong-lich-su-bff-endpoints.md` · **cấm** bind primary `patrol/sessions`.

### Status enum (mandatory · web STATUS_OPTIONS)

| value | VN badge |
|-------|----------|
| `` | Tất cả |
| `Đang tuần` | Đang tuần |
| `Hoàn thành` | Hoàn thành |
| `Bỏ sót` | Bỏ sót |
| `Offline queue` | Mất sóng |

### Print payload (local · từ items đã load)

checkedAt · content · weather · issueFlag · resolvedOnSite · onSiteResult · chainageLabel · sessionCode · person · route/routeName/routeCode · km labels · contractor · receiver* — kind **`road`**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| status filter | STATUS_OPTIONS LOOKUP | HistoryPage const | Invent status ngoài list |
| patrolType | lock `Tuần đường` | PATROL_TYPE_ROAD | Invent / omit |

## §D — Map / vẽ

`map: none` — không bản đồ trên slug nhật ký.

## §E — Progress / vòng đời

| State | UI | API |
|-------|----|-----|
| loading | Đang tải… | GET in-flight |
| empty today | history-list-empty | 0 items · !filterOn |
| empty filter | history-filter-empty | 0 · filterOn |
| has data | journal sections | items grouped |
| range invalid | toast 62d | **không** GET |
| print | modal | local · no write |

`progress: none` · `export Excel: none` · print official = yes.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «journal = data thật check-ins road» · filter ≤62d · print · row→detail · **cấm** mock |
| Design | zones `sc-patrol-history` / `history-*` · dual · badge 4 tone · reviewUrl |
| SA | giữ Patrol check-ins proxy · **cấm** invent ctrl · URL-MAP stale note · Step 4b N/A |
| Dev iOS + Android | cùng §B · peer `patrol-history` cite · **cấm** sample rows · **cấm** sessions-as-primary |

## Demo / web rows (UI ref — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `sc-patrol-history` · `history-search` · `history-filter-*` · `row-history-*` · `sheet-history-filter` |
| loadFail | Không tải được nhật ký. |
| rangeMax | Khoảng ngày tối đa 62 ngày. |
| dash | `—` |
| filterScope | `patrol-journal` |

## § Cấm

- In-app mock journal SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only `tuan-duong-lich-su/*`  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Primary `GET patrol/sessions` cho list nhật ký  
- Typed CRUD / Excel Kind A–G  
- Overwrite peer `patrol-history*`  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:36:12.000Z |
| versionGate | ok |
| contentHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| taskId | `task_48f831aa` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
