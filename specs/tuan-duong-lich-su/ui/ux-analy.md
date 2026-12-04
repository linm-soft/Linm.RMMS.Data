# UX analy — tuan-duong-lich-su (mobile list · Nhật ký tuần đường)

**Sources:** `ui/prototype/ios` · `ui/prototype/android` · `ui/design.md` · control-hint · real-data §A+§B · PO compact  
**Brand tokens:** primary `#0C84C0` · success `#34C759`/`#3CB448` · danger `#FF3B30`/`#B3261E` · warning `#FF9500`/`#E65100` · surface iOS `#F2F2F7` · Android `#FFFBFE`  
**Peer:** `patrol-history` cite chrome/kit · **cấm** overwrite peer artifacts

## 1. IA

```
(auth) Login → Tab 5 (IA lock — không invent / reorder)
  Tuần đường (#sc-tuan-duong)
    → quick.history → push #sc-patrol-history (/tuan-duong/lich-su)
  Trang Chủ · Vấn đề · Công việc · Tôi
#sc-patrol-history DES-MOB-TDLS-LIST  ← this pack
  → nav back → pop tuan-duong
  → In → official print road (disabled empty/loading)
  → Lọc → #sheet-history-filter (patrol-journal · ≤62d)
  → search → GET check-ins search debounce 300
  → row ca → tuan-duong-detail (pending_confirm · cấm start cùng task)
  → tab Tuần đường selected · in-screen tabs none
  → cấm Excel · sessions-as-primary · mock · map · mfeStdUrl
```

- Tab **Tuần đường** selected dưới list (`GAP-TAB-01`).
- Filter sheet **có** (≠ peer P1 toast-only) · scope `patrol-journal`.
- Sibling `tuan-duong-detail` = `pending_confirm` (`GAP-MOB-ACT-06`).
- **Cấm** re-scan demo (hash skip · GAP-DES-DEMO-RESCAN-01).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-TDLS-LIST `#sc-patrol-history` | Nhật ký tuần đường | nav · large title · search · journal · tab | top-bar · title · search · journal · tab | filter / print / detail |
| DES-MOB-TDLS-NAV | Nav | back text + In + Lọc icons | same | pop / print / sheet |
| DES-MOB-TDLS-SEARCH `#history-search` | Search | pill | pill | debounce |
| DES-MOB-TDLS-CHIP `#history-filter-chip` | Chip | chip | chip | open sheet |
| DES-MOB-TDLS-JRN | Journal | section + row + rail | same | → detail |
| DES-MOB-TDLS-SHEET `#sheet-history-filter` | Bộ lọc | bottom sheet | bottom sheet | Apply/Today |
| DES-MOB-TDLS-EMPTY | Empty | empty states | same | live |
| DES-MOB-TABBAR | Tab 5 | `LinmTabBar` | same | shell |

## 3. Zone

### DES-MOB-TDLS-LIST / `#sc-patrol-history`

| Zone | User thấy | Map | Native |
|------|-----------|-----|--------|
| Nav back | ‹ Tuần đường | `.nav-btn` | `LinmTopBar` leading |
| Nav print | In | `#i-printer` | toolbar · official road |
| Nav filter | Lọc | `#i-filter` | open sheet |
| Large title | Nhật ký tuần đường | `.large-title` | `LinmLargeTitle` |
| Search | Tìm mã ca, tuyến… | `#history-search` | `LinmSearchField` |
| Chip | status · range | `#history-filter-chip` | chip khi filterOn |
| Day | ngày ICT | `.day-header` | SectionTitle |
| Ca row | Ca code + badge | `#row-history-*` | `LinmListRow` + `LinmBadge` |
| Points | HH:mm · lý trình · nội dung | `.point-rail` | Text rail |
| Empty | Chưa có điểm tuần / filter | `#history-list-empty` / `#history-filter-empty` | Empty |
| Sheet | status · dates · Today · Apply | `#sheet-history-filter` | sheet |
| Toast | loadFail / rangeMax / print | `.toast` | `LinmToast` |
| Tab | Tuần đường on | `.tab` | `LinmTabBar` |

**Không** zone: Excel export · map · FilterBar Kind A–G · leading row icon · «Có mạng» · watermark · invent tab.

**States:**

| State | Hành vi |
|-------|---------|
| loading | skeleton / «Đang tải…» · **cấm** block tab |
| empty today | `#history-list-empty` · print disabled |
| empty filter | `#history-filter-empty` · chip on |
| has data | journal sections · print enabled |
| range >62d | toast rangeMax · **không** apply |
| load fail | toast loadFail · empty list · **cấm** fake |
| filter open | sheet · Lọc pressed |
| leave dirty | **N/A** |

## 4. Copy SSOT

| ✅ HTML / strings | ❌ Cấm trên máy |
|-------------------|-----------------|
| Nhật ký tuần đường | History EN only · peer «Lịch sử ca» trên slug này |
| Tìm mã ca, tuyến, nội dung… | kit default «Tìm» alone nếu fork copy |
| Đang tuần · Hoàn thành · Bỏ sót · Mất sóng | «Xong» · invent status |
| Chưa có điểm tuần | invent empty EN |
| Không tải được nhật ký. | AlertDialog |
| Khoảng ngày tối đa 62 ngày. | silent clamp |
| In · Lọc · Hôm nay · Áp dụng | Excel · Filter EN |
| — | «Có mạng» · watermark Gói · sample mock as live |

## 5. Brand

Primary `#0C84C0` · surface iOS `#F2F2F7` · Android `#FFFBFE` · card `#FFFFFF` · muted `#8E8E93`/`#79747E`.  
Badge info/success/danger/warning theo STATUS_OPTIONS.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím tab selected.

## 6. Signal

**N/A** trên list nhật ký (signal trên hub parent).  
**Cấm** boolean «Có mạng» · **cấm** tap-cycle proto.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| Back | `#i-chevron-left` | `chevron.left` | `ArrowBack` |
| Print | `#i-printer` | `printer` | `Print` |
| Filter | `#i-filter` | `line.3.horizontal.decrease` | `FilterList` |
| Search | `#i-search` | `magnifyingglass` | same `d=` |
| Chevron row | `#i-chevron-right` | `chevron.right` | optional |
| Tab glyphs | house / mappin / warning / wrench / person | kit | same |

Dual HTML **cùng `d=`** cho search + back. **Cấm** leading list icon trên ca rows.

## 8. A11y / touch

| Rule | Value |
|------|-------|
| Hit | ≥44 iOS / ≥48 Android |
| Contrast | label on surface WCAG AA |
| Toast | không che tab · auto dismiss |
| Sheet | dismissible · không trap focus forever |
| Print disabled | empty/loading · announced |

## 9. Handoff

| Next | Artifact |
|------|----------|
| SA | `be/solution-discovery.md` · giữ check-ins proxy · GAP-MOB-TDLS-MAP-01 docs |
| TL | task breakdown dual |
| Dev | `/agent-dev-ios` + `/agent-dev-android` · §B bind · peer cite |
| QA | e2e-qa-mobile · **không** Design |

**real_view_parity:** `v1` · reviewUrl dual file:// `#sc-patrol-history`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:50:00.000Z |
| contentHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| taskId | `task_7df12a9f` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 -->
