# Design — giam-sat (mobile list · Giám sát tuần đường)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_cae8d166`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `giam-sat` |
| Title | [Mobile] Giám sát tuần đường |
| Role | `design` |
| thisAction | List only · GET `patrol/check-ins` · summary · rich cards · filter sheet live · **không** POST |
| parent | Home / Field / Cuc `?group&from&to` |
| kit_missing_confirm | **implement_kit** · `LinmTopBar` · `LinmSegment` · `LinmRichCheckinCard` · SummaryCell · filter sheet Modal · Empty/Error · load-more Ghost · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/ios/index.html#sc-giam-sat` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/ui/prototype/android/index.html#sc-giam-sat` |
| reviewUrl states | `?empty=1` · `?error=1` · `?guest=1` · `?filter=1` · `?offline=1` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · peer web `SuperviseListPage` · zones `SUP-01…10` · `#sc-giam-sat` |
| formPattern | N/A CRUD · owner **filter sheet** live |
| analyHash | `sha256:giam-sat-control-hint-20261120` |
| realDataHash | `sha256:giam-sat-real-data-20261120` |
| updatedAt | `2026-11-20T03:45:00.000Z` |
| taskId | `task_cae8d166` |
| skillId | `agent-design-mobile` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `1` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/giam-sat.md` · peer `web-rmms-supervise.md` |
| DEM | **N/A** · zones web `SUP-01…10` · native `#sc-giam-sat` / `DES-MOB-SUP` |
| CH | `_data-analy/giam-sat-control-hint.md` · contentHash `sha256:giam-sat-control-hint-20261120` |
| RD | `_data-analy/giam-sat-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-AUTH…AC-PEER · `handoff/po-compact.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| Peer cite | `specs/supervise/ui/prototype/{ios,android}` chrome only · **≠** primary attendance-logs |

### § Delta Current vs New (`new_page`)

| ID | Current | New (this task) |
|----|---------|-----------------|
| GAP-MOB-GS-NAV-01 | stub / legacy `supervise` attendance | Dual list `/giam-sat` · BY-URL |
| GAP-MOB-GS-SCR-01 | Web SUP-* | Design pack dual + reviewUrl |
| GAP-MOB-GS-API-01 | Web GET check-ins | Native Mobile.Bff · **≠** attendance-logs |
| GAP-MOB-GS-FLT-01 | Filter sheet live | search·route·from/to · chip · **cấm** toast giả |
| GAP-MOB-GS-SUM-01 | Summary Khu/VP/Phòng | bind `Summary` + `group=` |
| GAP-MOB-GS-MAP-01 | Seg map | push `/giam-sat/ban-do` · reset seg |
| GAP-MOB-GS-DTL-01 | Card detail | cite `giam-sat-detail` pending_confirm |
| GAP-MOB-GS-CTX-01 | CTX missing | closed (PO) |

## 1. Pattern

| | |
|--|--|
| Surface | Push list · TopBar back+title+Lọc · segment list/map · chip · summary 3-col · paged rich cards · filter sheet |
| FormMode | none · RO list |
| Filter | sheet `DES-MOB-SUP-FILTER` · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Entry | Home / Field / Cuc · deep-link seed |
| Out | POST check-in · invent API · ERP.* · Excel · mfeStdUrl · embed map · attendance primary · fake cards |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-SUP` `SUP-01` `#sc-giam-sat` | Giám sát tuần đường | list owner |
| `DES-MOB-SUP-NAV` | TopBar | back · Lọc |
| `DES-MOB-SUP-SEG` `SUP-03`/`SUP-08` | Segment | list on · map → ban-do |
| `DES-MOB-SUP-FILTER` `SUP-02` | Sheet Lọc | search·route·from/to · Apply/Today/Clear |
| `DES-MOB-SUP-FILTER-CHIP` | Chip | applied summary |
| `DES-MOB-SUP-SUM` `SUP-09`/`SUP-10` | Summary | Khu·VP·Phòng + group |
| `DES-MOB-SUP-LIST` `SUP-04` | Cards | RichCard · load-more |
| `DES-MOB-SUP-EMPTY` `SUP-07` | Empty/Error/Guest | Retry · Đăng nhập |

### IA lock

```
Home/Field/Cuc → /giam-sat · #sc-giam-sat
  appear → GET patrol/check-ins page 1 · bind Summary + cards
  ?group&from&to → seed filter session · reload
  Lọc → open SUP-02 · Apply/Today/Clear → live GET · chip · dismiss
  expand summary → group names · tap → group= toggle · refresh
  segMap → push /giam-sat/ban-do · reset segList · cấm toast
  tap card → push /giam-sat/:id (+ sessionId) · cite detail
  load-more → page++ append when HasMore
  guest → Empty + Đăng nhập → /dang-nhap
  empty/error/offline → Empty/Error + Retry · cấm fake cards
```

**Cấm** typed CRUD · invent `giam-sat` API · ERP.* · export · POST · embed map · primary attendance-logs · toast giả filter/map · mfeStdUrl · WebView-as-app · re-scan demo.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Giám sát tuần đường | `LinmTopBar` | SUP-01 · lookup `supervise.title` |
| navBack | Back / Trang Chủ | TopBar leading | pop |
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

`GET mobile-bff/api/v1/patrol/check-ins?search&route&from&to&group&page&pageSize` · Items + Summary · **cấm** invent · **cấm** attendance-logs primary · **không** POST.

## 6. Peers

| Peer | Role |
|------|------|
| `giam-sat-ban-do` | cite · segMap push |
| `giam-sat-detail` | pending_confirm · card nav |
| `dang-nhap` | guest CTA |
| legacy `supervise` | **cấm** overwrite / primary |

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
| generatedAt | 2026-11-20T03:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-design-20261120 |
| priorAnalyHash | sha256:giam-sat-control-hint-20261120 |
| status | confirmed |
| taskId | task_cae8d166 |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
