# Design — cuc-duong-day-nong (mobile sheet)

| Field | Value |
|-------|-------|
| feature | `cuc-duong-day-nong` |
| title | [Mobile] Đường dây nóng |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON) |
| design_confirm | **approve** (`task_46b16c30`) |
| packKind | **`sheet`** (PO · URL-MAP · static · **cấm** bottom-sheet chrome) |
| changeScope | `new_page` (native) · web HotlinePage live |
| formPattern | **N/A** (static · no dirty form) |
| stack | `native_dual` |
| taskId | `task_46b16c30` |
| priorPo | `po/requirement.md` **confirmed** |
| priorDa | `_data-analy/cuc-duong-day-nong-{control-hint,real-data}.md` **done** · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHash | `sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002` |
| real_view_parity | `v1` · web peer `/cuc/duong-day-nong` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · **cấm** e2e / `yarn start:std` / build ở Design |
| kit_missing_confirm | **N/A** — kit map đủ (`LinmTopBar` · `LinmHeroImage` · `LinmSectionTitle` · `LinmListRow` · `LinmPrimaryButton`) |
| skillVersion | `2026.11.15.2` |
| rulesVersion | `2026.11.15.2` |
| schemaVersion | `1` |
| updatedAt | `2026-11-18T14:45:00.000Z` |

Native sheet public Cục: hero `bg-hotline.jpg` + org + hotline `tel:` + địa chỉ + CTA → `phan-anh`. Khớp web `HotlinePage.tsx` / LOOKUP_STATIC. Offline mở · **không** GET/BFF · **không** gộp form phản ánh.

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact iOS | `ui/prototype/ios/index.html` |
| Artifact Android | `ui/prototype/android/index.html` |
| Hero asset | `ui/prototype/shared/bg-hotline.jpg` (web cite) |
| Form zones | N/A · static sheet |
| SSOT | control-hint · real-data §B · PO HOT-00…HOT-06 · `artifact-prefix.md` |
| **reviewUrl iOS** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/ios/index.html` |
| **reviewUrl Android** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (sheet)

```
[HOT-06] Back (Cục) | Title Đường dây nóng
[HOT-01] Hero bandHot · bg-hotline.jpg
[HOT-02] orgTitle · Cục Đường bộ Việt Nam
[HOT-03] Phone pill · Hotline: · 1900 545 570 · tel:
[HOT-04] Address pill · Địa chỉ: · Ô D20… Hà Nội
[HOT-05] Primary CTA · Gửi phản ánh, kiến nghị → /phan-anh
```

## reviewUrl (dual)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/ios/index.html` |
| iOS offline | same + `?offline=1` | `…/ios/index.html?offline=1` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/android/index.html` |
| Android offline | same + `?offline=1` | `…/android/index.html?offline=1` |
| Web peer (cite) | `HotlinePage.tsx` · `/cuc/duong-day-nong` | cite only · **cấm** mfeStdUrl |

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | `#i-chevron-left` + label **Cục** | icon-btn chevron only (parity OK) |
| Title | **Đường dây nóng** 17 | TopAppBar ~20 |
| Shell | push từ hub `cuc` · **không** Tab 5 trên pack | same |
| pack tabs | **none** · **cấm** invent segment (`GAP-TAB-01`) | same |
| Surface | full screen `#sc-cuc-hotline` · `LAY-M4` | same |
| Badge | **cấm** P1/P2 / watermark | same |

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-HOTLINE` | Screen `#sc-cuc-hotline` | push hub cuc | same | `data-testid=cuc-hotline` |
| HOT-01 | bandHot | `LinmHeroImage` | same | `bg-hotline.jpg` |
| HOT-02 | orgTitle | `LinmSectionTitle` ≥16 | same | LOOKUP `org` |
| HOT-03 | hotlinePill | `LinmListRow` + `tel:` | same | label 13 / num ≥16 · `#i-phone` |
| HOT-04 | addressPill | `LinmListRow` | same | label 13 / body ≥16 · `#i-pin` |
| HOT-05 | btnMail | `LinmPrimaryButton` | same | nav `phan-anh` · `#i-pen` |
| HOT-06 | navBack | `LinmTopBar` leading | Up | pop hub `cuc` |

## SF ↔ Material icon

| `#i-*` | Motif (web HotlinePage) | SF Symbol | Material |
|--------|-------------------------|-----------|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | `chevron.left` | `ArrowBack` |
| `#i-phone` | PhoneWhite path web | `phone.fill` | `Phone` |
| `#i-pin` | Pin fill `#1d6adf` + white circle | `mappin.circle.fill` | `Place` |
| `#i-pen` | Pen stroke web | `pencil` | `Edit` |

**Cấm** invent `#i-*` ngoài Phone / Pin / Pen / chevron · **cấm** lệch `d=` dual (`GAP-MOB-ICON-*`).

## Copy VN (SSOT — parity dual)

| Key | Copy |
|-----|------|
| Title | **Đường dây nóng** |
| Back (iOS) | **Cục** |
| orgTitle | **Cục Đường bộ Việt Nam** |
| hotlineLabel | **Hotline:** |
| hotlineNumber | **1900 545 570** |
| addressLabel | **Địa chỉ:** |
| addressValue | **Ô D20 KĐT mới Cầu Giấy, Phường Cầu Giấy, TP. Hà Nội** |
| Primary | **Gửi phản ánh, kiến nghị** |
| Offline banner | **Đang offline · nội dung tĩnh vẫn mở** (reviewer only · `?offline=1`) |

**Cấm ship:** watermark Gói · device label «iPhone»/«· Android» · «Có mạng» · fake toast dialer success · invent số ≠ `1900 545 570`.

## Kit map

| Demo | Kit iOS+Android | Notes |
|------|-----------------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | leading chevron · title |
| `.band-hot` | `LinmHeroImage` | asset `bg-hotline.jpg` |
| `h2` org | `LinmSectionTitle` | color brand deep |
| `.pill` hotline/address | `LinmListRow` | PhoneLink / Text |
| `.send` | `LinmPrimaryButton` | NavLink → `phan-anh` |
| Icons | SF ↔ Material table | reuse web motifs |

### kit_missing_confirm

**N/A** — control đã map (`GAP-MOB-ACT-05`).

## controlHint ↔ DES

Khớp DA control-hint + PO §9 · UNCLEAR=**none**. 1 màn / actions: dial · CTA nav · back — **cấm** AC submit `phan-anh` trên slug.

## BFF (Design note · SA)

| Zone | Method · Path |
|------|----------------|
| Sheet body | **none** · static LOOKUP |
| Hotline dial | OS `tel:1900545570` |
| CTA mail | sibling `phan-anh` · cite URL-MAP `POST /incident/incidents` · **không** bind slug này |

**Cấm** invent `GET/POST …/hotline` · ERP.* · `mfeStdUrl`.

## Out of pack

| Item | Owner |
|------|-------|
| Form phản ánh / POST incident | sibling `phan-anh` · `pending_confirm` · **cấm** auto start |
| Hub `cuc` door | reuse · **cấm** enqueue |
| Web HotlinePage | peer SSOT copy |

## Device AC (pass)

| AC | Pass |
|----|------|
| Typography 13/16 | yes |
| Frame ≤430 dual | 390 / 412 |
| Offline open | yes · `?offline=1` |
| Leave dirty | N/A |
| Dialer OS · no fake success | yes |
| No watermark | yes |
| Phone dialer P1 | `tel:` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:45:00.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
| taskId | task_46b16c30 |
