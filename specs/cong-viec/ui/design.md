# Design — cong-viec (mobile list · Danh sách công việc)

| Field | Value |
|-------|-------|
| feature | `cong-viec` |
| title | [Design] [Mobile] Danh sách công việc |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_05bc0753`) |
| packKind | **`list`** |
| changeScope | `new_page` |
| stack | `native_dual` |
| kit_missing_confirm | **implement_kit** — LargeTitle/TopBar · Toolbar funnel · org band · SearchField · HubRow · ListCard · IconButton row · BottomSheet · EmptyChrome · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/ios/index.html#GV-W` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/prototype/android/index.html#GV-W` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `handoff/po-compact.md` · `po/requirement.md` |
| prior · data_analy | `confirmed` · hash skip `sha256:cong-viec-control-hint-20261120` · **cấm** re-scan |
| contentHashPrior | `sha256:cong-viec-control-hint-20261120` |
| contentHash | `sha256:cong-viec-design-list-20261120a` |
| updatedAt | `2026-11-20T04:25:00.000Z` |
| taskId | `task_05bc0753` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| versionGate | `ok` |

## 0. Context

| ID | Path |
|----|------|
| CTX | `docs/context/features/cong-viec.md` |
| DA | `_data-analy/cong-viec-control-hint.md` · `cong-viec-real-data.md` · `cong-viec-bff-endpoints.md` · `cong-viec-action-tree.md` |
| PO | `po/requirement.md` · AC-CV-01…18 dual |
| DEM | `ui/prototype/{ios,android}/index.html` · zone `GV-W` / `WORK-L` / `filter.sheet` |
| peer cite | `mnt-list` · `web-rmms-work` · siblings detail/tien-do/nhat-ky/trao-doi/uoc-luong/van-de · **không overwrite** |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView-as-app / ERP.* / invent `api/v1/cong-viec` / export toolbar / typed CRUD / gộp detail·progress·log·chat·estimate·assign body vào list DoD.  
**Hash skip:** inventory + controlHint + real-data §A+§B — **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`).

## 1. Pattern

| Surface | Push list `#GV-W` · entry Home «Công việc» / shell Work · back → `trang-chu` |
| Action this slug | GET `maintenance/work-orders` · search debounce · filter sheet · orgBand · cards → detail · peer icons → siblings · hub qlHat · **không** POST/mutate trên list |
| Frame | iOS 390×844 · Android 412×915 |
| Filter | **sheet+orgBand** · route · from/to · persist `rmms.work.listFilter` · default today ICT |
| Map | **none** |
| BFF | GET `maintenance/work-orders` · `integration/road-routes/search` · opt `init-data` · Mobile.Bff · DOMAIN Maintenance · **cấm** invent / ERP.* |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CV-LIST` `#GV-W` | Danh sách công việc | LargeTitle · orgBand · search · hub · cards · states |
| `DES-MOB-CV-ORG` `#orgBand` | Band org | summary/group filter |
| `DES-MOB-CV-SEARCH` `#mnt-search` | Tìm kiếm | debounce 300 → GET `search` |
| `DES-MOB-CV-HUB` `#row-mnt-hub` | Giao việc xử lý | qlHat → `/van-de` hoặc `?mode=assign` · deny toast nếu !qlHat |
| `DES-MOB-CV-CARD` `#WORK-L` | Card công việc | press → `cong-viec-detail` |
| `DES-MOB-CV-ACTIONS` `act.*` | Peer icons | chat/progress/log/estimate · stopPropagation |
| `DES-MOB-CV-FILTER` `#filter.sheet` | Bộ lọc | route · from/to · Hôm nay / Áp dụng |
| `DES-MOB-CV-ASSIGN` `mode=assign` | Embed assign | in-slug · **không** list DoD primary |

### IA lock

```
trang-chu / shell Work
└── cong-viec / GV-W                 ← THIS
    ├── back → trang-chu
    ├── btnFilter → filter.sheet (route · from/to)
    ├── orgBand → GET group
    ├── search debounce → GET search
    ├── hub qlHat → /van-de | ?mode=assign
    ├── card press → cong-viec-detail?id=
    ├── act.chat → cong-viec-trao-doi?id=
    ├── act.progress → cong-viec-tien-do?id= (open statuses)
    ├── act.log → cong-viec-nhat-ky?id= (status=done)
    ├── act.estimate → /uoc-luong?entry=work
    ├── ?incidentId= → scope banner
    └── viewRole=cuc → watchOnly ẩn chat/progress/estimate
```

**Cấm** gộp detail / progress / log / chat / estimate / assign form body vào DoD list · invent export · start siblings trong task này.

## 3. Field inventory (kit dual · control-hint)

| Field | VN | Kit dual | Notes |
|-------|----|----------|-------|
| pageTitle | Danh sách công việc | `LinmLargeTitle` / TopBar | lookup `work.list.title` |
| btnFilter | Lọc | Toolbar funnel | open `filter.sheet` |
| orgBand | summary/group | Manager band | `page.summary` · group |
| search | Tìm kiếm công việc… | `LinmSearchField` | debounce 300 → GET `search` |
| scope.incident | Từ sự cố… | caption banner | khi `?incidentId=` |
| hubAssign | Giao việc xử lý | `LinmListRow` + | qlHat only |
| listLoading | Đang tải… | Loading | GET in-flight |
| listError | Không tải được danh sách công việc. | Banner + toast | retry · **cấm** fake |
| listOffline | Mất sóng — không giả dữ liệu. | Toast | items=[] |
| listEmpty | Chưa có công việc | EmptyChrome | / filter empty copy |
| card.title | (title\|\|code) | Text title | GET WorkOrderDto |
| card.org | Khu / VP / Phòng | caption | khu · vanPhong · phong |
| card.facts | giao việc · hạn · tuyến · sự cố · SĐT | WorkFacts | assign · due · route · incident · phone |
| card.status | Tình trạng xử lý: … | Status bar | new/in_progress/done/cancelled VN |
| act.chat | Trao đổi | IconButton | → trao-doi |
| act.progress | Cập nhật | IconButton | open statuses → tien-do |
| act.log | Nhật ký | IconButton | done → nhat-ky |
| act.estimate | Giao việc | IconButton | → uoc-luong |
| filter.route | Tuyến | Select | GET road-routes/search |
| filter.from / to | Từ/Đến ngày | Date | default today ICT |
| filter.apply | Áp dụng | Button primary | persist + reload |
| filter.today | Hôm nay | Button | set from=to=today |
| export / typed CRUD | — | **OUT** | **cấm invent** |

### Status VN map

| API | VN | chrome |
|-----|----|--------|
| `new` | Chờ xử lý | warn |
| `in_progress` | Đang xử lý | info |
| `done` | Đã hoàn thành | ok |
| `cancelled` | Đã hủy | gray |

### Demo cards (UI only · **không** fake GET 200 SSOT)

| title | org | facts | status |
|-------|-----|-------|--------|
| Sửa lan can Km12 | Khu 1 · VP QL1 | giao Tổ A · hạn hôm nay · QL.1 | Chờ xử lý |
| Vá ổ gà đoạn cầu | Khu 2 · Phòng KT | giao Nguyễn B · hạn +2n · HCM | Đang xử lý |

## 4. States (§E)

| State | UI | Rule |
|-------|----|------|
| loading | «Đang tải…» | hide cards |
| ready | cards + hub (qlHat) | live GET |
| empty | «Chưa có công việc» | items=[] |
| filter empty | «Không có công việc trong khoảng ngày đã chọn.» | filtered |
| error | toast loadError · items=[] | **cấm** fake |
| offline | toast offline · items=[] | **cấm** fake |
| watchOnly | ẩn chat/progress/estimate | `viewRole=cuc` |
| !qlHat | ẩn hub / deny toast | roleCaps |
| mode=assign | embed AssignForm | **không** list bind |

## 5. Dual kit · review

| Platform | Frame | reviewUrl |
|----------|-------|-----------|
| iOS | 390×844 | `#GV-W` |
| Android | 412×915 | `#GV-W` |

`kit_missing_confirm` = **implement_kit**. `real_view_parity` = **v1**.

## 6. OUT / cấm

- invent `api/v1/cong-viec` · ERP.* · Domains/Master
- mfeStdUrl · yarn start:std · WebView-as-app
- export / Excel toolbar · typed CRUD Kind A–G
- gộp siblings vào list DoD · overwrite `mnt-list` / `web-rmms-work`
- demo-json fallback · raw `window.alert` · M3 tím Android

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| phase_from / phase_to | `design` **confirmed** → `sa` |
| next | `/agent-sa-mobile` · solution-discovery · **cấm** Step 4b invent |
| BFF cite | `cong-viec-bff-endpoints.md` · Maintenance proxy |
| dual | iOS + Android same §B |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:25:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-design-list-20261120a |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
