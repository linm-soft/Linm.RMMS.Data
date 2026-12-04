# Design — giam-sat-tk-gs-td (mobile list · Journal Giám sát tuần đường)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_9005489a`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `giam-sat-tk-gs-td` |
| Title | [Mobile] Giám sát tuần đường (journal TK/GS TD) |
| Role | `design` |
| thisAction | Journal only · multi-page GET `patrol/check-ins?patrolType=Tuần đường` pageSize **500** · filterScope `supervise-road` · chat↔card · group person · summary · receiver-sign sheet · row → detail · **không** map · **không** POST check-in mới |
| parent | Home SuperviseHomeCard (road) / Field / Cuc / roleEntry back |
| kit_missing_confirm | **implement_kit** · `LinmTopBar` · `LinmSegment` · ThreadBubble / `LinmRichCheckinCard` · SummaryCell · filter sheet · sign sheet (TextArea+Pad) · Empty/Error · CapHint · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/ui/prototype/android/index.html#sc-giam-sat-tk-gs-td` |
| reviewUrl states | `?empty=1` · `?error=1` · `?guest=1` · `?filter=1` · `?offline=1` · `?sign=1` · `?chat=1` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · peer web `SuperviseRoadJournalPage` · zones `SUP-JRN-01…09` · `#sc-giam-sat-tk-gs-td` |
| formPattern | RO journal + **receiver-sign sheet** · `patrolType` locked · pageSize 500 |
| analyHash | `sha256:giam-sat-tk-gs-td-control-hint-20261120` |
| realDataHash | `sha256:giam-sat-tk-gs-td-real-data-20261120` |
| updatedAt | `2026-11-20T08:50:00.000Z` |
| taskId | `task_9005489a` |
| skillId | `agent-design-mobile` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `1` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/giam-sat-tk-gs-td.md` · peer `giam-sat-tuan-duong.md` · `giam-sat.md` |
| DEM | **N/A** · zones web `SUP-JRN-01…09` · native `#sc-giam-sat-tk-gs-td` |
| CH | `_data-analy/giam-sat-tk-gs-td-control-hint.md` · contentHash `sha256:giam-sat-tk-gs-td-control-hint-20261120` |
| RD | `_data-analy/giam-sat-tk-gs-td-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-AUTH…AC-LEAVE · `handoff/po-compact.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| Peer cite | `giam-sat-tuan-duong` (list+map ≠ journal) · `giam-sat` · `giam-sat-tuan-kiem` · `nhat-ky` · `giam-sat-tk-gs-td-detail` pending_confirm |

### § Delta Current vs New (`new_page`)

| ID | Current | New (this task) |
|----|---------|-----------------|
| GAP-MOB-GSTJ-NAV-01 | stub / home tile | Dual route `/giam-sat/tk-gs-td` · STD VN |
| GAP-MOB-GSTJ-SCR-01 | Web SuperviseRoadJournalPage | Design pack dual + reviewUrl |
| GAP-MOB-GSTJ-API-01 | Web multi-page check-ins + type road · pageSize 500 | Native Mobile.Bff · **≠** attendance · **≠** journal-lines primary · **≠** pageSize 20 |
| GAP-MOB-GSTJ-FLT-01 | filterScope `supervise-road` from/to | Server query · chip · **cấm** toast giả · **không** search/route |
| GAP-MOB-GSTJ-VIEW-01 | chat ↔ card · group person | Native parity · **≠** list↔map |
| GAP-MOB-GSTJ-SUM-01 | Summary + group | bind `Summary` · `group=` |
| GAP-MOB-GSTJ-SIGN-01 | receiver-sign / clear | Sheet · SA verify BE · **cấm invent** path |
| GAP-MOB-GSTJ-DTL-01 | Row → `/giam-sat/tk-gs-td/:lineId` | enqueue/cite detail · **≠** `giam-sat-detail` |
| GAP-MOB-GSTJ-PEER-01 | peer road/inspect/root | reuse API type · **không** overwrite |

## 1. Pattern

| | |
|--|--|
| Surface | Push journal · TopBar back+title+Lọc · view seg chat/card · group person · chip · summary · bulk rows · review/sign sheet · cap hint |
| FormMode | RO list + sign sheet write |
| Filter | sheet `DES-MOB-JRN-FILTER` · scope `supervise-road` · from/to only · **export: none** |
| Lock | `patrolType=Tuần đường` always · pageSize **500** · multi-page ≤3 · sort=asc · **cấm** UI đổi / omit |
| Frame | iOS 390×844 · Android 412×915 |
| Entry | Home road journal tile / Field / Cuc · deep-link `?from&to&grouped` |
| Out | map seg · POST check-in mới · invent API · ERP.* · Excel · mfeStdUrl · pageSize 20 load-more · primary journal-lines · fake rows · toast giả filter · gộp road list+map / inspect / nhat-ky |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-JRN` `SUP-JRN-01` `#sc-giam-sat-tk-gs-td` | Giám sát tuần đường | journal owner · BY-URL `/giam-sat/tk-gs-td` |
| `DES-MOB-JRN-NAV` | TopBar | back · Lọc · title lookup `supervise.title.road` |
| `DES-MOB-JRN-VIEW` `SUP-JRN-03` | Segment | «Dòng thời gian» / «Danh sách» · **≠** map |
| `DES-MOB-JRN-GROUP` `SUP-JRN-04` | Group person | checkbox client sort |
| `DES-MOB-JRN-FILTER` `SUP-JRN-02` | Sheet Lọc | from/to · Apply/Today · scope supervise-road |
| `DES-MOB-JRN-CHIP` `SUP-JRN-05` | Chip | from–to · optional group |
| `DES-MOB-JRN-SUM` `SUP-JRN-06` | Summary | Khu·VP·Phòng + group drill |
| `DES-MOB-JRN-ROWS` `SUP-JRN-07` | Rows | Thread / Card · review CTA · tap detail |
| `DES-MOB-JRN-EMPTY` `SUP-JRN-08` | Empty/Error/Cap/Guest | Retry · Login · cap hint |
| `DES-MOB-JRN-SIGN` `SUP-JRN-09` | Sign sheet | note + pad · Save / Clear pad / Clear API |

### IA lock

```
Home/Field/Cuc → /giam-sat/tk-gs-td · #sc-giam-sat-tk-gs-td
  appear → multi-page GET check-ins · patrolType=Tuần đường · pageSize 500 · Summary + rows
  ?from&to&grouped → seed filter session supervise-road · reload
  Lọc → open SUP-JRN-02 · Apply/Today → live GET · chip · dismiss · cấm toast giả
  viewChat ↔ viewCard · groupPerson client sort
  summary expand → group= toggle · refresh
  row tap → /giam-sat/tk-gs-td/:id · cite giam-sat-tk-gs-td-detail
  review → SUP-JRN-09 · POST receiver-sign / clear (SA GAP)
  cap when total > loaded · guest → Đăng nhập · empty/error → Retry · cấm fake
```

**Cấm** map seg · typed CRUD · invent API · ERP.* · export · POST check-in mới · primary journal-lines · omit patrolType · pageSize 20 · toast giả filter · mfeStdUrl · WebView-as-app · re-scan demo · gộp `giam-sat-tuan-duong` / inspect / nhat-ky · invent alternate sign path.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Giám sát tuần đường | `LinmTopBar` | SUP-JRN-01 · `supervise.title.road` |
| navBack | Back / Trang Chủ | TopBar leading | pop roleEntry / home |
| navFilter | Lọc | Text+icon trailing | open sheet |
| viewChat | Dòng thời gian | `LinmSegment` idx 0 | default |
| viewCard | Danh sách | idx 1 | **≠** map |
| groupPerson | Group theo nhân sự | Checkbox | client sort name+time |
| filterFrom / filterTo | Từ / Đến | DateField pair | ICT · **không** search/route |
| filterToday / filterApply | Hôm nay / Áp dụng | TextButton / Primary | settle · dismiss · reload |
| chipRow | (applied) | Chip | from–to · group |
| summaryKhu/Vp/Phong | Khu · VP · Phòng | SummaryCell | `Summary.*.groupCount` |
| groupRow | (name) | ListRow toggle | `group=` |
| personHead | Họ tên | Text | khi grouped |
| rowChat / rowCard | Điểm tuần | Thread / RichCard | §B · tap detail |
| khu / vanPhong / phong | org | Text | fallback «—» |
| plannedRoute / actualChainage | Tuyến dự kiến / thực tế | Text | §B |
| weather / issue / handling | Thời tiết · Sự cố · Xử lý | Text | derived |
| content | Nội dung | Text | |
| checkInAt | Thời điểm | Text muted | ICT |
| receiver* | Nhận xét / ký | Text+Img | khi signed |
| reviewBtn | Nhận xét / Đã nhận xét | TextButton | open sign sheet |
| signNote / signPad | Ghi chú / Chữ ký | TextArea + Pad | required save |
| signSave / signClear / signRemove | Lưu / Xóa pad / Xóa chữ ký | Primary / Ghost | POST / clear pad / clear API ADMIN |
| capHint | (cap) | Text muted | total > loaded |
| empty / error / retry / guestLogin | states | Empty/Error | **cấm** fake |
| patrolType | Tuần đường | Hidden lock | always · pageSize 500 |
| export / map | — | — | **none** |

## 4. States (§E)

| state | UI |
|-------|-----|
| loading | Progress on appear / filter / retry / sign |
| ready | summary + rows (chat or card) |
| filterOpen | sheet SUP-JRN-02 |
| filterApplied | chip visible |
| grouped | person heads + client sort |
| summaryExpanded | group names |
| signOpen | sheet SUP-JRN-09 |
| empty | EmptyState · list mở |
| error / offline | Error + Retry |
| guest | Empty + Đăng nhập |
| capped | cap hint footer |

## 5. Bind (cite §B)

`GET mobile-bff/api/v1/patrol/check-ins?patrolType=Tuần đường&from&to&group&page&pageSize=500&sort=asc` · Items + Summary · filterScope `supervise-road` · **cấm** invent · **cấm** journal-lines / attendance primary · **cấm** omit type.  
Write: `POST patrol/check-ins/receiver-sign` · `…/clear` (SA GAP-MOB-GSTJ-SIGN-01) · **cấm** fake signed · **không** POST check-in mới.

## 6. Peers

| Peer | Role |
|------|------|
| `giam-sat-tuan-duong` | cite list+map · **≠** journal · **cấm** gộp map vào slug |
| `giam-sat` | cite root |
| `giam-sat-tuan-kiem` | cite inspect |
| `nhat-ky` | cite journal-lines · **≠** this |
| `giam-sat-tk-gs-td-detail` | pending_confirm · row nav |
| `giam-sat-ban-do` / `giam-sat-detail` | **cấm** enqueue từ journal |

## 7. Review board

| | |
|--|--|
| iOS | `ui/prototype/ios/index.html#sc-giam-sat-tk-gs-td` |
| Android | `ui/prototype/android/index.html#sc-giam-sat-tk-gs-td` |
| States | ready · loading · empty · error · offline · guest · filter · sign · chat |
| Confirm | autoApprove=ON → `design_confirm=approve` |

## 8. DoR design

| Gate | Result |
|------|--------|
| dual prototype + zone ids SUP-JRN-* | **PASS** |
| controlHint inventory + §B bind | **PASS** |
| chat/card · **không** map · sign sheet | **PASS** |
| filter from/to · scope supervise-road · export none | **PASS** |
| patrolType lock · pageSize 500 | **PASS** |
| hash skip · cấm re-scan demo | **PASS** |
| kit_missing_confirm implement_kit | **PASS** |
| compact ≤5KB | **PASS** · `handoff/design-compact.md` |
| autoApprove confirm | **PASS** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T08:50:00.000Z |
| versionGate | ok |
| taskId | task_9005489a |
| status | confirmed |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
