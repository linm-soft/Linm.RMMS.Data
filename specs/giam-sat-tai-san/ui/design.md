# Design — giam-sat-tai-san (mobile hub · Thông tin tài sản / Giám sát)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_1308c045`  
> `/agent-design-mobile` · packKind=`hub` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `giam-sat-tai-san` |
| Title | [Mobile] Thông tin tài sản (BY-URL `/giam-sat/tai-san`) |
| Role | `design` |
| thisAction | Hub dash RO · zones `GSTS-00`…`GSTS-07` · `#sc-supervise-asset-dash` · Live GET `gis/summary-by-type` |
| peerP1 | ≠ AssetHub `tai-san` · ≠ `cuc-tai-san` · cite only · **không** overwrite |
| kit_missing_confirm | **N/A** — kit dual sẵn (`LinmTopBar` · Segment · Wallet/dash total · `LinmListRow`/`LinmRichCard` · Empty/Error · `LinmPrimaryButton`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/ios/index.html#sc-supervise-asset-dash` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tai-san/ui/prototype/android/index.html#sc-supervise-asset-dash` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `SuperviseAssetDashPage` zones `GSTS-*` |
| formPattern | N/A (hub · no submit) |
| analyHash | skip · DA `task_fece9d2c` · contentHash gate |
| updatedAt | `2026-11-20T02:05:00.000Z` |
| taskId | `task_1308c045` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/giam-sat-tai-san.md` |
| DEM | **N/A** · web zones `GSTS-*` (hash skip) |
| CH | `_data-analy/giam-sat-tai-san-control-hint.md` |
| RD | `_data-analy/giam-sat-tai-san-real-data.md` §A+§B PASS |
| AT | `_data-analy/giam-sat-tai-san-action-tree.md` |
| BFF | `_data-analy/giam-sat-tai-san-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| WEB | `SuperviseAssetDashPage.tsx` · LOOKUP · Gis `summary-by-type` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent `giam-sat-tai-san` ctrl / ERP.* / typed CRUD / FilterBar / export / map-on-slug / gộp AssetHub / primary `asset/road-assets/summary-by-type` / fake counts.

## 1. Pattern

| Surface | Hub scroll · guest Empty **hoặc** staff segment + total + type rows · **tabs: none** in-page |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | Push từ `giam-sat` · `LinmTopBar` back+title · Shell Tab **giữ** · **cấm** invent tab |
| Action this slug | Auth gate · Live total + rows · typeRow → `tai-san-danh-sach?type=` · segMap → `ban-do` · empty/error+Retry |
| BFF | `GET gis/summary-by-type` · prefix `mobile-bff/api/v1` |
| Offline | Hub **mở** · error+Retry · **cấm** fake counts · **cấm** full-screen block khi có chrome |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-GSTS` `#sc-supervise-asset-dash` | Thông tin tài sản | guest **hoặc** staff dash |
| `GSTS-01` navBack | (list) | pop → `giam-sat` |
| `GSTS-02` guest* | Đăng nhập để xem… | CTA → `dang-nhap` · **không** GET |
| `GSTS-03` segList/Map | Danh sách / Bản đồ | list=this · map → `ban-do` |
| `GSTS-04` total* | Tổng số + count | Live `totalCount` / sum |
| `GSTS-05` typeRow* | icon · label · count | → `tai-san-danh-sach?type=` |
| `GSTS-06` empty* | Chưa có số liệu… | empty OK · **cấm** fake |
| `GSTS-07` err*/Retry | Không tải… · Thử lại | re-GET |

### IA lock

```
Cold / deep-link /giam-sat/tai-san
  guest → guestMsg + Đăng nhập → dang-nhap · không GET · ẩn total/rows
  staff → TopBar back + «Thông tin tài sản»
    appear: GET gis/summary-by-type
    segment Danh sách ON · Bản đồ → push ban-do
    total Live · typeRow sort count desc · tap → tai-san-danh-sach?type=
    items empty → EmptyState GSTS-06
    GET fail / offline → error + Retry GSTS-07 · cấm fake
    label/icon = client map (LABEL-01) · cấm invent label API
  back → giam-sat
  tabs: none · shell tab giữ
```

**Cấm** invent FAB · FilterBar · export · CRUD · map engine on slug · start sibling queue (NAV-01 cite done).

## 3. Field inventory (kit dual)

| id | VN | Kit dual | SF ↔ Material | Notes |
|----|----|----------|---------------|-------|
| pageTitle | Thông tin tài sản | `LinmTopBar` | — | LOOKUP · GSTS-00 |
| navBack | Giám sát | `LinmTopBar` Back | chevron.left ↔ ArrowBack | → giam-sat · GSTS-01 |
| guestMsg | Đăng nhập để xem thông tin tài sản. | EmptyChrome | — | GSTS-02 |
| guestLogin | Đăng nhập | `LinmPrimaryButton` | — | → dang-nhap |
| segList | Danh sách | Segment | — | GSTS-03 this ON |
| segMap | Bản đồ | Segment | map ↔ Map | → ban-do |
| totalLabel | Tổng số | Text 13 | — | GSTS-04 |
| totalCount | (n) | Text 22 | — | Live vi-VN |
| typeIcon | (icon) | AssetIcon | per assetCode | LABEL-01 client |
| typeName | (loại) | Text 15 | — | assetTypeLabel |
| typeCount | (n) | Text 15 | — | Live count |
| typeRow | (card) | `LinmListRow` / RichCard | — | → list?type= · GSTS-05 |
| loading | Đang tải… | Progress / Text 13 | — | inline |
| emptyTitle | Chưa có số liệu tài sản | EmptyState | — | GSTS-06 |
| emptyHint | Chưa có loại tài sản để hiển thị. | Text 13 | — | |
| errMsg | Không tải thông tin tài sản | Text 15 | — | GSTS-07 |
| btnRetry | Thử lại | `LinmPrimaryButton` | — | re-GET |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | topbar · segment · CTA |
| Deep | `#086A9A` | total accent / icon chip |
| Sky | `#2A9AD4` | soft accent |
| Surface | `#F2F2F7` | nền iOS |
| Card | `#FFFFFF` | rows · total card |
| Label | `#1C1C1E` | text |
| Muted | `#8E8E93` | caption · hint |

**Cấm** skin CCCD · **cấm** M3 tím indicator ngoài shared_kit.

## 5. States

| State | UI |
|-------|-----|
| guest | gate + CTA · **không** GET |
| loading | «Đang tải…» inline · **cấm** full-screen block chrome |
| OK | total Live + type rows (count desc) |
| empty | GSTS-06 · hub mở · **cấm** fake |
| error / offline | GSTS-07 + Retry · **cấm** fake counts |
| leave dirty | N/A |

## 6. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `#sc-supervise-asset-dash` · `GSTS-01`…`GSTS-07` |
| Form zones | N/A |
| SSOT | control-hint · real-data · PO |
| **reviewUrl** | dual `file://` ở header |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

Board label **`ios/`** · **`android/`** (`GAP-MOB-DES-PFX-01`).  
Prototype: `#guest` → gate · default staff + sample rows · `#seg-map` → toast nav ban-do · typeRow → toast nav list?type= · `#error` / `#empty` mode toggles.

## 7. Cấm

| ❌ | ✅ |
|----|-----|
| mfeStdUrl / start:std / e2e ở role này | dual `file://` prototype |
| invent giam-sat-tai-san / ERP.* | GET `gis/summary-by-type` |
| typed CRUD / FilterBar / export / map-on-slug | hub RO + segment nav |
| hardcode fake counts | Live totalCount / sum |
| invent label API | client LABEL-01 map |
| primary road-assets/summary-by-type | Gis path only |
| gộp AssetHub / cuc-tai-san | cite peer only |
| re-scan demo HTML | hash skip · GAP-DES-DEMO-RESCAN-01 |
| window.alert / UIAlert / AlertDialog | Toast / inline error |

## 8. design_confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** |
| autoApprove | ON |
| board | dual prototype reviewUrl |
| next | `/agent-sa-mobile` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T02:05:00.000Z` |
| versionGate | ok |
| taskId | `task_1308c045` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
