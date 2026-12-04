# Solution discovery — giam-sat-tuan-duong (mobile list)

| | |
|---|---|
| feature | `giam-sat-tuan-duong` |
| packKind | `list` |
| changeScope | `new_page` |
| BY-URL | `/giam-sat/tuan-duong` |
| lane | native iOS + Android · Mobile.Bff · **cấm** mfeStdUrl / WebView |
| solution_confirm | **approve** (autoApprove) |
| migration | **none** |
| Step 4b | **N/A** — no new endpoint |
| taskId | `task_5d026882` |

## 1. Goal

Native **Giám sát tuần đường** list (SuperviseRoadPage SSOT · BY-URL `/giam-sat/tuan-duong`) — RO check-ins locked `patrolType=Tuần đường` · filterScope `supervise-road` · summary · rich cards · filter sheet · seg map / card detail nav. **Không** typed CRUD · **không** gộp map-detail-journal · **không** POST trên slug · **≠** root `giam-sat` / inspect / journal packs.

## 2. Architecture

```
[Home/Field/Cục entry ?group&from&to]
        │ guest? → login
        ▼
[iOS / Android · /giam-sat/tuan-duong · SUP-01…04 · SUP-07…10]
  ApiClient.base = {BffBase}/mobile-bff/api/v1
        │ GET patrol/check-ins?patrolType=Tuần đường&…
        ▼
[Linm.RMMS.Mobile.Bff · proxy catch-all · không SuperviseRoadController]
        │
        ▼
[Linm.RMMS.WebService · PatrolCheckInsController.Search]
  Route: api/v1/patrol/check-ins · DOMAIN Patrol · **cấm ERP.***
```

| Layer | Path / note |
|-------|-------------|
| iOS | `Linm.RMMS.Mobile.iOS` · kit: LinmTopBar · LinmSegment · LinmRichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast |
| Android | `Linm.RMMS.Mobile.Android` · cùng kit dual |
| BFF | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy only |
| BE | `Linm.RMMS.WebService` · Patrol · same API as web SuperviseRoadPage |

## 3. API contract (owner · keep · cấm invent)

| Action | Method | App path (no prefix repeat) | Downstream | Notes |
|--------|--------|-----------------------------|------------|-------|
| Load / filter / retry / load-more | GET | `patrol/check-ins?patrolType=Tuần đường` | `PatrolCheckInsController.Search` | **required lock** · pageSize P1=20 |
| + search/route/from/to/group/page | GET | same + query | same | filterScope `supervise-road` |
| Summary | (same GET) | — | `Summary` on paged result | SUP-09 · group drill |
| Seg map | — | local nav | — | → `/giam-sat/ban-do` (cite) |
| Card tap | — | local nav | — | → `/giam-sat/:id` (detail pending_confirm) |

### Query (live)

| Param | Type | Note |
|-------|------|------|
| **patrolType** | string | **required lock** = `Tuần đường` (`PATROL_TYPE_ROAD`) · **cấm** empty / omit |
| search | string? | người / nội dung |
| route | string? | mã tuyến |
| from / to | yyyy-MM-dd? | range ICT · prefer when both set · web settle ≤62d |
| day | yyyy-MM-dd? | when from/to absent |
| group | string? | `Summary.*.groups[].key` |
| audience / status | string? | optional |
| page / pageSize | int | default 1 / 20 · **≠** journal pageSize 500 |

### OUT (cấm)

- Invent `api/v1/giam-sat-tuan-duong*` / SuperviseRoadController on BFF  
- POST/PUT/DELETE check-ins trên list slug  
- Primary bind `GET patrol/attendance-logs` (legacy `supervise` only)  
- Call list **without** `patrolType=Tuần đường` (lẫn root/inspect)  
- App gọi `:5101` / WebService trực tiếp  
- ERP.* · web-bff prefix · export API · embed map tiles on list  

### Sibling cite (không owner)

| Feature | API | Note |
|---------|-----|------|
| `giam-sat` | GET check-ins (patrolType empty) | root · **≠** this pack |
| `giam-sat-tuan-kiem` | GET check-ins + inspect type | peer split |
| `giam-sat-ban-do` | GET check-ins + tiles | seg map |
| `giam-sat-detail` | GET attendance-logs/{id} · session | card drill · pending_confirm |
| `giam-sat-tk-gs-td` | multi-page road journal | journal · **≠** this list |

Source: `specs/_data-analy/giam-sat-tuan-duong-bff-endpoints.md` · design compact confirmed.

## 4. §B bind (native · sameMobile)

| uiField | Source |
|---------|--------|
| items[].id / sessionId | `Items[].CheckIn.Id` · `SessionId` |
| cardTitle | UserDisplayName \|\| UserName |
| khu / vp / phong | KhuName · VanPhongName · PhongName |
| plannedRoute | SessionRouteName / SessionRoute |
| actualChainage | RouteName+chainage / Route |
| weather / issue / handling | derived Content/flags (web helpers parity) |
| content / checkInAt | Content · CreatedAt |
| photoLocalIds | PhotoLocalIds → FileService thumbs |
| summary.* | Summary.Khu\|VanPhong\|Phong · groups[].Key → `group` |
| hasMore | HasMore · Page |
| filter* | query only · scope `supervise-road` · no write entity |
| patrolType | locked `Tuần đường` on every GET |
| guest / offline | local auth · error+Retry · **cấm** fake cards |

Full table: `specs/_data-analy/giam-sat-tuan-duong-real-data.md` §B · §A/B PASS.

## 5. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Auth | `hasAccessToken` · guest Empty+CTA login · entry Home/Field/Cục |
| Offline | ErrorState + Retry · **cấm** mock cards when BFF fail (GAP-MOB-REAL-02) |
| GPS / map | **none** on list slug · map = sibling `giam-sat-ban-do` |
| Cache | optional last-success display P2 · P1 = live GET only |
| Write / sync | **none** on owner · RO refresh |

## 6. UI zones → native (Design confirmed)

| Zone | Kit / behavior |
|------|----------------|
| SUP-01 TopBar | title Giám sát tuần đường · navFilter → sheet |
| SUP-02 Filter sheet | search · route · from/to · live GET · DES-MOB-SUP-FILTER · scope supervise-road |
| SUP-03 Segment | Danh sách (active) · Bản đồ → ban-do |
| SUP-09 Summary | Khu/VP/Phòng cells · tap group |
| SUP-04 Cards | LinmRichCheckinCard · §B road · tap → detail |
| SUP-10 Load more | Ghost when HasMore |
| SUP-07/08 Empty/Error | + Retry · guest query |
| Toast | dual iOS/Android |

- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/ios/index.html#sc-giam-sat-tuan-duong`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/android/index.html#sc-giam-sat-tuan-duong`

## 7. Gaps / risks

| Id | Severity | Note | Owner next |
|----|----------|------|------------|
| GSTD-NAV | cite | ban-do pack | TL cite |
| GSTD-DTL | pending_confirm | detail pack | TL cite |
| GSTD-TYPE | HARD | luôn lock patrolType=Tuần đường | Dev |
| GSTD-FLT | P1 | scope supervise-road · ≠ root session | Dev |
| OFFLINE | P1 AC | Error+Retry only | Dev+QA |
| ≠ attendance | HARD | không bind attendance-logs primary | Dev |
| ≠ journal | HARD | không pageSize 500 / tk-gs-td merge | Dev |

**No BE gap requiring Step 4b** — endpoint exists · proxy only.

## 8. Migration / DB

| Item | Value |
|------|-------|
| migration | **none** |
| new tables | none |
| seed | Patrol sessions/check-ins road · Dev/QA if AC needs ≥1 card |
| Step 4b | **N/A** · **cấm** SA chạy migration |

## 9. Tasks hint (TL expands)

| Id | Scope |
|----|-------|
| T-GSTD-IOS-LIST | iOS screen + ApiClient GET + patrolType lock + §B + states |
| T-GSTD-AND-LIST | Android dual parity |
| T-GSTD-FILTER | sheet live query · scope supervise-road · summary group |
| T-GSTD-NAV | seg→ban-do · card→detail routes |
| T-GSTD-QA | scenarios + e2e-qa-mobile (queued) |

## 10. Confirm

| Gate | Value |
|------|-------|
| design_confirm | approve (prior) |
| solution_confirm | **approve** (autoApprove ON · 2026-11-20T05:21:18.000Z) |
| next | `/agent-team-lead-mobile` · then `/agent-dev-ios` + `/agent-dev-android` |
| e2eQa | ON — queued `/agent-qa*` only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T05:21:18.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-duong-solution-20261120 |
| contentHashPrior | sha256:giam-sat-tuan-duong-design-20261120 |
| realDataHash | sha256:giam-sat-tuan-duong-real-data-20261120 |
| analyReuse | hash skip · cấm re-scan demo |
| taskId | `task_5d026882` |
| status | confirmed |

## Cấm

- ERP.* · invent giam-sat-tuan-duong API · omit patrolType · primary attendance-logs · mfeStdUrl  
- Write MFE/native code ở SA · Step 4b / migration / e2e / start:std  
- start role khác trong task này (GAP-PKT-ROLE-01)

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
