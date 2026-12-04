# UX analy — cuc-nghiem-thu-danh-sach (mobile list · Nghiệm thu)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-nghiem-thu-danh-sach-control-hint.md` · `cuc-nghiem-thu-danh-sach-real-data.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface `#F2F2F7` · card `#FFFFFF`/`#FFFBFE` · label `#1C1C1E` · caption `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `list`

## 1. IA

```
(entry hub cuc-nghiem-thu acceptList / deep-link /cuc/nghiem-thu/danh-sach)
  → guest → login next=/cuc/nghiem-thu/danh-sach
  → signed-in → #sc-cuc-nghiem-thu-danh-sach DES-MOB-ACCEPT-LIST PH-01..05 data-testid=cuc-nghiem-thu-danh-sach  ← this pack
  → Appear = GET patrol/nghiem-thu?page=1&pageSize=20
  → search submit → GET search page=1
  → row tap → cuc-nghiem-thu-danh-sach-detail /{id}
  → pager prev/next → GET page±1
  → empty/error → Thử lại re-GET
  → Back → pop cuc-nghiem-thu
  → twin /hoat-dong/nghiem-thu/danh-sach share page (pending_confirm)
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent tab · Kind B filter · FAB · gộp detail body · start pending_confirm (GAP-MOB-ACT-06) · re-scan demo (GAP-DES-DEMO-RESCAN-01).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-ACCEPT-LIST `#sc-cuc-nghiem-thu-danh-sach` | Nghiệm thu | TopBar back+title | TopAppBar back+title | search · cards · pager |
| DES-MOB-ACCEPT-SEARCH | Search PH-02 | search field + Tìm | M3 search + Tìm | submit GET |
| DES-MOB-ACCEPT-CARD | NT card | inset card | M3 elevated card | push detail |
| DES-MOB-ACCEPT-PAGER | Pager PH-05 | prev/next | same | page GET |

## 3. Zone

### DES-MOB-ACCEPT-LIST `#sc-cuc-nghiem-thu-danh-sach`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Nghiệm thu ≥16 | A `#page-title` / `.nav-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → cuc-nghiem-thu | A `#nav-back` | interactive pop | predictive back |
| Search | placeholder Tìm mã / tuyến / kết quả ≥16 | B `#search-input` PH-02 | `LinmSearchField` | same |
| Search btn | Tìm | B `#search-btn` | Button | same |
| List cards | code · route · status/result · KM | B `#list` `.card` PH-03 | `LazyVStack` cards | `LazyColumn` |
| Empty | Không có hồ sơ nghiệm thu phù hợp. | B `#empty-panel` PH-04 | EmptyChrome | same |
| Error | Không tải được danh sách nghiệm thu. | B `#error-panel` PH-04 | Text + retry | same |
| Retry | Thử lại | B `.retry` | Button | same |
| Loading | Đang tải… | B `#loading` | ProgressView | CircularProgress |
| Pager | Trang 1/2 · ‹ › | B `#pager` PH-05 | HStack buttons | same |

**States:**

| State | Hành vi |
|-------|---------|
| default (signed-in) | GET page=1 · cards + pager |
| loading | «Đang tải…» · **cấm** fake demoItems SSOT |
| empty | empty copy + Thử lại |
| error / offline | error copy + Thử lại · **cấm** hardcode list / fake NT-* |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form write) |
| guest | Navigate login `next=/cuc/nghiem-thu/danh-sach` · **cấm** `alert` |
| row tap | push detail sibling (pending_confirm) |
| search submit | page=1 · GET `search` · **cấm** invent status/result Kind B |

## 4. Copy SSOT

Nghiệm thu · Tìm mã / tuyến / kết quả · Tìm · Không có hồ sơ nghiệm thu phù hợp. · Không tải được danh sách nghiệm thu. · Thử lại · Đang tải… · Trang {page}/{total} · KM: … · Quay lại

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · proto tap-cycle tín hiệu · «gen realapp» · invent Kind B toolbar labels · Xuất Excel / FAB Tạo.

## 5. Brand

Primary `#0C84C0` · surface `#F2F2F7` · white/`#FFFBFE` cards · caption gray · status/result chip info wash.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator.

## 6. Signal

**N/A** trên `#sc-cuc-nghiem-thu-danh-sach` — không capsule tín hiệu · **không** tap cycle.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| search | `#i-search` | `magnifyingglass` | `Search` |
| navBack | ‹ / ← | `chevron.left` | `ArrowBack` |
| pager | ‹ › | `chevron.left/right` | `NavigateBefore/Next` |
| chips | text only | — | — |

**Cấm** invent glyph ngoài search/back/pager · Must GAP-MOB-ICON-* = closed.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade list | same |
| Search submit | reload list | same |
| Row tap | push detail / toast route | same |
| Pager | reload page | same |
| Back | pop → cuc-nghiem-thu | same |
| Retry | re-GET | same |

**Cấm** noise infinite pulse trên card.

## 9. GAP / Dev checklist (parity)

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-MOB-DES-PFX-01 | Dual path `ios/` · `android/` | Keep |
| GAP-TAB-01 | tabs none | Keep |
| GAP-DES-DEMO-RESCAN-01 | hash skip · no re-scan | Keep |
| GAP-MOB-ACT-02 | 1 action / screen · no child form | Keep |
| GAP-FILTER-WRAP-02 | N/A phone search · không Kind B bar | Keep |

- [x] Dual prototype path `ios/` · `android/`
- [x] Copy LOOKUP dual same · type title/card ≥16 · meta/chip **13**
- [x] Auth gate guest → login next · signed-in GET patrol/nghiem-thu
- [x] pageSize=20 · **cấm** invent status/result Kind B
- [x] Empty/error + retry · **cấm** demoItems SSOT
- [x] Row → detail sibling only · **cấm** invent CRUD/FAB/export

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T03:50:00.000Z |
| taskId | task_ea4e7af0 |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 taskId=task_ea4e7af0 -->
