# BFF endpoints — tuan-duong-lich-su (list · `/tuan-duong/lich-su`)

| | |
|---|---|
| feature | `tuan-duong-lich-su` |
| bff | `Linm.RMMS.Mobile.Bff` · proxy catch-all |
| prefix | `mobile-bff/api/v1` |
| package | **không** TuanDuongLichSuController |
| downstream | `Linm.RMMS.WebService` · Patrol · `PatrolCheckInsController.Search` · **cấm ERP.*** |
| source | `HistoryPage.tsx` · `searchCheckIns` · URL-MAP (stale sessions) · BY-URL list |
| **cấm** | invent `api/v1/tuan-duong-lich-su` · app `:5101` · DbContext trên BFF · primary bind `patrol/sessions` trên slug này |
| taskId | `task_48f831aa` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào

| Tầng | Repo | App biết? |
|------|------|-----------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF | Mobile.Bff proxy | Có — một host |
| Check-ins search | proxy | Có — path |
| Domain API | Patrol check-ins | **Không** |
| Dedicated controller | **không** | — |

## Table — owner `#sc-patrol-history`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Load journal | GET | `patrol/check-ins` | proxy | Search | HistoryPage `loadJournalRows` | **patrolType=`Tuần đường`** |
| + search | GET | `…&search=` | proxy | query | `history-search` | max 80 |
| + status | GET | `…&status=` | proxy | query | filter sheet | STATUS_OPTIONS |
| + range | GET | `…&from=&to=` | proxy | ICT days | filter · ≤62d | — |
| + sort | GET | `…&sort=asc` | proxy | | web default | — |
| + page | GET | `…&page=&pageSize=` | proxy | HasMore | web pageSize=500 · ≤20 pages | — |
| Retry / appear | GET | same | proxy | same | toast on fail | — |
| Print | — | — | — | local from loaded items | officialPrint road | **không** print API |
| Filter session | — | — | — | local `patrol-journal` | phoneListFilterSession | **cấm** invent filter API |
| Row → detail | — | — | — | nav | `tuan-duong-detail` | cite sibling |
| Detail body | GET | `patrol/sessions/{id}` (+ check-ins) | proxy | | **cite** detail · **không** owner | — |

## Query contract (live · HistoryPage)

| Param | Type | Note |
|-------|------|------|
| **patrolType** | string | **required lock** = `Tuần đường` (`PATROL_TYPE_ROAD`) · inspect = peer |
| search | string? | mã ca / tuyến / nội dung |
| status | string? | `Đang tuần` · `Hoàn thành` · `Bỏ sót` · `Offline queue` · empty=all |
| from / to | yyyy-MM-dd | ICT · default today · max span 62d |
| sort | string | web `asc` |
| page | int | 1..≤20 loops |
| pageSize | int | web 500 (journal load-all) · native may page smaller **same path** |

## Response (cite live)

`PatrolCheckInSearchResult` — items[`PatrolCheckInSearchItem`] · hasMore · totalCount · page · pageSize  
Item: `checkIn` + sessionCode · userName · userDisplayName · sessionRoute/Name · sessionStatus · sessionKmFrom/ToLabel · routeCode · …

**Cấm** invent DTO fields ngoài live types.

## Sibling API (cite only)

| Feature | Method | Path | Note |
|---------|--------|------|------|
| `tuan-duong` | GET | `patrol/sessions` (+ check-ins day) | hub · **≠** journal |
| `tuan-duong-detail` | GET | `patrol/sessions/{id}` | row drill |
| `tuan-duong-mo-ca` / `ket-ca` / `diem-tuan*` | POST/PUT | sessions / check-ins | **không** trên slug |
| `giam-sat-tuan-duong` | GET | check-ins + patrolType road | supervise list · **≠** journal group |
| `giam-sat-tk-gs-td` | GET | check-ins multi-page | Activity journal peer |
| peer `patrol-history` | GET | check-ins (native) | cite parity · **cấm** overwrite |

## Verify live

| Check | Result |
|-------|--------|
| HistoryPage | `searchCheckIns` → `GET /patrol/check-ins` |
| URL-MAP `/tuan-duong/lich-su` | row `GET /patrol/sessions` = **stale** · GAP-MOB-TDLS-MAP-01 |
| BY-URL | `tuan-duong-lich-su` · list · yes |
| Mobile.Bff dedicated ctrl | **không** — proxy |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |
| DOMAIN-MAP | Patrol · **cấm ERP.*** |

## Cấm

- Invent lich-su / journal controller  
- App gọi `:5101` trực tiếp  
- Primary bind `GET patrol/sessions` cho journal list (hub/history peer cũ CTX lỗi thời)  
- POST/PUT/DELETE trên slug list  
- Excel export toolbar API  
- ERP.* / Domains/Master / mfeStdUrl  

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
