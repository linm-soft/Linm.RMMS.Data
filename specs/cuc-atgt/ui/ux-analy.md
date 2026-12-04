# UX analy — cuc-atgt (mobile hub · An toàn giao thông)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-atgt-control-hint.md` · `cuc-atgt-real-data.md`  
**Brand tokens:** primary `#0C84C0` · safety `#0A3D6B`/`#1A7AB8` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7` · pending `#9A6700` wash  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /cuc/atgt · auth required)
  → guest → login next=/cuc/atgt
  → #sc-cuc-atgt DES-MOB-CUC-ATGT LAY-ATGT PH-HUB data-testid=cuc-atgt   ← this pack
  → heroPhoto decorative (≠ map)
  → rowReport|rowResult → no-op placeholder
  → ?focus=safetyReport|safetyResult (+ short report/result) → scroll · không route mới
  → navBack → cuc-dbvn / twin /hoat-dong
  → tabs: none trên content
  → không child form / sheet / Lưu / invent list route
```

**Cấm** invent tab · invent listDeferred screen · invent row `to` · reorder rows lệch web · gộp twin body · asset ATGT tile.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-ATGT `#sc-cuc-atgt` | An toàn giao thông | TopBar + hero + RowList HIG | TopAppBar + hero + M3 rows OK | 2 placeholder |
| DES-MOB-CUC-ATGT-HUB `PH-HUB` | Row hub | PlaceholderRow stack | same copy | all pending |

## 3. Zone

### DES-MOB-CUC-ATGT `#sc-cuc-atgt`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Back | Quay lại | A `#nav-back` | `LinmTopBar` back | same |
| Title | An toàn giao thông ≥16 | A `#page-title` | title · shield | same |
| Hero | safety decorative | A `#hero-photo` | Image asset | same |
| Row report | Báo cáo An toàn giao thông · sub · pending | B `#row-report` | `LinmListRow` placeholder | same |
| Row result | Kết quả xử lý · sub · pending | B `#row-result` | same | same |
| Pending | Chưa có màn hình. 13 | B `.row-pending` | caption | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | hero + 2 rows · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A home API |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** · hero ≠ map |
| leave dirty | **N/A** (không form) |
| guest | navigate login `next=/cuc/atgt` · **cấm** `alert` |
| tap row* | toast optional pending · **không** push |
| unknown `?focus=` | không scroll · hub đủ |

## 4. Copy SSOT

An toàn giao thông · Báo cáo An toàn giao thông · Tình hình tai nạn, sự cố, điểm đen, điểm tiềm ẩn TNGT trên các tuyến · Kết quả xử lý · Kết quả khắc phục bất cập hạ tầng, điểm đen, kiến nghị ATGT · Chưa có màn hình. · Quay lại

**Cấm trên máy:** «Có mạng» · device label · «· Android» title · foot Gói · invent row route label · invent FAB/export · hard-code lệch LOOKUP.

## 5. Brand

Primary `#0C84C0` · safety wash `#0A3D6B`/`#1A7AB8` · white rows · caption gray · surface `#F2F2F7` · pending amber wash.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator · **cấm** GIS chrome trên hero.

## 6. Signal

| Signal | Rule |
|--------|------|
| Tap target | ≥44×44 iOS · ≥48 dp Android |
| Title / row | ≥16 |
| Sub / pending | 13 |
| Contrast | label trên white / surface đạt |

## 7. Dual parity

Cùng copy VN · cùng 2 row id · cùng pending · cùng zones `LAY-ATGT`/`PH-HUB`/`#sc-cuc-atgt` · cùng auth · cùng focus keys · cùng icons shield/chart/bars · cùng hero cite.  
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
| SA | `be/solution-discovery.md` · api none · **cấm** invent Safety* BE |
| compact | `handoff/design-compact.md` |
| Dev | dual implement · LOOKUP + hero + 2 placeholder · auth gate |
| QA | AC-AUTH · AC-HUB-STATIC · AC-FOCUS/BACK · AC-OFFLINE · AC-OUT · e2e queued |

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=cuc-atgt · generatedAt=2026-11-19T07:00:00.000Z · taskId=task_e1eaf23f · contentHash=sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 · versionGate=ok
