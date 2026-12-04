# HTML → native map — tuan-kiem

| HTML / DES | Zone | Kit iOS | Kit Android | Notes |
|------------|------|---------|-------------|-------|
| `.large-title` · DES-MOB-TK-HUB | Title | `LinmLargeTitle` | same | Tuần kiểm · LOOKUP |
| `#inspect-hero` · DES-MOB-TK-HERO-* · `inspect-hero` | Hero | `LinmHeroCard` | same | idle/live/multi · live only · empty=`—` |
| `#btn-open-inspect` · `btn-open-inspect` | Mở ca / Thêm ca | `LinmPrimaryButton` | same | → `tuan-kiem-mo-dot` · **cấm** POST hub |
| `#inspect-assigned-routes` · DES-MOB-TK-ASSIGNED | Tuyến giao | `LinmListRow` | same | GET start-options → mo-dot + start |
| `#inspect-work` · DES-MOB-TK-WORK · `.work-grid` | Việc ×6 | QuickGrid / `LinmListRow` | same | nhom/so/tan-suat/ket-ca |
| `#work-bao-ve` | Bảo vệ kết cấu | Tile | same | → `tuan-kiem-nhom` group=bao-ve |
| `#work-hu-hong` | Hư hỏng | Tile | same | → nhom=hu-hong |
| `#work-atgt` | An toàn GT | Tile | same | → nhom=atgt |
| `#work-nhat-ky` | Nhật ký | Tile | same | → `tuan-kiem-so` |
| `#work-tan-suat` | Tần suất | Tile | same | → `/tan-suat` |
| `#work-tam-dung` | Tạm dừng | Tile | same | → `tuan-kiem-ket-ca?action=tam-dung` |
| `#inspect-active` · DES-MOB-TK-ACTIVE | Đợt đang kiểm | `LinmListRow` | same | → detail · **ẩn** checkInCount |
| `#inspect-ended` · DES-MOB-TK-ENDED | Đã kết thúc hôm nay | `LinmListRow` + badge | same | staff\|self · badge Xong |
| `.section-label` | Section | `LinmSectionLabel` | same | Tuyến giao / Việc / Đợt / Đã kết thúc |
| `.toast` | Feedback | `LinmToast` | same | loadFail / needSession / pickSession · **cấm** alert |
| `.tab` · DES-MOB-TABBAR | Tab 5 | `LinmTabBar` | same | shell · shared_kit |

**Cấm** raw `TabView` / M3 `NavigationBar` · WebView HTML · demo mapper fallback · FilterBar · ERP.* · mfeStdUrl · KPI check-in · segment tuan-duong.

See also: peer `tuan-duong/ui/html-to-native-map.md` (cite only) · web `InspectHubPage` zones `inspect-*`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T05:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
