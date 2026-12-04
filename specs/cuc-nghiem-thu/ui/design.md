# Design — cuc-nghiem-thu (mobile hub · Nghiệm thu, thanh toán)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu` |
| title | [Design] [Mobile] Nghiệm thu, thanh toán |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_57698ec6`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmHubTile` · ActivityIcon · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/ios/index.html#sc-cuc-nghiem-thu` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/ui/prototype/android/index.html#sc-cuc-nghiem-thu` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-19T05:20:00.000Z` |
| taskId | `task_57698ec6` |
| contentHash | sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e |
| hashSkip | **yes** — analy done · contentHash skip · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |
| analyHash | sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589 |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-nghiem-thu.md` |
| DA | `_data-analy/cuc-nghiem-thu-control-hint.md` · `cuc-nghiem-thu-real-data.md` · `cuc-nghiem-thu-action-tree.md` · `cuc-nghiem-thu-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `AcceptHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · PhAccept `paths.ts` · zones `LAY-NT` · `PH-HUB` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc-nghiem-thu/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent hub API / invent `to` pay / PhPay* / ERP.* / typed CRUD / gộp list/detail / re-scan demo.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · title + 1 live HubTile + 1 placeholder pay |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-NGHIEM-THU` `#sc-cuc-nghiem-thu` `LAY-NT` | Nghiệm thu, thanh toán | 2 tiles · `data-testid=cuc-nghiem-thu` |
| `DES-MOB-CUC-NGHIEM-THU-HUB` `PH-HUB` | Tile hub | tileAccept live · tilePay placeholder |

### IA lock

```
(entry /cuc/nghiem-thu · signed-in required)
  → guest → login next=/cuc/nghiem-thu…
  → #sc-cuc-nghiem-thu DES-MOB-CUC-NGHIEM-THU LAY-NT PH-HUB   ← this pack
  → tileAccept → push cuc-nghiem-thu-danh-sach (twin list khi /hoat-dong)
  → tilePay → no-op · pending «Chưa có màn hình.» · cấm invent to/PhPay
  → ?focus=acceptPay|pay → scrollIntoView tilePay · không route mới
  → navBack → pop cuc-dbvn (/cuc) · twin → /hoat-dong
  → tabs: none
  → không form / sheet / Lưu / filter Kind B / export FAB
  → twin hoat-dong-nghiem-thu = pending_confirm · cấm invent route (GAP-MOB-ACT-06)
  → sibling list+detail = done · chỉ nav · không embed body
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Nghiệm thu, thanh toán | Text | `LinmTopBar` | — | ≥16 · LOOKUP `acceptTitle` |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| tileAccept | Nghiệm thu | HubTile / NavLink | `LinmHubTile` | checklist / tasks | ≥16 · `id=accept` · `to` → `cuc-nghiem-thu-danh-sach` |
| tileAcceptSub | Quản lý hồ sơ, biên bản, kết quả nghiệm thu công tác bảo trì | Text | caption | — | 13 · LOOKUP `acceptListSub` |
| tileAcceptIcon | tasks | Icon | ActivityIcon `tasks` | `checklist` ↔ `TaskAlt` | — |
| tilePay | Thanh toán | HubTile placeholder | `LinmHubTile` | pay / receipt | ≥16 · `id=pay` · **no `to`** · `data-placeholder=1` |
| tilePaySub | Quản lý hồ sơ, khối lượng, giá trị và tình hình thanh toán hợp đồng bảo trì | Text | caption | — | 13 · LOOKUP `acceptPaySub` |
| tilePayPending | Chưa có màn hình. | Text | pending caption | — | 13 · LOOKUP `placeholder` |
| tilePayIcon | pay | Icon | ActivityIcon | `creditcard` ↔ `Payments` | — |
| focusScroll | ?focus=acceptPay\|pay | Scroll | chrome | — | scroll only |

Toast → `LinmToast`. **Cấm** invent tile thứ 3 · **cấm** invent glyph ngoài tasks/pay kit.

## 4. States

| State | UI |
|-------|-----|
| default | title + tileAccept live + tilePay placeholder · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A hub API |
| offline | hub **vẫn mở** sau auth |
| guest | Navigate login `next=/cuc/nghiem-thu…` · **cấm** `alert` |
| tap tileAccept | push `cuc-nghiem-thu-danh-sach` |
| tap tilePay | no-op · toast optional «Chưa có màn hình.» · **cấm** invent route |
| `?focus=acceptPay\|pay` | scrollIntoView `#tile-pay` |
| leave dirty | **N/A** |

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · icon chip · live tile |
| Sky deep | `#0B4F8A` | top wash |
| Sky mid | `#2A9AD4` | wash |
| Surface iOS | `#F2F2F7` | underlay |
| Surface Android | `#F2F2F7` / M3 `#FFFBFE` chrome OK | underlay |
| Card | `#FFFFFF` | hub tiles |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | subs 13 |
| Pending | `#9A6700` / wash `#FFF4E5` | tilePayPending |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói / «gen realapp».

## 6. Parity note (iOS ↔ Android)

Cùng copy VN LOOKUP · cùng 2 tile id · cùng zones `LAY-NT`/`PH-HUB`/`#sc-cuc-nghiem-thu` · cùng auth · cùng focus · cùng live vs placeholder.  
Chrome only: status bar / TopBar vs TopAppBar / corner radius / tap ≥44 vs ≥48.

## 7. OUT / cấm

- invent hub / PhPay API · invent `to` pay · ERP.* · mfeStdUrl · typed CRUD · Lưu · filter Zone C · export · FAB · gộp list/detail · re-scan demo (**GAP-DES-DEMO-RESCAN-01**) · tile thứ 3

## 8. Board / review

| Platform | Path |
|----------|------|
| iOS | `ui/prototype/ios/index.html#sc-cuc-nghiem-thu` |
| Android | `ui/prototype/android/index.html#sc-cuc-nghiem-thu` |

`design_confirm=approve` · autoApprove=ON · next role = SA (pending · **GAP-PKT-ROLE-01**).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:20:00.000Z |
| contentHash | sha256:a7c3e91f2b84d6e05f1a9c8b7d4e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e |
| versionGate | ok |
| taskId | `task_57698ec6` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
