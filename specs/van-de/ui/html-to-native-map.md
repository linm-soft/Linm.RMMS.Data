# HTML → native map — van-de

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#INC-L`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav` / `.top-bar` · LargeTitle | `LinmLargeTitle` / `LinmTopBar` | title **Quản lý vấn đề** · back → `trang-chu` |
| trailing «Lọc» | Toolbar | open `#filter.sheet` · **không** toast-only |
| trailing «Mẫu kiểm tra» | Toolbar write | → `van-de-checklist` · hide !write |
| `.seg` Danh sách / Bản đồ sự cố | `LinmSegment` | map → `#incident.map` embed peer `ban-do` · label **13** |
| `.org-band` | Manager org band | `page.summary` · group filter |
| `.chips` status/severity | Chip row | `''`/`open` · `high`/`medium` · refetch |
| `.vn-banner` | Banner CTA write | «Nhận diện sự cố» → `van-de-moi` |
| `.rich-card` / `.rc-*` | `LinmListCard` | title · type+code · org · place · discoverer · phone · time · gps · thumb · status |
| `.rc-status` | status line | prefix `Trạng thái: ` · full width · **cấm** badge trùng |
| `.rc-actions` chat/assign/detail/map | `LinmIconButton` ×4 | flex:1 · stopPropagation · siblings / cong-viec / ban-do |
| `.rc-phone` | Tel link | `tel:` · stopPropagation |
| `.fab` | `LinmFAB` | «Tạo» → `van-de-moi` · hide !write |
| `#filter.sheet` | Bottom sheet / ModalBottomSheet | search · route · kind · status · from/to · Today/Apply · persist key |
| `#listLoading` / `#listError` / `#listEmpty` / `#listOffline` | Loading / banner+toast / EmptyChrome | §E copy · **cấm** mock |
| `#incident.map` | peer Gis embed | filter props · **cấm** invent GeoJSON |
| toast | `LinmToast` | error / offline · **cấm** `window.alert` |

**Card bind (real-data §B):**

| Line | Rule |
|------|------|
| title | `title \|\| code` |
| type+code | `incidentType · code` |
| org | khu / vanPhong / phong names |
| place | routeName/routeCode · kmStart–kmEnd |
| discoverer | reporter* |
| phone | reporterPhone · tel |
| time | requestedAt\|\|createdAt · ICT · empty `—` |
| hasGps | Có/Chưa định vị |
| status | status label · prefix `Trạng thái: ` |
| thumb | mediaIds · empty OK |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` = **implement_kit**.

**Cấm:** raw List product chrome · M3 tím segment · WebView HTML · `mfeStdUrl` · invent `api/v1/van-de` · export · ERP.*.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T00:35:00.000Z |
| versionGate | ok |
| taskId | task_db4ca65d |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
