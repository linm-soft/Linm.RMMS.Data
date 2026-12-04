# Design — cuc (mobile hub · Public Cục)

| Field | Value |
|-------|-------|
| feature | `cuc` |
| title | [Design] [Mobile] Trang chủ công khai Cục (AI-RMMS) |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_39fa3e60`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse brand + hub door kit dual (`LinmBrandMark` · `LinmSectionTitle` · `LinmHubTile` / door row · Lock · `ShellTabBar` `shared_kit` · `LinmToast`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html#sc-cuc` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html#sc-cuc` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-18T14:57:34.000Z` |
| taskId | `task_39fa3e60` |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc.md` |
| DA | `_data-analy/cuc-control-hint.md` · `cuc-real-data.md` · `cuc-action-tree.md` · `cuc-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `PublicHomePage.tsx` · `SkyLayout.tsx` · `lookupStatic.ts` · `data-testid=cuc-public-home` · `LAY-M1` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent home API / ERP.* / gộp sibling body.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Brand + 3 doors nav · auth gate info/work · hotline public |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** (static LOOKUP + assets) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC` `#sc-cuc` `LAY-M1` | Trang chủ Cục | brand + 3 doors · `data-testid=cuc-public-home` |
| `DES-MOB-CUC-BRAND` | Brand stack | logo · org · orgEn · flagLine · map stage · mark |
| `DES-MOB-CUC-DOORS` | 3 cửa | doorInfo · doorWork(+Lock) · doorHot |
| shellTabs | Shell chrome | `ShellTabBar` `shared_kit` · **cấm** enqueue |

### IA lock

```
(entry shell / deep-link /cuc)
  → #sc-cuc DES-MOB-CUC LAY-M1   ← this pack
  → doorInfo signed-in → push cuc-thong-tin
  → doorInfo guest → login next=/cuc/thong-tin
  → doorWork signed-in → push cuc-dbvn
  → doorWork guest → login next=/cuc/dbvn
  → doorHot → push cuc-duong-day-nong (public)
  → tabs: none (content) · shell-tabs shared_kit only
  → không child form / sheet (GAP-MOB-ACT-02 = none)
  → sibling pending_confirm = route đúng slug · cấm start (GAP-MOB-ACT-06)
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| logoRing | RMMS | Image | logo asset | — | — |
| brandOrg | Cục Đường bộ Việt Nam | Text | `LinmSectionTitle` | — | ≥16 |
| brandOrgEn | Vietnam Road Administration | Text | caption | — | 13 |
| brandBar / flagLine | (decorative) | Divider | chrome | — | — |
| homeMap | (map stage) | Image | Image decorative | — | full · `map:none` |
| brandMark | AI-RMMS | Text / Display | `LinmBrandMark` / H1 | — | hero |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | `LinmHubTile` / door row | road ↔ road motif | ≥16 |
| doorInfoIcon | road | Icon | reuse ActivityIcon `road` | `road.lanes` ↔ `AddRoad`/`AltRoute` | — |
| doorWork | Hoạt động quản lý, bảo trì đường bộ | HubDoor | `LinmHubTile` / door row | SafetyGear | ≥16 |
| doorWorkSub | Dành cho cán bộ được cấp quyền | Text | caption + Lock | `lock.fill` ↔ `Lock` | 13 |
| doorWorkIcon | SafetyGear | Icon | reuse web `SafetyGear` | `wrench.and.screwdriver` ↔ `Engineering` | — |
| doorHot | Đường dây nóng | HubDoor | `LinmHubTile` / door row | PhoneWhite | ≥16 |
| doorHotIcon | PhoneWhite | Icon | reuse web `PhoneWhite` | `phone.fill` ↔ `Phone` | — |
| doorChevron | › | Chrome | chevron | `chevron.right` ↔ `ChevronRight` | — |
| shellTabs | (tab bar) | ShellTabs | `ShellTabBar` | shared_kit | 13 |

Toast → `LinmToast`. **Cấm** invent glyph ngoài road / SafetyGear / PhoneWhite / Lock.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Sky deep | `#0B4F8A` | gradient top |
| Primary | `#0C84C0` | accent · door icon chip |
| Sky mid | `#2A9AD4` | gradient mid |
| Mark | `#FFFFFF` | brandMark on sky |
| Door card | `#FFFFFF` | door rows |
| Label | `#1C1C1E` | door titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | orgEn · workSub 13 |
| Lock | `#086A9A` | doorWork Lock |
| Surface iOS | `#E8F4FB` underlay | frame |
| Surface Android | `#E8F4FB` / M3 `#FFFBFE` chrome OK | frame |

**Cấm** skin đỏ CCCD · **cấm** M3 tím tab indicator invent · **cấm** watermark Gói / «gen realapp».

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| 3 doors + auth/public | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Door chrome | rounded card HIG | M3 elevated card OK |
| Shell tabs | SF tab | Material nav — chrome only · **cùng index** nếu hiện |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `LAY-M1` · brand · doors · shellTabs chrome |
| Form zones | N/A (hub) |
| SSOT | control-hint · real-data §A+§B · PO Screens |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html#sc-cuc` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html#sc-cuc` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[Brand] logoRing · brandOrg ≥16 · brandOrgEn 13 · flagLine · homeMap · brandMark
[Doors] doorInfo · doorWork(+Lock+workSub) · doorHot · chevron
[Chrome] ShellTabBar shared_kit (optional showSkyMenu) · tabs content = none
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent tab content · invent `#i-*` · invent `GET …/cuc/home`
- `UIAlert` / `AlertDialog` / `window.alert`
- Gộp sibling · start `pending_confirm` · submit Lưu trên hub
- Device label «iPhone»/«Android» như product title · Signal tap cycle
- Board prototype không prefix `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | **none** · Step 4b **N/A** |
| Open Q | none |
| Chain | roleOnly=design · **không** chain SA turn này (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** design chạy e2e |
| siblings | cuc-thong-tin · cuc-dbvn · cuc-duong-day-nong = **pending_confirm** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:57:34.000Z |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
| sources | cuc-control-hint · cuc-real-data · po/requirement · PUBLIC_LOOKUP_STATIC cite |
