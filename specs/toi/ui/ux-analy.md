# UX analy — toi

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/toi-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
Login (ngoài tab) → Tab 5 (shell-tabs shared_kit)
- Trang Chủ / Tuần đường / Vấn đề / Công việc (chrome)
- Tôi: #meRoot DES-MOB-ME
    guest → #meLoginCta → login
    staff rows → sibling slug (nav only · AC = pack sibling)
    #meLogout → Confirm → login-logout · toast Đã đăng xuất
```

In-page tabs: **none**. Số tab chrome = 5 · thứ tự analy § Tab · **cấm** invent/reorder (**GAP-TAB-01**).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-ME `#meRoot` | Tôi | Large title · tab Tôi | Large title · tab Tôi | rows |
| `#meProfile` | Hero | pill + name | pill + name | — |
| DES-MOB-TABBAR | Tab 5 | `LinmTabBar` | `LinmTabBar` | |

## 3. Zone

### DES-MOB-ME `#meRoot`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Hero | companyId · tín hiệu · fullName · activeView | `.meHero` / `#meProfile` | `LinmLargeTitle` + capsule + `LinmNetSignalMark` | same |
| Guest CTA | Đăng nhập | `#meLoginCta` | `LinmPrimaryButton` | same |
| Views | tile select | `data-field=views` | tile kit | same |
| Rows | Offline · Notify · Feedback · Chainage · Devices · Password · Info | `.meRow` `#me*` | `LinmListRow` slot 30 · badge | same |
| Logout | Đăng xuất đỏ + Confirm | `#meLogout` | `LinmListRow` danger + confirm kit | same |
| Tab | 5 · Tôi on | `.tabbar` | `LinmTabBar` glyph 22 · label 13 · **không** pill | same |

**States:** default=live name · guest=Khách+CTA · loading=`LinmBusyOverlay` · error/offline=fallback+toast · permission N/A · leave N/A  
Host rows `#meChucVu` `#meMimic` **ẩn** session thường.

## 4. Copy SSOT

Tôi · Khách · Đăng nhập · Hàng đợi mất sóng · `{n} chờ` · Thông báo · Góp ý hệ thống · Xem lý trình của tôi · Thiết bị đăng nhập · Đổi mật khẩu · Cập nhật thông tin · Đăng xuất · Bạn sẽ cần đăng nhập lại để dùng tuần đường và nghiệp vụ. · Đã đăng xuất · Tốt / Trung bình / Yếu / Mất mạng

**Cấm trên máy:** «Có mạng» · «bản Gói N» · «· iPhone» / «· Android» title · watermark process.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7` · **cấm** skin đỏ CCCD · **cấm** M3 tím indicator.

## 6. Signal

4 cột + Tốt / Trung bình / Yếu / Mất mạng — bind OS · **cấm** wifi glyph trên mark · **cấm** boolean «Có mạng» · **cấm** tap cycle product. Proto iOS tap signal = toast **Đã làm mới** (demo only).

## 7. Pictogram

Tab: `#i-home` / `#i-mappin` / `#i-warning` / `#i-wrench` / `#i-person` outline dual · **cấm** Filled.  
Rows: `#i-sync` · `#i-bell` · `#i-info` · `#i-mappin` · `#i-list` · `#i-gear` · `#i-person` · logout cửa+mũi tên danger · cùng `d=` dual.

## 8. Motion

Không `/wf-anim`. Confirm logout · toast auto-dismiss.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · dùng control-hint + PO · không crawl |
| GAP-MOB-UX-07 | design ↔ HTML copy/tab | **PASS** dual `#meRoot` |
| GAP-MOB-ICON-* | `#i-*` dual `d=` | **PASS** sprite convert |
| kit | `LinmListRow` tap/leading/badge | **implement_kit** dual |
| peer `me` | P1 hub vs shell `toi` | **PASS** keep separate · không overwrite |
| GAP-MOB-ACT-07 | submit trên shell | **PASS** · không form submit |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-15T03:30:59.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.15.2 schemaVersion=2 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
