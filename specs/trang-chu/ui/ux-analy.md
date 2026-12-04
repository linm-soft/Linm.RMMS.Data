# UX analy — trang-chu

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/trang-chu-control-hint.md` · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · sky `#2A9AD4` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Hash skip:** cấm re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

## 1. IA

```
Cold start → #sc-home
- Guest: HM-00 who=Khách · HM-06 FAQ/brand/login/privacy · ẩn DES-MOB-TABBAR · ẩn quick/supervise/grid/wallet
  → #sc-faq / #sc-privacy · back về guest Home · login toast Đăng nhập
- Staff: HM-00 companyId+signal · fullName · HM-01 View · HM-02 quick · LAY-SUP · HM-03/04 grid · HM-05 wallet · tab 5 Trang Chủ
  → tap sibling = LinmToast nhãn VN · cấm push
```

**Cấm** invent tab. Số tab = 5 · thứ tự: Trang Chủ · Tuần đường · Vấn đề · Công việc · Tôi. In-page tabs: **none**.

## 2. Màn

| DES / zone | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-TC `#sc-home` | Trang Chủ | Hero flush · guest ẩn tab | same | guest **hoặc** staff |
| HM-00 | Hero | capsule + large title | same | signal 4 hạng |
| HM-01 | View chip | chip | chip | toast Chọn vai trò |
| HM-02 | Quick 2 | `LinmQuickItem` | same | toast sibling |
| LAY-SUP | Giám sát | cards | cards | toast |
| HM-03 / HM-04 | Section + grid | `LinmHomeGrid` | same | toast |
| HM-05 | Wallet | `LinmWalletCard` | same | toast Tài sản |
| HM-06 | Guest dock | mid brand + dock | same | FAQ/login/privacy |
| `#sc-faq` | FAQ | overlay search | **cấm** M3 TextField | static |
| `#sc-privacy` | Privacy | overlay body | same | static |
| DES-MOB-TABBAR | Tab 5 | `LinmTabBar` staff | same | chrome |

## 3. Zone

### DES-MOB-TC

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| HM-00 | companyId + bars + hạng · fullName/Khách | `.pill` · `.heroName` | `LinmStatusCapsule` · `LinmLargeTitle` | same |
| HM-01 | View chip | `.heroView` | chrome chip | same |
| HM-02 | Điểm tuần · Ghi sự cố | `.heroCard` | `LinmQuickActions` | same |
| LAY-SUP | GS tuần đường / tuần kiểm | SuperviseHomeCard | card / `LinmHomeTile` | same |
| HM-03 | Nghiệp vụ thường dùng | `.sectionLabel` | `LinmSectionLabel` | same |
| HM-04 | Grid tiles roleCaps | `.grid` / `.tile` | `LinmHomeGrid` · `LinmHomeTile` | same |
| HM-05 | Hồ sơ tài sản live | `.wallet` | `LinmWalletCard` | same |
| HM-06 | FAQ · brand · login · privacy | GuestHome | sheet + PrimaryButton | same |
| Foot | watermark | — | **skip** | **skip** |
| Tab | 5 · staff | `.tabbar` | `LinmTabBar` · ẩn guest | same |
| Feedback | toast | toast | `LinmToast` | same |

**States:**

| State | Hành vi |
|-------|---------|
| default staff | GET profile · overview prefetch · wallet live · roleCaps filter |
| guest | «Khách» · không GET profile · FAQ/privacy/login |
| loading | bone hero name · **cấm** flash Khách · **cấm** BusyOverlay block hub |
| error / offline | toast loadError · wallet «—» · hub mở |
| leave dirty | N/A |

## 4. Copy SSOT

Trang Chủ · Khách · Đăng nhập · Câu hỏi thường gặp · Chính sách quyền riêng tư · Tìm kiếm câu hỏi · Điểm tuần · Ghim định vị · lý trình · Ghi sự cố · Chọn tài sản · mẫu sự cố · Giám sát tuần đường · Giám sát tuần kiểm · Nghiệp vụ thường dùng · Bản đồ camera · Thông tin tài sản · Tuần đường · Tuần kiểm · Phiếu phát hiện · Sổ nhật ký · Công việc · Vấn đề · Tài sản · Lưu trữ · Công tác nghiệm thu · Giao việc · HỒ SƠ TÀI SẢN · Tốt / Trung bình / Yếu / Mất mạng · Không tải được hồ sơ hoặc thông báo. Thử lại. · toast sibling đúng PO §3.8

**Cấm trên máy:** «Có mạng» · device label · «Phiên bản Gói» · GAP/SSOT note · English badge CREATE/EDIT · tap-cycle tín hiệu.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · sky `#2A9AD4` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`.  
**Cấm** skin CCCD · **cấm** M3 tím tab.

## 6. Signal

4 cột sóng + hạng **Tốt / Trung bình / Yếu / Mất mạng** — OS path · **cấm** wifi glyph trên mark · **cấm** «Có mạng» · **cấm** tap cycle. Tap (nếu có) = toast **Đã làm mới** only — **không** cycle hạng.

## 7. Typography / pad

| Token | Size |
|-------|------|
| tabLabel | **13** |
| sectionLabel | 13 |
| field / FAQ search | **≥16** |
| largeTitle / heroName | 22–34 |
| tile label | 15 |
| quick title | 14 |
| controlHeight FAQ search | 44 |
| tap target | ≥44 |

## 8. Dual parity

| Item | Rule |
|------|------|
| Zones | cùng `HM-00`…`HM-06` · `LAY-SUP` dual |
| Copy | cùng chuỗi VN |
| Icons | cùng `#i-*` metaphor · `/convert-web-icon-to-mobile` |
| Frame | iOS 390×844 · Android 412×915 |
| Guest/staff | cùng IA · **cấm** lệch chrome |

Fail → **GAP-MOB-ALIGN-01** / **GAP-MOB-UX-07**.

## 9. DoR gate

- [x] §1–§9 filled
- [x] design.md khớp HTML zone/copy
- [x] dual prototype path prefix `ios/` · `android/`
- [x] demo-parity Must open = 0
- [x] hash skip · không re-scan demo
- [x] peer `home` không overwrite

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · schemaVersion=1 · status=done · versionGate=ok · contentHash=sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b
