# HTML → native map — tuan-duong

| HTML / DES | Zone | Kit iOS | Kit Android | Notes |
|------------|------|---------|-------------|-------|
| `.nav-bar` / `.top-bar` · DES-MOB-TD-HUB-NAV | Nav Lưu trữ | `LinmTopBar` | `LinmTopBar` | → `luu-tru` · badge offline |
| `.large-title` | Title | `LinmLargeTitle` | same | Tuần đường |
| `.seg` · `#patrol-segment` | Segment 2 | `LinmSegment` | same | idx 0/1 lock · idx1 → `cham-cong` |
| `#hero-active` · DES-MOB-TD-ACTIVE · `patrol-hero*` | Hero ca | `LinmHeroCard` | same | live only · empty=`—` |
| `#hero-empty` · DES-MOB-TD-EMPTY | Hero empty | `LinmHeroCard` | same | no active |
| `#btn-open-session` | Mở ca | `LinmPrimaryButton` | same | → `tuan-duong-mo-ca` |
| `.progress` | Coverage | `LinmProgress` | same | active only |
| `.hero-actions` `.btn` | Hero CTA | `LinmHeroAction` + `#i-map` / `#i-plus` | same | → `ban-do-tuan` / diem-tuan |
| `#hero-signal` · `.bars` | Signal | `LinmNetSignalMark` | same | Tốt/TB/Yếu/Mất mạng |
| `#start-options` · DES-MOB-TD-START | Start options | `LinmListRow` | same | POST `patrol/sessions` |
| `#pin-here` · DES-MOB-TD-PIN | Pin | `LinmPrimaryButton` + `#i-mappin` | same | GPS handoff · FINE\|COARSE |
| `.kpi-strip` · DES-MOB-TD-KPI · `patrol-kpi` | KPI 3 | `LinmKpiStrip` | same | empty → `—` |
| `.section-label` | Section | `LinmSectionLabel` | same | Hôm nay / Thao tác nhanh / Ca nhân sự |
| `.row` · DES-MOB-TD-TODAY · `patrol-today*` | Today | `LinmListRow` + badge | same | → `tuan-duong-detail` |
| `.row` · DES-MOB-TD-QUICK · `patrol-quick` | Quick | `LinmListRow` | same | roleCaps siblings |
| `#staff-block` · DES-MOB-TD-STAFF · `patrol-staff*` | Staff | Search + `LinmListRow` | same | ẩn ordinary |
| `.toast` | Feedback | `LinmToast` | same | **cấm** alert |
| `.tab` · DES-MOB-TABBAR | Tab 5 | `LinmTabBar` | same | label 13 · shared_kit |

**Cấm** raw `TabView` / M3 `NavigationBar` · WebView HTML · demo mapper fallback · FilterBar · ERP.* · mfeStdUrl.

See also: peer `patrol-home/ui/html-to-native-map.md` (cite only) · `docs/html-to-native-map.md` (global SSOT).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T03:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
