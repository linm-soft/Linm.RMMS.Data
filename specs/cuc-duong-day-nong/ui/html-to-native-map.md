# html-to-native-map — cuc-duong-day-nong

**Sources:** dual `#sc-cuc-hotline` · DA controlHint · PO HOT-00…HOT-06 · map skill `mobile-ui-ux-analy/example/html-to-native-map.md`  
**Cấm** WebView bọc HTML · invent hotline API · ERP.* · `mfeStdUrl` · gộp form `phan-anh`

| Demo | Zone | HTML / token | iOS kit | Android kit | Notes |
|------|------|--------------|---------|-------------|-------|
| DES-MOB-HOTLINE | Header HOT-06 | `.nav-bar` / `.top-bar` · `.nav-title` | `LinmTopBar` | same | title 17 / ~20 · **cấm** badge P1/P2 |
| DES-MOB-HOTLINE | Back | `.nav-btn` + `#i-chevron-left` · text «Cục» (iOS) | leading | `icon-btn` Up | pop hub `cuc` |
| HOT-01 | Hero | `.band-hot` `img` | `LinmHeroImage` | same | `bg-hotline.jpg` |
| HOT-02 | Org | `h2` | `LinmSectionTitle` | same | ≥16 · `#0b4f97` |
| HOT-03 | Hotline row | `.pill` + `.num` `a[href=tel:]` | `LinmListRow` + `openURL` | Intent dial | label 13 / num ≥16 · `#i-phone` |
| HOT-04 | Address row | `.pill` + `.ttl` | `LinmListRow` | same | label 13 / body ≥16 · `#i-pin` |
| HOT-05 | CTA | `.send` button | `LinmPrimaryButton` | same | NavLink `/phan-anh` · `#i-pen` |
| Offline | Banner | `#offline-banner` | optional review only | same | native: sheet vẫn mở · **cấm** ship banner process |

## CSS token (ý nghĩa — không clone px)

| CSS demo | Native |
|----------|--------|
| `--blue` / `--md-primary` `#0560b8` | brand primary CTA |
| `--org` `#0b4f97` | section title |
| `--hot` / `.sq-red` `#e31c3d` | hotline accent (web SSOT) |
| `--pin` `#1d6adf` | pin fill |
| `--surface` `#F2F2F7` | page background |
| `.k` 13 / `.ttl` 16 / `.num` 22 / `.send` 16 / title 17 | Dynamic Type / M3 scale |
| `.send` radius 12 (iOS) / 24 (Android) | platform CTA shape OK |

## JS hành vi → native

| Demo JS | Native |
|---------|--------|
| `href=tel:1900545570` | OS dialer · **cấm** fake toast success |
| `#btn-mail` → toast `→ /phan-anh` | Navigation push / deep-link `phan-anh` |
| `#btn-back` → toast hub Cục | pop `NavigationStack` / `NavController` → hub `cuc` |
| `?offline=1` banner | sheet vẫn render static · **không** GET |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Sheet | **none** · LOOKUP_STATIC + asset |
| Dial | OS `tel:` derived |
| CTA | sibling `phan-anh` cite only |

**Cấm** invent `GET/POST …/hotline` · `FeedbackController` · ERP.* · app `:5101` hotline.

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| generatedAt | 2026-11-18T14:45:00.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
| taskId | `task_46b16c30` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
