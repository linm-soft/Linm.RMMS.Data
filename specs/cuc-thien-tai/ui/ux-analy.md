# UX analy — cuc-thien-tai (mobile hub · Phòng chống thiên tai)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-thien-tai-control-hint.md` · `cuc-thien-tai-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7` · pending `#9A6700` wash  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /cuc/thien-tai · auth required)
  → guest → login next=/cuc/thien-tai
  → #sc-cuc-thien-tai DES-MOB-CUC-THIEN-TAI LAY-STORM PH-HUB data-testid=cuc-thien-tai   ← this pack
  → heroPhoto decorative (≠ map)
  → rowDoc|Forecast|Work|Result → no-op placeholder
  → ?focus=stormDoc|stormForecast|stormWork|stormResult (+ short) → scroll · không route mới
  → navBack → cuc-dbvn / twin /hoat-dong
  → tabs: none trên content
  → không child form / sheet / Lưu / invent list route
```

**Cấm** invent tab · invent listDeferred screen · invent row `to` · reorder rows lệch web · gộp twin body.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-THIEN-TAI `#sc-cuc-thien-tai` | Phòng chống thiên tai | TopBar + hero + RowList HIG | TopAppBar + hero + M3 rows OK | 4 placeholder |
| DES-MOB-CUC-THIEN-TAI-HUB `PH-HUB` | Row hub | PlaceholderRow stack | same copy | all pending |

## 3. Zone

### DES-MOB-CUC-THIEN-TAI `#sc-cuc-thien-tai`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Back | Quay lại | A `#nav-back` | `LinmTopBar` back | same |
| Title | Phòng chống thiên tai ≥16 | A `#page-title` | title | same |
| Hero | storm decorative | A `#hero-photo` | Image asset | same |
| Row doc | Văn bản chỉ đạo · sub · pending | B `#row-doc` | `LinmListRow` placeholder | same |
| Row forecast | Dự báo · sub · pending | B `#row-forecast` | same | same |
| Row work | Hoạt động · sub · pending | B `#row-work` | same | same |
| Row result | Kết quả · sub · pending | B `#row-result` | same | same |
| Pending | Chưa có màn hình. 13 | B `.row-pending` | caption | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | hero + 4 rows · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A home API |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** · hero ≠ map |
| leave dirty | **N/A** (không form) |
| guest | navigate login `next=/cuc/thien-tai` · **cấm** `alert` |
| tap row* | toast optional pending · **không** push |
| unknown `?focus=` | không scroll · hub đủ |

## 4. Copy SSOT

Phòng chống thiên tai · Văn bản chỉ đạo · Các văn bản, chỉ thị… · Dự báo · Thông tin dự báo… · Hoạt động · Công tác chuẩn bị… · Kết quả · Tổng hợp, đánh giá… · Chưa có màn hình. · Quay lại

**Cấm trên máy:** «Có mạng» · device label · «· Android» title · foot Gói · invent row route label · invent FAB/export · hard-code lệch LOOKUP.

## 5. Brand

Primary `#0C84C0` · sky wash `#0B4F8A`/`#2A9AD4` · white rows · caption gray · surface `#F2F2F7` · pending amber wash.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator · **cấm** GIS chrome trên hero.

## 6. Signal

| Signal | Rule |
|--------|------|
| Tap target | ≥44×44 iOS · ≥48 dp Android |
| Title / row | ≥16 |
| Sub / pending | 13 |
| Contrast | label trên white / surface đạt |

## 7. Dual parity

Cùng copy VN · cùng 4 row id · cùng pending · cùng zones `LAY-STORM`/`PH-HUB`/`#sc-cuc-thien-tai` · cùng auth · cùng focus keys · cùng icons doc/sun/gear/bars · cùng hero cite.  
Chrome only: status bar / TopBar vs TopAppBar / corner radius.

## 8. A11y

| Item | Rule |
|------|------|
| Back | `aria-label` Quay lại |
| heroPhoto | decorative · `alt=""` / a11y hidden |
| row* | article/button disabled-feel · announce title + pending |
| Focus | scrollIntoView · không trap |

## 9. Handoff

| Next | Artifact |
|------|----------|
| SA | `be/solution-discovery.md` · api none · **cấm** invent Forecast* BE |
| compact | `handoff/design-compact.md` |
| Dev | dual implement · LOOKUP + hero + 4 placeholder · auth gate |
| QA | AC-HUB-01..07 · AC-OUT-01 · e2e queued |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=cuc-thien-tai · generatedAt=2026-11-19T05:42:15.000Z · taskId=task_755e2468 · contentHash=sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba · versionGate=ok
