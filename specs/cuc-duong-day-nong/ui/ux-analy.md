# UX analy — cuc-duong-day-nong

**Sources:** prototype/ios · prototype/android · ui/design.md · DA control-hint + real-data (hash skip) · PO requirement  
**Brand tokens:** primary `#0560b8` · org deep `#0b4f97` · hot `#e31c3d` · pin `#1d6adf` · surface `#F2F2F7`

## 1. IA

Hub `cuc` (door Đường dây nóng) → push `#sc-cuc-hotline`  
- Sheet static · tabs: **none**  
- Leave: N/A · Back → hub `cuc`  
- CTA → feature `phan-anh` (sibling · không form trên owner)

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-HOTLINE / `#sc-cuc-hotline` | Đường dây nóng | inline title 17 · back «Cục» | TopAppBar ~20 · Up icon | Gửi phản ánh, kiến nghị |

## 3. Zone

### DES-MOB-HOTLINE

| Zone | Demo (user thấy) | Map row (html-to-native-map) | SwiftUI | Compose |
|------|------------------|------------------------------|---------|---------|
| Header HOT-06 | Back + **Đường dây nóng** | A `.nav-bar` / `.top-bar` | `LinmTopBar` | same |
| Hero HOT-01 | ảnh hotline | B `img` bandHot | `LinmHeroImage` | same |
| Org HOT-02 | **Cục Đường bộ Việt Nam** | B `h2` | `LinmSectionTitle` | same |
| Hotline HOT-03 | Hotline: + **1900 545 570** | B `.num` `tel:` | `LinmListRow` + openURL | same |
| Address HOT-04 | Địa chỉ: + Ô D20… | B `.ttl` | `LinmListRow` | same |
| CTA HOT-05 | **Gửi phản ánh, kiến nghị** | A `.send` | `LinmPrimaryButton` | same |

**States:** default · offline (vẫn mở) · dialer OS · permission N/A · leave N/A · loading N/A · empty N/A

## 4. Copy SSOT

Nhãn từ LOOKUP_STATIC / HotlinePage — không invent.

| Key | Copy |
|-----|------|
| hot | Đường dây nóng |
| org | Cục Đường bộ Việt Nam |
| hotline | Hotline: |
| number | 1900 545 570 |
| address | Địa chỉ: |
| addressValue | Ô D20 KĐT mới Cầu Giấy, Phường Cầu Giấy, TP. Hà Nội |
| mail | Gửi phản ánh, kiến nghị |

**Cấm trên máy:** watermark Gói · «Có mạng» · device label «iPhone» · fake dialer success · số ≠ SSOT.

## 5. Brand

| Token | Hex |
|-------|-----|
| Primary CTA | `#0560b8` |
| Org title | `#0b4f97` |
| Hotline / sqRed | `#e31c3d` |
| Pin | `#1d6adf` |
| Surface | `#F2F2F7` |
| Success / warn / danger | HIG/M3 semantic — **cấm** skin đỏ CCCD ngoài hotline accent web |

## 6. Signal

N/A — không Home network pill trên pack này.

## 7. Pictogram

| `#i-*` | Motif | SF | Material |
|--------|-------|----|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | chevron.left | ArrowBack |
| `#i-phone` | PhoneWhite web | phone.fill | Phone |
| `#i-pin` | Pin web | mappin.circle.fill | Place |
| `#i-pen` | Pen web | pencil | Edit |

**Cấm** invent glyph ngoài bộ trên · dual cùng `d=`.

## 8. Motion

Không `/wf-anim` — static sheet · không expect anim.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **không** re-scan DemoRoot · dùng DA+PO |
| GAP-MOB-ACT-06 | CTA → phan-anh | route only · sibling pending_confirm · **cấm** auto start |
| — | Back «Cục» vs icon-only | platform chrome OK |
| — | CTA radius 12 vs 24 | platform OK |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 skillVersion=2026.11.15.2 -->
