# Design — xac-nhan-tuyen (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_f146a06b`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `xac-nhan-tuyen` |
| Title | [Mobile] Xác nhận tuyến |
| Role | `design` |
| thisAction | Sheet write confirm `ROUTE-CONFIRM` · hydrate GET profile · POST route-confirm · **không** gộp `toi-ly-trinh` |
| parent | shell `needsRouteConfirm` · sibling entry `toi-ly-trinh?cap-nhat=1` |
| kit_missing_confirm | **implement_kit** · `LinmLargeTitle` / `LinmTopBar` · `LinmCheckbox` · RouteChainage shared · `LinmPrimaryButton` · inline error / `LinmToast` dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `RouteConfirmPage` zone `ROUTE-CONFIRM` |
| formPattern | multi-row RouteChainage + manager checkbox + primary confirm |
| analyHash | `sha256:xnt-hint-20261119a` |
| updatedAt | `2026-11-19T16:30:00.000Z` |
| taskId | `task_f146a06b` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/xac-nhan-tuyen.md` |
| DEM | **N/A** · zone web `ROUTE-CONFIRM` (hash skip) |
| CH | `_data-analy/xac-nhan-tuyen-control-hint.md` |
| RD | `_data-analy/xac-nhan-tuyen-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-XNT-01..12 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen sheet · scroll form · **tabs: none** · **filter: none** · **export: none** · **hide tab bar** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Xác nhận» / «Cập nhật» + system back |
| Action this slug | GET `auth/profile` hydrate · GET `road-routes/search` · POST `integration/users/me/route-confirm` |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-ROUTE-CONFIRM` `ROUTE-CONFIRM` | Xác nhận tuyến | form + primary save |
| `#lead` | lead copy | static |
| `#isManager` `data-field=isManager` | Tôi là quản lý | checkbox |
| `#routeHint` | needOne / managerHint | hint |
| `#routeRows` `data-field=route` | Tuyến {n} | N× chainage |
| `#addRoute` | Thêm tuyến | secondary |
| `#formError` | validation / API | error |
| `#save` `data-field=save` | Xác nhận | POST primary |

### IA lock

```
shell needsRouteConfirm → /xac-nhan-tuyen  (title «Xác nhận»)
toi-ly-trinh CTA → /xac-nhan-tuyen?cap-nhat=1  (title «Cập nhật»)
  appear → GET auth/profile hydrate segments + isDeclaredManager + routeRequired
  ready → rows (1 empty if non-manager empty) · hint theo routeRequired
  toggle manager → update hint · allow 0 rows
  Thêm / Xóa tuyến → mutate rows · clear formError
  search tuyến → GET road-routes/search
  Lấy vị trí → GPS optional (shared chainage)
  Xác nhận → validate → POST route-confirm
    OK !updating → replace /trang-chu · publish profile
    OK updating → replace /toi/ly-trinh
    fail → formError · **cấm** fake success
  back → updating? /toi/ly-trinh : /trang-chu
```

**Cấm** typed CRUD · invent `xac-nhan-tuyen` API · ERP.* · filter/export · gộp shell / `toi-ly-trinh` · raw alert · fake 200 toast · mfeStdUrl · WebView.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Xác nhận / Cập nhật | `LinmLargeTitle` / TopBar | query `cap-nhat` |
| lead | Xác nhận tuyến và lý trình trước khi vào màn hình. | Text caption | static |
| isManager | Tôi là quản lý | `LinmCheckbox` / Toggle | hydrate `isDeclaredManager` · POST `isManager` |
| routeHint.needOne | Phải có ít nhất 1 tuyến và lý trình. | Text hint | when `routeRequired` |
| routeHint.manager | Tuyến và lý trình không bắt buộc. | Text hint | when !routeRequired |
| routeRow.title | Tuyến {n} | Section | row index 1-based |
| routeRow.remove | Xóa tuyến | text button | manager → 0 rows OK |
| route.routeCode | Tuyến đường | Search / picker | `road-routes/search` |
| route.kmFrom | Từ km | Number / chainage | * if started |
| route.kmTo | Đến km | Number / chainage | to ≥ from |
| route.locate | Lấy vị trí | Button secondary | GPS optional |
| addRoute | Thêm tuyến | text / outline | append empty |
| save | Xác nhận | `LinmPrimaryButton` | saving «Đang lưu…» · disable |
| formError | (messages) | error text / toast | **GAP-F-XNT-01** |
| err.needOne | Phải có ít nhất 1 tuyến và lý trình. | — | routeRequired + empty |
| err.needRoute | Chọn tuyến và nhập lý trình từ km, đến km. | — | partial row |
| err.kmOrder | Km đến phải lớn hơn hoặc bằng km từ. | — | — |
| err.save | Không lưu được xác nhận | — | API message nếu có |
| back | ← | system | mode-aware nav |
| loading | Đang tải… | caption / busy | hydrate |

## 4. States

| State | UI |
|-------|-----|
| loading | «Đang tải…» · **không** fake segments |
| ready | form hydrated · hint theo `routeRequired` |
| manager-empty | 0 rows OK · managerHint · POST OK |
| validating | inline formError · CTA enabled |
| saving | CTA «Đang lưu…» disabled · **cấm** double POST |
| success | replace nav · **không** stay toast fake |
| error | formError / toast · giữ form · **cấm** fake 200 |
| leave dirty | optional confirm nếu dirty (web leave mimic) |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Sheet zones | `ROUTE-CONFIRM` · `data-feature=web-rmms-route-confirm` · `data-testid=rmms-route-confirm-page` |
| Form zones | `#isManager` · `#routeRows` · `#addRoute` · `#save` · `#formError` |
| SSOT | control-hint · RouteConfirmPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back · title Xác nhận | Cập nhật · **no tab bar**
[lead]       caption
[check]      #isManager Tôi là quản lý
[hint]       #routeHint needOne | managerHint
[rows]       #routeRows · Tuyến n · search · từ/đến km · locate · xóa
[add]        #addRoute Thêm tuyến
[error]      #formError
[cta]        #save Xác nhận
```

## 6. API bind (cite real-data §B)

| UI | API |
|----|-----|
| hydrate | GET `auth/profile` → segments · isDeclaredManager · routeRequired |
| search | GET `integration/road-routes/search` |
| save | POST `integration/users/me/route-confirm` body `{ isManager, segments[] }` |
| OUT | invent `xac-nhan-tuyen` · ERP.* · typed CRUD · filter/export |

## 7. Gaps closed this role

| ID | Quyết định |
|----|------------|
| GAP-MOB-XNT-SCR-01 | Dual Design pack + reviewUrl · **PASS** |
| GAP-MOB-XNT-KIT-01 | Shared RouteChainage kit dual · **implement_kit** |
| GAP-DES-DEMO-RESCAN-01 | Hash skip · **PASS** · no crawl |
| GAP-F-XNT-01 | formError messages · **PASS** |
| GAP-MOB-XNT-NAV-01 | Hide tab · mode-aware back/success · **PASS** (Dev implements) |

## 8. Handoff

| Next | Note |
|------|------|
| `/agent-sa-mobile` | Integration POST + enrich GET · **cấm invent** |
| TL → Dev iOS+Android | same §B · reuse chainage · resolve DEP-XNT |
| QA | AC-XNT-01..12 · e2e queued |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:xnt-des-20261119a |
| status | confirmed |
| design_confirm | approve |
| taskId | task_f146a06b |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
