# Design — giam-sat-tuan-duong (mobile list · Giám sát tuần đường)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_eab2c4bd`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `giam-sat-tuan-duong` |
| Title | [Mobile] Giám sát tuần đường |
| Role | `design` |
| thisAction | List only · GET `patrol/check-ins?patrolType=Tuần đường` · filterScope `supervise-road` · summary · rich cards · filter sheet live · **không** POST |
| parent | Home tile `superviseRoad` / Field / Cuc / roleEntry back |
| kit_missing_confirm | **implement_kit** · `LinmTopBar` · `LinmSegment` · `LinmRichCheckinCard` · SummaryCell · filter sheet Modal · Empty/Error · load-more Ghost · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/ios/index.html#sc-giam-sat-tuan-duong` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/android/index.html#sc-giam-sat-tuan-duong` |
| reviewUrl states | `?empty=1` · `?error=1` · `?guest=1` · `?filter=1` · `?offline=1` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · peer web `SuperviseRoadPage` / `SuperviseListPage` · zones `SUP-01…10` · `#sc-giam-sat-tuan-duong` |
| formPattern | N/A CRUD · owner **filter sheet** live · `patrolType` locked |
| analyHash | `sha256:giam-sat-tuan-duong-control-hint-20261120` |
| realDataHash | `sha256:giam-sat-tuan-duong-real-data-20261120` |
| updatedAt | `2026-11-20T05:30:00.000Z` |
| taskId | `task_eab2c4bd` |
| skillId | `agent-design-mobile` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `1` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/giam-sat-tuan-duong.md` · peer `web-rmms-supervise.md` · `giam-sat.md` |
| DEM | **N/A** · zones web `SUP-01…10` · native `#sc-giam-sat-tuan-duong` / `DES-MOB-SUP` |
| CH | `_data-analy/giam-sat-tuan-duong-control-hint.md` · contentHash `sha256:giam-sat-tuan-duong-control-hint-20261120` |
| RD | `_data-analy/giam-sat-tuan-duong-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-AUTH…AC-LEAVE · `handoff/po-compact.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| Peer cite | `giam-sat` / `giam-sat-tuan-kiem` chrome+API reuse · **≠** overwrite · **≠** root empty type |

### § Delta Current vs New (`new_page`)

| ID | Current | New (this task) |
|----|---------|-----------------|
| GAP-MOB-GSTD-NAV-01 | stub / home tile | Dual route `/giam-sat/tuan-duong` · STD VN |
| GAP-MOB-GSTD-SCR-01 | Web SuperviseRoadPage | Design pack dual + reviewUrl |
| GAP-MOB-GSTD-API-01 | Web GET + `patrolType=Tuần đường` | Native Mobile.Bff · **≠** attendance · **≠** root empty |
| GAP-MOB-GSTD-FLT-01 | filterScope `supervise-road` | Server query · chip · **≠** root `supervise` session |
| GAP-MOB-GSTD-SUM-01 | Summary Khu/VP/Phòng + group | bind `Summary` · `group=` |
| GAP-MOB-GSTD-MAP-01 | Seg map → ban-do | push sibling · **cấm** toast/embed |
| GAP-MOB-GSTD-DTL-01 | Card → `/giam-sat/:id` | cite `giam-sat-detail` pending_confirm |
| GAP-MOB-GSTD-PEER-01 | peer packs | reuse chrome · **không** overwrite |

## 1. Pattern

| | |
|--|--|
| Surface | Push list · TopBar back+title+Lọc · segment list/map · chip · summary 3-col · paged rich cards · filter sheet |
| FormMode | none · RO list |
| Filter | sheet `DES-MOB-SUP-FILTER` · scope `supervise-road` · **export: none** |
| Lock | `patrolType=Tuần đường` always · **cấm** UI đổi / omit |
| Frame | iOS 390×844 · Android 412×915 |
| Entry | Home `superviseRoad` / Field / Cuc · deep-link seed `?group&from&to` |
| Out | POST check-in · invent API · ERP.* · Excel · mfeStdUrl · embed map · attendance primary · fake cards · reuse root filter session |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-SUP` `SUP-01` `#sc-giam-sat-tuan-duong` | Giám sát tuần đường | list owner · BY-URL `/giam-sat/tuan-duong` |
| `DES-MOB-SUP-NAV` | TopBar | back · Lọc · title lookup `supervise.title.road` |
| `DES-MOB-SUP-SEG` `SUP-03`/`SUP-08` | Segment | list on · map → ban-do |
| `DES-MOB-SUP-FILTER` `SUP-02` | Sheet Lọc | search·route·from/to · Apply/Today/Clear · scope road |
| `DES-MOB-SUP-FILTER-CHIP` | Chip | applied summary |
| `DES-MOB-SUP-SUM` `SUP-09`/`SUP-10` | Summary | Khu·VP·Phòng + group |
| `DES-MOB-SUP-LIST` `SUP-04` | Cards | RichCard · load-more · type locked |
| `DES-MOB-SUP-EMPTY` `SUP-07` | Empty/Error/Guest | Retry · Đăng nhập |

### IA lock

```
Home/Field/Cuc → /giam-sat/tuan-duong · #sc-giam-sat-tuan-duong
  appear → GET patrol/check-ins page 1 · patrolType=Tuần đường · bind Summary + cards
  ?group&from&to → seed filter session supervise-road · reload
  Lọc → open SUP-02 · Apply/Today/Clear → live GET · chip · dismiss
  expand summary → group names · tap → group= toggle · refresh
  segMap → push /giam-sat/ban-do · reset segList · cấm toast
  tap card → push /giam-sat/:id (+ sessionId) · cite detail
  load-more → page++ append when HasMore
  guest → Empty + Đăng nhập → /dang-nhap
  empty/error/offline → Empty/Error + Retry · cấm fake cards
```

**Cấm** typed CRUD · invent `giam-sat-tuan-duong` API · ERP.* · export · POST · embed map · primary attendance-logs · omit `patrolType` · reuse root `supervise` filter session · toast giả filter/map · mfeStdUrl · WebView-as-app · re-scan demo · gộp journal `giam-sat-tk-gs-td`.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Giám sát tuần đường | `LinmTopBar` | SUP-01 · `supervise.title.road` |
| navBack | Back / Trang Chủ | TopBar leading | pop roleEntry / home |
| navFilter | Lọc | Text+icon trailing | open sheet |
| segList | Danh sách điểm tuần | `LinmSegment` idx 0 | owner |
| segMap | Bản đồ | idx 1 | → `/giam-sat/ban-do` |
| filterSearch | Tìm kiếm | SearchField sheet | query `search` |
| filterRoute | Tuyến | Text/Select sheet | query `route` |
| filterFrom / filterTo | Từ / Đến | DateField pair | ICT yyyy-MM-dd |
| filterToday | Hôm nay | TextButton | settle today |
| filterApply / filterClear | Áp dụng / Xóa lọc | Primary / Ghost | dismiss · reload |
| chipRow | (applied) | Chip | when filter set |
| summaryKhu/Vp/Phong | Khu · VP · Phòng | SummaryCell | `Summary.*.groupCount` |
| groupRow | (name) | ListRow toggle | `group=` |
| cardTitle | Họ tên | RichCard | UserDisplayName \|\| UserName |
| khu / vanPhong / phong | org lines | Text | fallback «—» |
| plannedRoute / actualChainage | Tuyến dự kiến / thực tế | Text | §B |
| weather / issue / handling | Thời tiết · Sự cố · Xử lý | Text | derived |
| content | Nội dung | Text 1-line | + xem thêm → detail |
| checkInAt | Thời điểm | Text muted | ICT |
| thumb | Ảnh | Thumb RO | PhotoLocalIds |
| loadMore | Tải thêm | Ghost | HasMore |
| patrolType | Tuần đường | Hidden lock | always on query |
| empty / error / retry / guestLogin | states | Empty/Error | **cấm** fake |

## 4. States (§E)

| state | UI |
|-------|-----|
| loading | Progress on appear / filter / retry |
| ready | summary + cards |
| filterOpen | sheet SUP-02 |
| filterApplied | chip visible |
| summaryExpanded | group names |
| empty | EmptyState · list mở |
| error / offline | Error + Retry |
| guest | Empty + Đăng nhập |
| hasMore | footer Tải thêm |

## 5. Bind (cite §B)

`GET mobile-bff/api/v1/patrol/check-ins?patrolType=Tuần đường&search&route&from&to&group&page&pageSize` · Items + Summary · filterScope `supervise-road` · **cấm** invent · **cấm** attendance-logs primary · **cấm** omit type · **không** POST.

## 6. Peers

| Peer | Role |
|------|------|
| `giam-sat` | cite chrome+API · **≠** overwrite · empty type root |
| `giam-sat-tuan-kiem` | cite peer inspect · separate type |
| `giam-sat-ban-do` | cite · segMap push |
| `giam-sat-detail` | pending_confirm · card nav |
| `giam-sat-tk-gs-td` | cite journal · **cấm** gộp slug |
| `dang-nhap` | guest CTA |
| `tuan-duong` | peer field write · **không** overwrite |

## 7. design_confirm

**approve** (autoApprove=ON) · dual prototype + design + ux-analy + html-to-native-map + compact PASS · next `/agent-sa-mobile`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T05:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-duong-design-20261120 |
| priorAnalyHash | sha256:giam-sat-tuan-duong-control-hint-20261120 |
| status | confirmed |
| taskId | task_eab2c4bd |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
