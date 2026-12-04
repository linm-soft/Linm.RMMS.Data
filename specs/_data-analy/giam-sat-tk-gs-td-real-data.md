# Real-data bind — giam-sat-tk-gs-td

| | |
|---|---|
| feature | `giam-sat-tk-gs-td` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol |
| taskId | `task_d04d1100` |
| packKind | `list` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | BY-URL `/giam-sat/tk-gs-td` · `PatrolCheckInsController.Search` · `SuperviseRoadJournalPage` · `loadRoadSuperviseCheckIns` · BFF table · `patrolType=Tuần đường` · pageSize 500 | EmptyState SUP-JRN-08 · list mở | error + Retry · **cấm** fake rows |
| `derived` | personHead · weather/issue/handling · chainage · chip · signed state · cap hint | filter → 0 OK | — |
| `api-write` | web `POST patrol/check-ins/receiver-sign` · clear · **SA verify BE** | — | toast fail · **cấm** fake signed |
| `seedCite` | DB Patrol sessions/check-ins type road | empty OK | Dev/QA seed nếu AC cần ≥1 row |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| query.patrolType | (lock) | Hidden | — | always `Tuần đường` | — | yes | yes |
| query.from/to | Khoảng ngày | DateField | — | `from`/`to` | — | yes | yes |
| query.group | (filter) | ListRow | — | `group` | — | yes | yes |
| items[].id | (id) | — | — | `Items[].CheckIn.Id` | — | yes | yes |
| items[].sessionId | (session) | — | — | `CheckIn.SessionId` | — | yes | yes |
| cardTitle / personHead | Họ tên | Text | — | UserDisplayName \|\| UserName | — | yes | yes |
| khuName | Khu | Text | — | KhuName / ZoneOrgName | — | yes | yes |
| vanPhongName | Văn phòng | Text | — | VanPhongName / VpOrgName | — | yes | yes |
| phongName | Phòng | Text | — | PhongName | — | yes | yes |
| plannedRoute | Tuyến dự kiến | Text | route | SessionRouteName / SessionRoute | — | yes | yes |
| actualChainage | Tuyến thực tế | Text | — | RouteName+chainage / Route | — | yes | yes |
| weather / issue / handling | … | Text | — | derived Content/flags | — | yes | yes |
| content | Nội dung | Text | — | CheckIn.Content | — | yes | yes |
| checkInAt | Thời điểm | Text | — | CheckIn.CreatedAt | — | yes | yes |
| photoLocalIds | Ảnh | Thumb | file | CheckIn.PhotoLocalIds | — | yes | yes |
| receiverNote | Nhận xét | Text | — | CheckIn.ReceiverNote | POST note | yes | yes |
| receiverSignImage | Chữ ký | Image | — | CheckIn.ReceiverSignImage | POST signImage | yes | yes |
| receiverSignerName / At | Người ký / lúc | Text | — | CheckIn.ReceiverSigner* | server | yes | yes |
| summary.khu/vp/phong | Totals | SummaryCell | — | `Summary.Khu\|VanPhong\|Phong` | — | yes | yes |
| group.key | (filter) | ListRow | — | `groups[].Key` → query `group` | — | yes | yes |
| totalCount / loaded | Cap | Text | — | TotalCount vs items.length | — | yes | yes |
| viewMode / grouped | UI | Segment/Check | — | local | — | yes | yes |
| filter* | Filter | Sheet | — | query · scope `supervise-road` · **no write entity** | — | yes | yes |
| signSheet | Ký nhận | Sheet | — | POST receiver-sign / clear | note/signImage/ids | yes | yes |
| rowNav | Nav | Nav | — | local → tk-gs-td-detail | — | yes | yes |
| guest* | Guest | Empty+CTA | — | local auth | — | yes | yes |

§B path **khớp** `giam-sat-tk-gs-td-bff-endpoints.md` — **không** invent resource · **không** primary `journal-lines` · **không** omit `patrolType`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Check-in page (road journal) | `GET patrol/check-ins?patrolType=Tuần đường&pageSize=500` | Patrol seed road | Invent tk-gs-td controller · pageSize 20 only |
| Org groups | Summary on same GET | — | Invent group API |
| File thumb | FileService ids | attachments | invent photo URL |
| Sign | POST receiver-sign | — | invent alternate path · skip SA GAP |

## §D — Map / vẽ (`packKind=list`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** trên slug — **≠** `giam-sat-ban-do` embed |
| Tools | Signature pad trên sheet only |
| Save | receiver-sign only · **không** map geometry |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Items / Summary | DB Patrol (road) | field check-in siblings write | GET multi-page refresh | journal |
| Receiver* | CheckIn | reviewer on sheet | POST sign/clear | review label / bubbles |
| Filter session | phoneListFilterSession `supervise-road` | user | — | sheet/chip |
| viewMode / grouped | local | user | — | seg / checkbox |
| Guest | token | user | — | gate |
| Offline / fail | — | network | — | error + Retry · **cấm** fake |

`progress: none` lifecycle entity trên list — refresh + receiver-sign · **cấm** POST check-in mới.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «rows = check-ins tuần đường bulk thật» · ≠ road list+map · ≠ inspect · ≠ nhat-ky · cite sign GAP |
| Design | control SUP-JRN-* · dual chrome · chat/card · sign sheet · title road |
| SA | giữ check-ins + type road · **xác nhận/ bổ sung** receiver-sign BE · **cấm invent** slug API |
| Dev iOS+Android | cùng §B · prefix mobile-bff · pageSize 500 · lock type |

## § Cấm

- Mock / hardcode rows khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `giam-sat-tk-gs-td` API · ERP.* · mfeStdUrl · WebView  
- Primary bind journal-lines / attendance-logs · omit patrolType · gộp map/road-list · FilterBar export  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Giả signed khi POST fail  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T08:40:17.000Z |
| versionGate | ok |
| taskId | `task_d04d1100` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
