# Design — tuan-duong-lich-su (mobile list · Nhật ký tuần đường)

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| title | [Design] [Mobile] [Tuần đường] → Nhật ký tuần đường |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_7df12a9f`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO confirm · BY-URL · **≠** hub · **≠** typed CRUD) |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse list kit dual (`LinmTopBar` / `LinmLargeTitle` / `LinmSearchField` / `LinmListRow` / `LinmBadge` / `LinmToast` / sheet) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history` |
| peerStdUrl | **cấm** `mfeStdUrl` |
| peer | `patrol-history` · `patrol-history-detail` — **cite only · cấm overwrite** |
| real_view_parity | `v1` · native_dual |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · analyHash `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` · hashSkip=yes |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` ở Design |
| updatedAt | `2026-11-20T10:50:00.000Z` |
| taskId | `task_7df12a9f` |

## § Delta (new_page · BY-URL list · HistoryPage SSOT)

| Zone / behavior | Design DoD |
|-----------------|------------|
| ROUTE | Native `/tuan-duong/lich-su` · zone `#sc-patrol-history` · title LOOKUP `history.title.road` |
| BOOT | filterScope `patrol-journal` · GET `patrol/check-ins?patrolType=Tuần đường` · groupJournal day→ca→points |
| SEARCH | `#history-search` debounce 300 · max 80 · server `search` |
| FILTER | sheet `#sheet-history-filter` · status · from/to ≤62d · Today/Apply · chip khi filterOn |
| JOURNAL | dayHeader · caHead+badge · point rail (time/chainage/content/resolved) |
| ROW | `#row-history-{sessionId}` → `tuan-duong-detail` (sibling pending_confirm) |
| PRINT | toolbar In · official road · disabled empty/loading · **≠** Excel |
| EMPTY/ERR | `#history-list-empty` / `#history-filter-empty` · toast loadFail / rangeMax · live · **cấm** mock |
| OUT | invent ctrl · ERP.* · mfeStdUrl · typed CRUD · Excel · primary `GET patrol/sessions` · gộp detail · overwrite peer |

**Cấm** re-scan demo HTML (hash skip · GAP-DES-DEMO-RESCAN-01).

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | N/A (list journal · FormMode=none · sheet filter ≠ dirty form) |
| List zones | `#sc-patrol-history` · `#history-search` · `#history-filter-chip` · journal · `#row-history-*` · `#sheet-history-filter` · empty |
| SSOT | control-hint · real-data §A+§B · PO compact · **cấm** invent zone |
| **reviewUrl** | iOS + Android file:// … `#sc-patrol-history` |
| **peerStdUrl** | cấm mfeStdUrl |
| **real_view_parity** | `v1` |

### Wire (list journal)

```
[Nav] ← Tuần đường · In · Lọc
[Title] Nhật ký tuần đường
[Search] history-search
[Chip] history-filter-chip (khi filterOn)
[Journal] day → ca (badge) → points rail
[Empty] history-list-empty | history-filter-empty
[Sheet] status · from/to · Today · Áp dụng (≤62d)
[Print] official road modal (local) · disabled empty
[Row] → tuan-duong-detail
OUT: Excel · sessions-as-primary · mock journal · map
```

## 1. Pattern

| | |
|--|--|
| Surface | Push list · nav back + large title + search + journal + filter sheet + print |
| FormMode | none (search/filter ≠ form dirty) |
| Action this slug | Appear GET check-ins road · groupJournal · filter ≤62d · print · row→detail |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-TDLS-LIST` `#sc-patrol-history` | Nhật ký tuần đường | Nav · title · search · chip · journal · empty · tab | filter / print / detail |
| `DES-MOB-TDLS-NAV` | Nav | back **Tuần đường** · trailing **In** + **Lọc** | pop hub / print / sheet |
| `DES-MOB-TDLS-SEARCH` `#history-search` | Search | SearchField | debounce reload |
| `DES-MOB-TDLS-CHIP` `#history-filter-chip` | Chip | status · range | open sheet |
| `DES-MOB-TDLS-JRN` | Journal | dayHeader · caHead · points | row→detail |
| `DES-MOB-TDLS-SHEET` `#sheet-history-filter` | Bộ lọc | status · from/to · Today · Apply | settle ≤62d |
| `DES-MOB-TDLS-EMPTY` | Empty | list-empty / filter-empty | live |
| `DES-MOB-TABBAR` | Tab 5 | Trang Chủ · **Tuần đường** · Vấn đề · Công việc · Tôi | shell |

### IA lock

```
(auth) Login → Tab 5
  Tuần đường (#sc-tuan-duong)
    → quick.history → push #sc-patrol-history (/tuan-duong/lich-su)
#sc-patrol-history  DES-MOB-TDLS-LIST  ← this pack
  → nav back = pop tuan-duong (reuse hub · cấm reimplement)
  → In = official print road · disabled empty/loading
  → Lọc = open #sheet-history-filter (scope patrol-journal)
  → search = server search debounce 300
  → row ca = → tuan-duong-detail (pending_confirm · cấm start cùng task)
  → tab Tuần đường selected · in-screen tabs none
  → cấm Excel · sessions primary · mock · map · ERP.* · mfeStdUrl
```

**Cấm** invent tab · reorder tab 5 · «Có mạng» · watermark · native alert · overwrite peer `patrol-history*`.

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Required | Kit dual | Notes |
|-------|----|-------------|----------|----------|-------|
| navBack | Tuần đường | IconButton / text+chevron | * | `LinmTopBar` leading | pop hub |
| navPrint | In | IconButton | * | toolbar | disabled empty/loading · official road |
| navFilter | Lọc | IconButton | * | toolbar | open sheet · pressed when open |
| pageTitle | Nhật ký tuần đường | LargeTitle | * | `LinmLargeTitle` | `history.title.road` |
| search | Tìm mã ca, tuyến, nội dung… | SearchField | * | `LinmSearchField` | `#history-search` · max 80 |
| filterChip | (status · range) | Chip | | chip | `#history-filter-chip` khi filterOn |
| filterStatus | Trạng thái | Select | | sheet | All / Đang tuần / Hoàn thành / Bỏ sót / Offline queue |
| filterFrom / filterTo | Từ / Đến ngày | DateField pair | * | sheet | ICT · ≤62d |
| filterToday | Hôm nay | TextButton | | sheet | from=to=today |
| filterApply | Áp dụng | PrimaryButton | * | sheet | settleListRange |
| dayHeader | (ngày ICT) | SectionTitle | * | journal | |
| caHead | Ca {code} | ListRow + Badge | * | `LinmListRow` · `LinmBadge` | `#row-history-{id}` |
| caSub | person · route | Text | * | subtitle | `—` if empty |
| caKm | km span | Text | | caption | chainageKmOnly |
| pointTime | HH:mm | Text | * | rail | ICT |
| pointChainage | lý trình | Text | | rail | |
| pointContent | nội dung | Text | * | rail | trống → `—` |
| pointResolved | Đã giải quyết… | Text | | rail | + onSiteResult |
| emptyDefault | Chưa có điểm tuần | Empty | * | `#history-list-empty` | |
| emptyFilter | Không có… khớp bộ lọc | Empty | * | `#history-filter-empty` | |
| toastLoadFail | Không tải được nhật ký. | Toast | * | `LinmToast` | **cấm** alert |
| toastRangeMax | Khoảng ngày tối đa 62 ngày. | Toast | * | warning | không apply |
| export Excel | — | — | | **OUT** | |

### Badge tone map (STATUS_OPTIONS)

| value | VN | kit badgeKind |
|-------|-----|---------------|
| `Đang tuần` | Đang tuần | info |
| `Hoàn thành` | Hoàn thành | success |
| `Bỏ sót` | Bỏ sót | danger |
| `Offline queue` | Mất sóng | warning |

## 4. SF ↔ Material (chrome lệch OK · nghĩa khớp)

| Demo `#i-*` | Ý nghĩa | iOS (SF / kit) | Android (Material / kit) |
|-------------|---------|----------------|---------------------------|
| `#i-chevron-left` | Back hub | `chevron.left` | `ArrowBack` |
| `#i-printer` | Print | `printer` | `Print` |
| `#i-filter` | Filter | `line.3.horizontal.decrease` | `FilterList` |
| `#i-search` | Search | `magnifyingglass` / `LinmSearchGlyph` | same `d=` |
| `#i-chevron-right` | Row chevron (iOS) | `chevron.right` | optional / none |
| Tab glyphs | house / mappin / warning / wrench / person | kit | same `d=` |

Dual HTML **cùng `d=`** cho search + back. **Cấm** leading row icon trên journal ca rows.

## 5. Brand tokens

| Token | Hex | Dùng |
|-------|-----|------|
| primary | `#0C84C0` | tab / link / badge info |
| success | `#34C759` / `#3CB448` | badge Hoàn thành |
| danger | `#FF3B30` / `#B3261E` | badge Bỏ sót |
| warning | `#FF9500` / `#E65100` | badge Mất sóng |
| surface | iOS `#F2F2F7` · Android `#FFFBFE` | chrome |
| card | `#FFFFFF` | journal groups |
| muted | `#8E8E93` / `#79747E` | subtitle |

**Cấm** M3 tím tab · skin đỏ CCCD · glow.

## 6. Bind (Design cite · SA/Dev)

| uiField | Source | Notes |
|---------|--------|-------|
| journal | GET `patrol/check-ins` + `patrolType=Tuần đường` | groupJournal · **≠** sessions primary |
| filter | query search/status/from/to · sort=asc | scope `patrol-journal` |
| print | derived items → officialPrintFromCheckIns | kind `road` · local |
| empty/error | live 0 / throw | **cấm** fake GET 200 |

GAP-MOB-TDLS-MAP-01: URL-MAP stale sessions — **docs later · không block Design**.

## 7. DoD Design

- [x] Dual prototype + reviewUrl iOS/Android `#sc-patrol-history`
- [x] Zones khớp control-hint · inventory PO
- [x] Journal day→ca→points · filter sheet ≤62d · print · empty/toast
- [x] kit reuse · kit_missing_confirm N/A
- [x] design_confirm=approve (autoApprove=ON)
- [x] hash skip · **cấm** re-scan demo
- [x] compact `handoff/design-compact.md` ≤5KB
- [x] **cấm** e2e / start:std / Dev / Step 4b

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:50:00.000Z |
| versionGate | ok |
| contentHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| taskId | `task_7df12a9f` |
| status | confirmed |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
