# HTML → native map — tuan-duong-lich-su

| HTML / DES | Zone | Kit iOS | Kit Android | Notes |
|------------|------|---------|-------------|-------|
| `.nav-bar` / `.top-bar` · DES-MOB-TDLS-NAV | Nav | `LinmTopBar` | `LinmTopBar` | leading **Tuần đường** · trailing In + Lọc |
| `#i-printer` | Print | `printer` / IconButton | `Print` | disabled empty/loading · official road |
| `#i-filter` | Filter | IconButton | `FilterList` | open `#sheet-history-filter` |
| `.large-title` | Title | `LinmLargeTitle` | same | **Nhật ký tuần đường** · `history.title.road` |
| `#history-search` · DES-MOB-TDLS-SEARCH | Search | `LinmSearchField` · `LinmSearchGlyph` | same | debounce 300 · max 80 |
| `#history-filter-chip` · DES-MOB-TDLS-CHIP | Chip | chip | chip | khi filterOn |
| `.day-header` · DES-MOB-TDLS-JRN | Day | SectionTitle | same | ICT date |
| `#row-history-*` · `.row` | Ca head | `LinmListRow` `leadingSlot: 0` + `LinmBadge` | same | **cấm** leading icon · → detail |
| `.row-title` | Ca code | title ≥16 | same | `Ca {sessionCode}` |
| `.row-sub` | person · route · km | subtitle 13 | same | empty → `—` |
| `.badge` | Status | `LinmBadge` info/success/danger/warning | same | STATUS_OPTIONS |
| `.point-rail` | Points | Text rail | same | time · chainage · content · resolved |
| `#history-list-empty` / `#history-filter-empty` | Empty | Empty | same | live |
| `#sheet-history-filter` · DES-MOB-TDLS-SHEET | Filter sheet | sheet | ModalBottomSheet | status · from/to · Today · Apply · ≤62d |
| `.toast` | Feedback | `LinmToast` | same | loadFail / rangeMax · **cấm** alert |
| `.tab` · DES-MOB-TABBAR | Tab shell | `LinmTabBar` | same | Tuần đường selected |
| `#sc-patrol-history` | Screen | `TuanDuongLichSuView` (defer) | `TuanDuongLichSuScreen` (defer) | route `/tuan-duong/lich-su` |

**Cấm** raw `List` / M3 `NavigationBar` / `TabView` on this screen · WebView HTML-as-app · Excel Kind A–G · primary bind `GET patrol/sessions`.

See also: `docs/html-to-native-map.md` (global SSOT) — `.row` → `LinmListRow` · `.search` → `LinmSearchField`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:50:00.000Z |
| taskId | `task_7df12a9f` |
