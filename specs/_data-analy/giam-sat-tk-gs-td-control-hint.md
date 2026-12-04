# Control hint — giam-sat-tk-gs-td (list · `/giam-sat/tk-gs-td`)

| | |
|---|---|
| feature | `giam-sat-tk-gs-td` |
| title | Giám sát tuần đường (journal TK/GS TD) |
| kind | `list` |
| packKind đề xuất | `list` (multi-page road check-ins · chat/card · receiver-sign · **≠** paged road list+map · **≠** typed Kind A–G · **≠** `nhat-ky`) |
| changeScope | `new_page` (native greenfield · web `SuperviseRoadJournalPage` SSOT · BY-URL list) |
| status | **done** |
| taskId | `task_d04d1100` |
| autoApprove | `ON` |
| demo | **N/A** · zones web SUP-JRN-* · `SuperviseRoadJournalPage` |
| ctx | `docs/context/features/giam-sat-tk-gs-td.md` · peer `giam-sat-tuan-duong.md` · `giam-sat.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsSupervise/SuperviseRoadJournalPage.tsx` |
| webRoute | `/giam-sat/tk-gs-td` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `giam-sat-tk-gs-td` · list |
| urlMap | `URL-MAP.md` · `SuperviseRoadJournalPage` · `GET /patrol/check-ins` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T08:40:17.000Z` |
| thisAction | **Journal Giám sát tuần đường** only · multi-page GET `patrol/check-ins?patrolType=Tuần đường` (pageSize 500 · ≤3 pages · sort=asc · ±from/to/group) · filterScope `supervise-road` · chat/card · group person · summary · sign sheet · row → `/giam-sat/tk-gs-td/:id` · **không** map seg · **không** POST check-in mới |
| parent | Home SuperviseHomeCard (road) / Field / Cuc / roleEntry back |
| peer | `giam-sat-tuan-duong` (list+map) · `giam-sat` · `giam-sat-tuan-kiem` · `giam-sat-tk-gs-td-detail` · `nhat-ky` — **không** overwrite |

**Cấm:** invent `api/v1/giam-sat-tk-gs-td` · ERP.* · Domains/Master · mfeStdUrl · typed CRUD new_page · ship mock rows · toast giả filter · gộp road list+map / inspect / nhat-ky vào slug · Excel/export · bind `attendance-logs` / `journal-lines` primary · omit `patrolType=Tuần đường` · pageSize 20 như list road.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`giam-sat-tk-gs-td-bff-endpoints.md`](giam-sat-tk-gs-td-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`giam-sat-tk-gs-td-real-data.md`](giam-sat-tk-gs-td-real-data.md) | 6b bind §A–§F |
| [`giam-sat-tk-gs-td-action-tree.md`](giam-sat-tk-gs-td-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List owner | `SUP-JRN-01` · `/giam-sat/tk-gs-td` | title «Giám sát tuần đường» · `supervise.title.road` |
| 2 | View seg | `SUP-JRN-03` | chat «Dòng thời gian» · card «Danh sách» |
| 3 | Group person | `SUP-JRN-04` | checkbox · client sort by name+time |
| — | Filter sheet | `SUP-JRN-02` · scope `supervise-road` | from/to · Apply/Today · **live** · web **không** search/route |
| — | Chip row | `SUP-JRN-05` | from–to · optional group name |
| — | Summary | `SUP-JRN-06` | Khu · VP · Phòng + `?group=` |
| — | Rows | `SUP-JRN-07` | chat bubbles / road cards · review CTA |
| — | Empty / error / cap | `SUP-JRN-08` | live · Retry · cap hint |
| — | Sign sheet | `SUP-JRN-09` | note + pad · batch sign |
| — | Toolbar export | `export: none` | pack list · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX + live API) | Surface |
|----|------------------------|----------------------|---------|
| GAP-MOB-GSTJ-NAV-01 | native stub / home tile | Dual route `/giam-sat/tk-gs-td` · STD VN | entry |
| GAP-MOB-GSTJ-SCR-01 | Web SuperviseRoadJournalPage | Dual Design pack + reviewUrl | screen |
| GAP-MOB-GSTJ-API-01 | Web multi-page check-ins + type road · pageSize 500 | Native cùng Mobile.Bff · **≠** attendance-logs · **≠** journal-lines primary · **≠** pageSize 20 road list | data |
| GAP-MOB-GSTJ-FLT-01 | filterScope `supervise-road` from/to | Server query · chip · **cấm** toast giả | filter |
| GAP-MOB-GSTJ-VIEW-01 | chat ↔ card · group person | Native parity · **≠** list↔map | view |
| GAP-MOB-GSTJ-SUM-01 | Summary + group | Bind `Summary` · toggle `group=` | summary |
| GAP-MOB-GSTJ-SIGN-01 | receiver-sign / clear | Sheet · SA verify BE · **cấm invent** path khác web | write |
| GAP-MOB-GSTJ-DTL-01 | Row → `/giam-sat/tk-gs-td/:lineId` | enqueue/cite `giam-sat-tk-gs-td-detail` · **≠** `giam-sat-detail` | nav |
| GAP-MOB-GSTJ-PEER-01 | peer road list / inspect / root | **reuse** API type · **không** overwrite peer packs | share |

**OUT:** invent controller · ERP.* · mfeStdUrl · POST check-in mới · export · gộp `giam-sat-tuan-duong` map vào slug · primary `journal-lines`.

## UI control — như thế nào

Màn journal = TopBar title road + filter · view seg chat/card · group person · chip + summary · bulk rows từ GET check-ins type road · review/sign sheet · guest → login · empty/error/cap live · **không** map · **không** POST check-in mới.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | NavTitle | `LinmTopBar` | «Giám sát tuần đường» · `supervise.title.road` |
| navBack | Back | TopBar leading | pop roleEntry / home |
| navFilter | Text+icon | TopBar trailing | open `SUP-JRN-02` · a11y filter |
| viewChat / viewCard | Segment | `LinmSegment` | chat vs card |
| groupPerson | Checkbox | toggle | client group sort |
| filterFrom / filterTo | DateField pair | sheet | → `from`+`to` ICT |
| filterToday / filterApply | TextButton / Primary | sheet | settle · dismiss · reload |
| chipRow | Chip | chip bar | from–to · group name |
| summaryKhu/Vp/Phong | SummaryCell | 3 cols | `Summary.*.groupCount` |
| groupRow | ListRow toggle | name list | set/clear `group=` |
| rowChat / rowCard | Thread / RichCard | journal row | bind §B · tap detail |
| reviewBtn | TextButton | inline | open `SUP-JRN-09` |
| signNote / signPad | TextArea + Pad | sheet | required for save |
| signSave / signClear / signRemove | Primary / Ghost | sheet | POST sign / clear pad / clear API (ADMIN) |
| capHint | Text muted | footer | when total > loaded |
| empty / error / retry | Empty / Error | chrome | **cấm** fake rows |
| export / typed CRUD / map seg | — | **OUT** | — |
| patrolType | Hidden lock | query | always `Tuần đường` |

## Fields (`SUP-JRN-07` rows — dual copy via lookup)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | * | lookup road | |
| personHead | (họ tên) | Text | | UserDisplayName / UserName | khi grouped |
| khu / vanPhong / phong | Khu · VP · Phòng | Text | | card org fields | fallback «—» |
| planned / actual | Tuyến dự kiến / thực tế | Text | | SessionRoute* / chainage | RoadCheckInFacts |
| weather / issue / handling | Thời tiết · Sự cố · Xử lý | Text | | card helpers | |
| content | Nội dung | Text | | Content | |
| checkInAt | Thời điểm | Text muted | * | CreatedAt | ICT |
| receiver* | Nhận xét / ký | Text+Img | | receiverNote/Sign* | khi signed |
| reviewLabel | Nhận xét / Đã nhận xét | Button | | signed state | |
| emptyTitle | (empty) | Empty | | 0 items | live |
| capHint | (cap) | Text | | total > items | |

## Tech factors

| Factor | List `giam-sat-tk-gs-td` | Note |
|--------|--------------------------|------|
| GPS | RO on row/detail | **cấm** capture trên list |
| camera / pad | sign pad write · thumb RO | photos from check-in · pad = receiver |
| offline | list mở · empty/error | **cấm** demoItems ship |
| map | **none** trên slug | ≠ `giam-sat-tuan-duong` / ban-do |
| token | Keychain / Encrypted | Bearer BFF |
| filter | from/to/group server · scope `supervise-road` | web share road session |
| patrolType | locked `Tuần đường` | pageSize **500** · multi-page · sort asc |
| export | **none** | **cấm invent** |
| sign | POST receiver-sign | SA verify BE · ADMIN clear |

## Hành vi

1. Guest → empty + login CTA.  
2. Appear → multi-page GET check-ins type road · summary.  
3. Filter from/to live · write phoneListFilter `supervise-road`.  
4. View chat/card · optional group person client.  
5. Summary drill `group=` reload.  
6. Row tap → detail sibling · review → sign sheet · save/clear.  
7. Cap hint nếu cắt bớt · Retry on error · **cấm** fake.

## Cấm

- Invent API / ERP.* / mfeStdUrl / WebView-as-app  
- Primary `journal-lines` / `attendance-logs` trên owner  
- pageSize 20 + load-more như `giam-sat-tuan-duong` (journal = bulk 500)  
- Segment bản đồ / gộp road list pack  
- Export toolbar · typed CRUD · omit patrolType  
- Fake rows · toast giả filter  

## Version meta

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
| ctxHash | N/A-demo · CTX created this turn |
| skipOverwrite | false |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
