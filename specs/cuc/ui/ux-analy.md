# UX analy — cuc (mobile hub · Public Cục)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-control-hint.md` · `cuc-real-data.md`  
**Brand tokens:** sky `#0B4F8A` → `#0C84C0` → `#2A9AD4` · mark `#FFFFFF` · door card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry shell / deep-link /cuc · guest hoặc signed-in)
  → #sc-cuc DES-MOB-CUC LAY-M1 data-testid=cuc-public-home   ← this pack
  → doorInfo → cuc-thong-tin | login next=/cuc/thong-tin
  → doorWork → cuc-dbvn | login next=/cuc/dbvn (+ Lock · workSub)
  → doorHot → cuc-duong-day-nong (public)
  → tabs: none trên content · ShellTabBar shared_kit chrome only
  → không child form / sheet (GAP-MOB-ACT-02)
```

**Cấm** invent tab · reorder doors · gộp InfoHub / hotline body.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC `#sc-cuc` | Trang chủ Cục | sky full · no back title product | sky full · M3 surface OK | 3 doors |
| DES-MOB-CUC-BRAND | Brand | logo · org · map · mark | same copy | display |
| DES-MOB-CUC-DOORS | Cửa | 3 door rows HIG | 3 door rows M3 | nav |

## 3. Zone

### DES-MOB-CUC `#sc-cuc`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Brand logo | logoRing RMMS | A `.logo-ring` / `img` | `Image` asset | `Image` / `AsyncImage` |
| Brand org | Cục Đường bộ Việt Nam ≥16 | A `.brand-org` | `LinmSectionTitle` | same |
| Brand orgEn | Vietnam Road Administration 13 | A `.brand-org-en` | `Text` caption | `Text` |
| Flag / bar | decorative divider | A `.flag-line` | `Divider`/shape | same |
| Map stage | homeMap decorative | A `.home-map` `img` | `Image` · **≠** GIS | same |
| Mark | AI-RMMS | A `.brand-mark` | `LinmBrandMark` / H1 | same |
| Door info | Thông tin về hệ thống đường bộ · road · › | B `.door` `#door-info` | `LinmHubTile`/row | same |
| Door work | Hoạt động quản lý, bảo trì đường bộ · Lock · workSub · › | B `.door` `#door-work` | row + Lock | same |
| Door hot | Đường dây nóng · phone · › | B `.door` `#door-hot` | row | same |
| Shell tabs | shared_kit (optional) | C `.tabbar` | `ShellTabBar` | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | brand + 3 doors · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP |
| error | N/A home API · sibling fail = blocker feature đó |
| offline | hub **vẫn mở** · **cấm** full-screen block |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form) |
| guest door info/work | navigate login `next=` đúng path · **cấm** `alert` |
| signed-in door | push sibling slug |

## 4. Copy SSOT

Cục Đường bộ Việt Nam · Vietnam Road Administration · AI-RMMS · Thông tin về hệ thống đường bộ · Hoạt động quản lý, bảo trì đường bộ · Dành cho cán bộ được cấp quyền · Đường dây nóng

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» / foot Gói · device label · proto tap-cycle tín hiệu · «gen realapp» · invent door label lệch LOOKUP.

## 5. Brand

Sky gradient `#0B4F8A`→`#0C84C0`→`#2A9AD4` · primary `#0C84C0` · white mark · white door cards · caption gray.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator ngoài shared_kit.

## 6. Signal

**N/A** trên `#sc-cuc` — không capsule tín hiệu (chrome shared_kit nếu shell có · **không** tap cycle).

## 7. Pictogram

| Control | Motif demo / web | SF Symbol | Material |
|---------|------------------|-----------|----------|
| doorInfoIcon | road | `road.lanes` | `AddRoad` / `AltRoute` |
| doorWorkIcon | SafetyGear | `wrench.and.screwdriver` | `Engineering` |
| doorWork Lock | Lock | `lock.fill` | `Lock` |
| doorHotIcon | PhoneWhite | `phone.fill` | `Phone` |
| doorChevron | › | `chevron.right` | `ChevronRight` |
| logoRing | logo.svg | asset | asset |

**Cấm** invent glyph · Must GAP-MOB-ICON-* = closed khi reuse web motif.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade brand + doors | same |
| Door tap | push / login nav | same |
| Offline | no block animation | same |

**Cấm** noise infinite pulse trên door.

## 9. Dev checklist (parity)

- [ ] Dual prototype path `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- [ ] Cùng 3 door copy LOOKUP · auth gate info/work · hot public
- [ ] Type: org/door ≥16 · orgEn/workSub/tab 13
- [ ] `map:none` — homeMap decorative only
- [ ] BFF none · **cấm** invent home API
- [ ] **Cấm** WebView · alert · watermark Gói · device label title
- [ ] Sibling `pending_confirm` không start trong pack
- [ ] Packet cite `ui/html-to-native-map.md` mỗi field §3

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| generatedAt | 2026-11-18T14:57:34.000Z |
| taskId | `task_39fa3e60` |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
