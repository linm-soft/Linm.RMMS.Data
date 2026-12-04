# Design — van-de (mobile list · Quản lý vấn đề)

| Field | Value |
|-------|-------|
| feature | `van-de` |
| title | [Design] [Mobile] Quản lý vấn đề |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_db4ca65d`) |
| packKind | **`list`** |
| changeScope | `new_page` |
| stack | `native_dual` |
| kit_missing_confirm | **implement_kit** — LargeTitle/TopBar · Segment · chips · org band · list card · FAB · bottom sheet · EmptyChrome · Toast dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `handoff/po-compact.md` · `po/requirement.md` |
| prior · data_analy | `confirmed` · hash skip `sha256:van-de-analy-20261119` · **cấm** re-scan |
| contentHashPrior | `sha256:van-de-analy-20261119` |
| updatedAt | `2026-11-20T00:35:00.000Z` |
| taskId | `task_db4ca65d` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| versionGate | `ok` |

## 0. Context

| ID | Path |
|----|------|
| CTX | `docs/context/features/van-de.md` |
| DA | `_data-analy/van-de-control-hint.md` · `van-de-real-data.md` · `van-de-bff-endpoints.md` · `van-de-action-tree.md` |
| PO | `po/requirement.md` · AC-VD-01..16 |
| DEM | `ui/prototype/{ios,android}/index.html` · zone `INC-L` |
| peer cite | `incident-list` · `web-rmms-incident` · `ban-do` · **không overwrite** |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView-as-app / ERP.* / invent `api/v1/van-de` / export toolbar / typed CRUD trên slug.  
**Hash skip:** inventory + controlHint + real-data §A+§B — **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`).

## 1. Pattern

| Surface | Push list `#INC-L` · entry Home «Vấn đề» / shell Incident · back → `trang-chu` |
| Action this slug | GET incidents · filter sheet+chips+orgBand · segment list/map · cards · FAB/banner write-nav · **không** POST create/close/assign |
| Frame | iOS 390×844 · Android 412×915 |
| Filter | **sheet+chips+orgBand** · persist `rmms.incident.listFilter` · default from/to = today ICT |
| Map | segment «Bản đồ sự cố» = embed peer Gis (`ban-do`) · **cấm** invent GeoJSON |
| BFF | GET `incident/incidents` (+ road-routes/search · optional patrol) · **cấm** invent |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-VD-LIST` `#INC-L` | Quản lý vấn đề | LargeTitle · segment · orgBand · chips · cards · FAB |
| `DES-MOB-VD-FILTER` `#filter.sheet` | Lọc | sheet search/route/kind/status/from/to · Today/Apply |
| `DES-MOB-VD-CHIPS` `#chips` | Chip filter | status ''/open · severity high/medium |
| `DES-MOB-VD-CARD` `card.*` | Incident card | press → detail · icons chat/assign/detail/map · phone tel |
| `DES-MOB-VD-MAP` `#incident.map` | Bản đồ sự cố | embed peer Gis · filter props |
| `DES-MOB-VD-BANNER` `#banner.vis` | Nhận diện sự cố | write → `van-de-moi` |
| `DES-MOB-VD-FAB` `#fabCreate` | Tạo | write → `van-de-moi` |

### IA lock

```
trang-chu / shell Incident
└── van-de / INC-L                    ← THIS
    ├── back → trang-chu
    ├── btnFilter → filter.sheet → Apply/Today → refetch
    ├── chips status/severity → refetch
    ├── orgBand group → refetch
    ├── segment map → incident.map (peer ban-do embed)
    ├── btnChecklist → van-de-checklist (write)
    ├── banner.vis / fabCreate → van-de-moi (write)
    ├── card / detail icon → van-de-detail (or phat-hien if sessionId)
    ├── chat icon → van-de-trao-doi
    └── assign icon → cong-viec?mode=assign
```

**Cấm** gộp create/detail/checklist/chat form · invent export · start siblings trong task này.

## 3. Field inventory (kit dual · control-hint)

| Field | VN | Kit dual | Notes |
|-------|----|----------|-------|
| pageTitle | Quản lý vấn đề | `LinmLargeTitle` / TopBar | INCIDENT_LOOKUP_STATIC |
| btnFilter | Lọc | Toolbar | open filter.sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar (write) | → van-de-checklist · hide !write |
| seg.list / seg.map | Danh sách / Bản đồ sự cố | `LinmSegment` | map embed peer |
| orgBand | summary/group | Manager org band | page.summary · group |
| chip.status | Tất cả TT / Mới | Chip | `''` / `open` |
| chip.severity | Cao / Trung bình | Chip toggle | high / medium |
| banner.vis | Nhận diện sự cố | Banner CTA (write) | → van-de-moi |
| listLoading | Đang tải… | Loading | GET in-flight |
| listError | Không tải danh sách. Thử lại. | Banner + toast | retry via filter |
| listOffline | Mất sóng — không giả dữ liệu. | Banner | clear items |
| listEmpty | Chưa có vấn đề | EmptyChrome | filter empty copy riêng |
| card.title | title\|\|code | rich card | press → detail |
| card.type+code | type · code | meta | — |
| card.org | khu/vanPhong/phong | caption | — |
| card.route+chainage | route · km | place | — |
| card.discoverer | người phát hiện | secondary | — |
| card.phone | tel | Tel link | stopPropagation |
| card.requestedAt | datetime ICT | secondary | — or `—` |
| card.hasGps | Có/Chưa định vị | Chip | — |
| card.thumb | media | Image | mediaIds · empty OK |
| card.status | Trạng thái: … | status line | full width |
| entry.chat/assign/detail/map | icons | IconButton ×4 | flex:1 · stopPropagation |
| fabCreate | Tạo | FAB (write) | → van-de-moi · hide !write |
| filter.sheet | search/route/kind/status/from/to | Bottom sheet | Today/Apply |
| export / CRUD / close | — | **OUT** | **cấm invent** |

### Demo cards (UI only · **không** fake GET 200 SSOT)

| title | type · code | place | person | time | gps | status |
|-------|-------------|-------|--------|------|-----|--------|
| Nứt mặt đường | Hư/Hỏng · SC-2401 | QL.1 · Km 1556+080 | Nguyễn Văn A | 20/11/2026 08:12 | Có định vị | Mới |
| Cống tắc | Mất · SC-2398 | HCM · Km 12+400 | Trần Khánh | 19/11/2026 14:40 | Chưa định vị | Đang xử lý |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · FAB · chips on · icons |
| Deep | `#086A9A` | header deep · press |
| Success | `#3CB448` | status ok |
| Warn | `#FCB43C` | status warn · severity high |
| Danger | `#F03C30` | error banner |
| Surface iOS | `#F2F2F7` | nền |
| Surface Android | `#FFFBFE` | Material surface · **cấm** M3 tím segment |

## 5. Typography

| Role | Size |
|------|------|
| LargeTitle | 34 |
| nav / card title | ≥16–17 |
| segment / chip / status / meta | **13** |

## 6. States (§E)

| State | UI |
|-------|-----|
| loading | «Đang tải…» |
| ready | cards INC-L |
| empty | «Chưa có vấn đề» |
| filter empty | «Không có vấn đề khớp bộ lọc.» |
| error | «Không tải danh sách. Thử lại.» + toast |
| offline | «Mất sóng — không giả dữ liệu.» · clear |
| map | embed Gis |
| write-nav | FAB/banner/checklist visible iff write |

## 7. Cấm

- WebView HTML · `mfeStdUrl` · `start:std` / e2e ở role này
- Invent filter ngoài web · export · POST create/close/assign trên slug
- Invent `api/v1/van-de` · ERP.* · mock list SSOT
- Overwrite peer `incident-list` / `web-rmms-incident` / `ban-do`
- Re-scan demo (`GAP-DES-DEMO-RESCAN-01`) · start siblings
- Raw `alert` / `UIAlert` / `AlertDialog`

## 8. Handoff → SA

| Field | Value |
|-------|-------|
| next | `/agent-sa-mobile` |
| keep | Incident GET proxy · road-routes · optional patrol · DOMAIN Incident |
| cấm | ERP.* · invent van-de API · Step 4b N/A |
| dual | iOS SwiftUI + Android Compose · same §B |
| e2eQa | ON · queued `/agent-qa*` only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-design-20261120 |
| taskId | task_db4ca65d |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
