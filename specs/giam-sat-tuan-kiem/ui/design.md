# Design — giam-sat-tuan-kiem (mobile list · Giám sát tuần kiểm)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_3b2fa813`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `giam-sat-tuan-kiem` |
| Title | [Mobile] Giám sát tuần kiểm |
| Role | `design` |
| thisAction | List only · GET `patrol/check-ins?patrolType=Tuần kiểm` · filterScope `supervise-inspect` · summary · rich cards · filter sheet live · **không** POST |
| parent | Home tile `superviseInspect` / Field / Cuc / roleEntry back |
| kit_missing_confirm | **implement_kit** · `LinmTopBar` · `LinmSegment` · `LinmRichCheckinCard` · SummaryCell · filter sheet Modal · Empty/Error · load-more Ghost · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/ios/index.html#sc-giam-sat-tuan-kiem` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/ui/prototype/android/index.html#sc-giam-sat-tuan-kiem` |
| reviewUrl states | `?empty=1` · `?error=1` · `?guest=1` · `?filter=1` · `?offline=1` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · peer web `SuperviseInspectPage` / `SuperviseListPage` · zones `SUP-01…10` · `#sc-giam-sat-tuan-kiem` |
| formPattern | N/A CRUD · owner **filter sheet** live · `patrolType` locked |
| analyHash | `sha256:giam-sat-tuan-kiem-control-hint-20261120` |
| realDataHash | `sha256:giam-sat-tuan-kiem-real-data-20261120` |
| updatedAt | `2026-11-20T07:13:20.000Z` |
| taskId | `task_3b2fa813` |
| skillId | `agent-design-mobile` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `1` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/giam-sat-tuan-kiem.md` · peer `web-rmms-supervise.md` · `giam-sat.md` |
| DEM | **N/A** · zones web `SUP-01…10` · native `#sc-giam-sat-tuan-kiem` / `DES-MOB-SUP` |
| CH | `_data-analy/giam-sat-tuan-kiem-control-hint.md` · contentHash `sha256:giam-sat-tuan-kiem-control-hint-20261120` |
| RD | `_data-analy/giam-sat-tuan-kiem-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-AUTH…AC-LEAVE · `handoff/po-compact.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| Peer cite | `giam-sat` / `giam-sat-tuan-duong` chrome+API reuse · **≠** overwrite · **≠** root empty type · **≠** hub `tuan-kiem` |

### § Delta Current vs New (`new_page`)

| ID | Current | New (this task) |
|----|---------|-----------------|
| GAP-MOB-GSTK-NAV-01 | stub / home tile | Dual route `/giam-sat/tuan-kiem` · STD VN |
| GAP-MOB-GSTK-SCR-01 | Web SuperviseInspectPage | Design pack dual + reviewUrl |
| GAP-MOB-GSTK-API-01 | Web GET + `patrolType=Tuần kiểm` | Native Mobile.Bff · **≠** attendance · **≠** root empty · **≠** road |
| GAP-MOB-GSTK-FLT-01 | filterScope `supervise-inspect` | Server query · chip · **≠** root/`supervise-road` session |
| GAP-MOB-GSTK-SUM-01 | Summary Khu/VP/Phòng + group | bind `Summary` · `group=` |
| GAP-MOB-GSTK-MAP-01 | Seg map → ban-do | push sibling · **cấm** toast/embed |
| GAP-MOB-GSTK-DTL-01 | Card → `/giam-sat/:id` | cite `giam-sat-detail` pending_confirm |
| GAP-MOB-GSTK-PEER-01 | peer packs | reuse chrome · **không** overwrite |

## 1. Pattern

| | |
|--|--|
| Surface | Push list · TopBar back+title+Lọc · segment list/map · chip · summary 3-col · paged rich cards · filter sheet |
| FormMode | none · RO list |
| Filter | sheet `DES-MOB-SUP-FILTER` · scope `supervise-inspect` · **export: none** |
| Lock | `patrolType=Tuần kiểm` always · **cấm** UI đổi / omit |
| Frame | iOS 390×844 · Android 412×915 |
| Entry | Home `superviseInspect` / Field / Cuc · deep-link seed `?group&from&to` |
| Out | POST check-in · invent API · ERP.* · Excel · mfeStdUrl · embed map · attendance primary · fake cards · reuse root/`supervise-road` filter session · hub `tuan-kiem` gộp slug |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-SUP` `SUP-01` `#sc-giam-sat-tuan-kiem` | Giám sát tuần kiểm | list owner · BY-URL `/giam-sat/tuan-kiem` |
| `DES-MOB-SUP-NAV` | TopBar | back · Lọc · title lookup `supervise.title.inspect` |
| `DES-MOB-SUP-SEG` `SUP-03`/`SUP-08` | Segment | list on · map → ban-do |
| `DES-MOB-SUP-FILTER` `SUP-02` | Sheet Lọc | search·route·from/to · Apply/Today/Clear · scope inspect |
| `DES-MOB-SUP-FILTER-CHIP` | Chip | applied summary |
| `DES-MOB-SUP-SUM` `SUP-09`/`SUP-10` | Summary | Khu·VP·Phòng + group |
| `DES-MOB-SUP-LIST` `SUP-04` | Cards | RichCard · load-more · type locked |
| `DES-MOB-SUP-EMPTY` `SUP-07` | Empty/Error/Guest | Retry · Đăng nhập |

### IA lock

```
Home/Field/Cuc → /giam-sat/tuan-kiem · #sc-giam-sat-tuan-kiem
  appear → GET patrol/check-ins page 1 · patrolType=Tuần kiểm · bind Summary + cards
  ?group&from&to → seed filter session supervise-inspect · reload
  Lọc → open SUP-02 · Apply/Today/Clear → live GET · chip · dismiss
  expand summary → group names · tap → group= toggle · refresh
  segMap → push /giam-sat/ban-do · reset segList · cấm toast
  tap card → push /giam-sat/:id (+ sessionId) · cite detail
  load-more → page++ append when HasMore
  guest → Empty + Đăng nhập → /dang-nhap
  empty/error/offline → Empty/Error + Retry · cấm fake cards
```

**Cấm** typed CRUD · invent `giam-sat-tuan-kiem` API · ERP.* · export · POST · embed map · primary attendance-logs · omit `patrolType` · reuse root `supervise` / `supervise-road` filter session · toast giả filter/map · mfeStdUrl · WebView-as-app · re-scan demo · gộp hub `tuan-kiem` / journal `giam-sat-tk-gs-td`.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Giám sát tuần kiểm | `LinmTopBar` | SUP-01 · `supervise.title.inspect` |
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
| patrolType | Tuần kiểm | Hidden lock | always on query |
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

`GET mobile-bff/api/v1/patrol/check-ins?patrolType=Tuần kiểm&search&route&from&to&group&page&pageSize` · Items + Summary · filterScope `supervise-inspect` · **cấm** invent · **cấm** attendance-logs primary · **cấm** omit type · **không** POST.

## 6. Peers

| Peer | Role |
|------|------|
| `giam-sat` | cite chrome+API · **≠** overwrite · empty type root |
| `giam-sat-tuan-duong` | cite peer road · separate type |
| `giam-sat-ban-do` | cite · segMap push |
| `giam-sat-detail` | pending_confirm · card nav |
| `tuan-kiem` | cite hub · **cấm** gộp slug |
| `giam-sat-tk-gs-td` | cite journal · **cấm** gộp slug |
| `dang-nhap` | guest CTA |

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
| generatedAt | 2026-11-20T07:13:20.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tuan-kiem-design-20261120 |
| priorAnalyHash | sha256:giam-sat-tuan-kiem-control-hint-20261120 |
| status | confirmed |
| taskId | task_3b2fa813 |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
