# UX analy — cuc-nghiem-thu (mobile hub · Nghiệm thu, thanh toán)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-nghiem-thu-control-hint.md` · `cuc-nghiem-thu-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7` · pending `#9A6700` wash  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /cuc/nghiem-thu · auth required)
  → guest → login next=/cuc/nghiem-thu…
  → #sc-cuc-nghiem-thu DES-MOB-CUC-NGHIEM-THU LAY-NT PH-HUB data-testid=cuc-nghiem-thu   ← this pack
  → tileAccept → cuc-nghiem-thu-danh-sach
  → tilePay → no-op placeholder
  → ?focus=acceptPay|pay → scroll tilePay · không route mới
  → navBack → cuc-dbvn / twin /hoat-dong
  → tabs: none trên content
  → không child form / sheet / Lưu / invent pay route
```

**Cấm** invent tab · invent PhPay screen · reorder tiles lệch web · gộp list/detail body.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-NGHIEM-THU `#sc-cuc-nghiem-thu` | Nghiệm thu, thanh toán | TopBar + RowList tiles HIG | TopAppBar + M3 tiles OK | 1 live + 1 placeholder |
| DES-MOB-CUC-NGHIEM-THU-HUB `PH-HUB` | Tile hub | HubTile stack | same copy | accept nav · pay pending |

## 3. Zone

### DES-MOB-CUC-NGHIEM-THU `#sc-cuc-nghiem-thu`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Back | Quay lại | A `#nav-back` | `LinmTopBar` back | same |
| Title | Nghiệm thu, thanh toán ≥16 | A `#page-title` | title | same |
| Tile accept | Nghiệm thu · sub · chevron | B `#tile-accept` | `LinmHubTile` live | same |
| Tile pay | Thanh toán · sub · pending | B `#tile-pay` | `LinmHubTile` placeholder | same |
| Pending | Chưa có màn hình. 13 | B `#tile-pay-pending` | caption | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | 2 tiles · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A home API · sibling fail = blocker feature đó |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form) |
| guest | navigate login `next=/cuc/nghiem-thu…` · **cấm** `alert` |
| tap accept | push `cuc-nghiem-thu-danh-sach` |
| tap pay | toast optional pending · **không** push |
| unknown `?focus=` | không scroll · hub đủ |

## 4. Copy SSOT

Nghiệm thu, thanh toán · Nghiệm thu · Quản lý hồ sơ, biên bản, kết quả nghiệm thu công tác bảo trì · Thanh toán · Quản lý hồ sơ, khối lượng, giá trị và tình hình thanh toán hợp đồng bảo trì · Chưa có màn hình. · Quay lại

**Cấm trên máy:** «Có mạng» · device label · «· Android» title · foot Gói · invent pay route label · invent FAB/export · hard-code lệch LOOKUP.

## 5. Brand

Primary `#0C84C0` · sky wash `#0B4F8A`/`#2A9AD4` · white cards · caption gray · surface `#F2F2F7` · pending amber wash.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator.

## 6. Signal

| Signal | Rule |
|--------|------|
| Tap target | ≥44×44 iOS · ≥48 dp Android |
| Title / tile | ≥16 |
| Sub / pending | 13 |
| Contrast | label trên white / surface đạt |

## 7. Dual parity

Cùng copy VN · cùng tileAccept/tilePay · cùng pending · cùng zones `LAY-NT`/`PH-HUB`/`#sc-cuc-nghiem-thu` · cùng auth · cùng focus keys · cùng icons.  
Chrome only: status bar / TopBar vs TopAppBar / corner radius.

## 8. A11y

| Item | Rule |
|------|------|
| Back | `aria-label` Quay lại |
| tileAccept | button · announce title + sub · nav |
| tilePay | article/button disabled-feel · announce title + pending |
| Focus | scrollIntoView · không trap |

## 9. Handoff

| Next | Artifact |
|------|----------|
| SA | `be/solution-discovery.md` · api none · **cấm** invent PhPay BE |
| compact | `handoff/design-compact.md` |
| Dev | dual implement · LOOKUP + nav accept · placeholder pay |
| QA | AC-HUB-01..08 · e2e queued |

**reviewUrlIos** = `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/ios/index.html#sc-cuc-nghiem-thu`  
**reviewUrlAndroid** = `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/android/index.html#sc-cuc-nghiem-thu`

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=cuc-nghiem-thu · generatedAt=2026-11-19T05:20:00.000Z · taskId=task_57698ec6 · status=confirmed
