# UX analy — toi-thiet-bi

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/toi-thiet-bi-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
toi #meDevices → push toi-thiet-bi / ME-DEVICES (DES-MOB-DEVICES)
  GET auth/sessions → cards / empty / error
  Đăng xuất thiết bị → Confirm → POST revoke
    other → toast · refresh
    current → toast · reuse login-logout · home
  back → toi
```

In-page tabs: **none**. Filter: **none**. Export: **none**. TabBar chrome: **không** trên slug này (push từ Tôi).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-DEVICES `ME-DEVICES` | Thiết bị đăng nhập | LargeTitle + back | TopAppBar + back | revoke |
| `#devicesHint` | Hint | caption | caption | — |
| `#devicesList` | List cards | scroll | scroll | danger |
| `#confirmRevoke` | Confirm | HIG alert style | Material dialog skin | Huỷ / Đăng xuất |

## 3. Zone

### DES-MOB-DEVICES `ME-DEVICES`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| Hint | Copy thiết bị (không browser) | `.meta` `#devicesHint` | caption | caption |
| Loading | Đang tải… | `.meta` | Text / busy | same |
| Error | Không tải được… | `.error` | error / `LinmToast` | same |
| Empty | Chưa có thiết bị… | EmptyChrome | `EmptyChromeView` | `EmptyChrome` |
| Card | label · badge · datetime · Đăng xuất | `.card` `data-field=device` | `LinmCard` / `LinmListRow` | same |
| Badge current | Thiết bị này | `.badge` | `LinmBadge` | same |
| Revoke | Đăng xuất thiết bị | `.btnDanger` | danger button/text | same |
| Confirm | Đăng xuất thiết bị này? | PhoneFrameConfirm | confirm kit | same |
| Toast | Đã đăng xuất thiết bị | toast | `LinmToast` | same |

**States:** loading · ready · empty · error · confirming · revoking · revoked-other · revoked-current · leave N/A  
**OUT:** ipAddress · revoke-all · filter · search · export · invent devices API.

## 4. Copy SSOT

Thiết bị đăng nhập · Mỗi thiết bị / cài đặt là một phiên đăng nhập. Bạn có thể đăng xuất phiên trên thiết bị khác. · Đang tải… · Không tải được danh sách thiết bị. · Chưa có thiết bị. Đăng nhập lại để phiên hiện tại được ghi nhận. · Thiết bị · Thiết bị này · Đăng nhập · Dùng gần nhất · Đăng xuất thiết bị · Đăng xuất thiết bị này? · Huỷ · Đăng xuất · Đã đăng xuất thiết bị · Không đăng xuất được thiết bị. · `—`

**Cấm trên máy:** «browser» / «trình duyệt» làm hint · «bản Gói N» · device label trên title · watermark process · raw `alert`.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug này (signal ở parent `toi` hero).

## 7. Pictogram

Back system chevron dual. Optional device/session motif outline nếu Dev gắn leading — **cấm** `Icons.Filled` / Material `Build`. Confirm không cần glyph bắt buộc.

## 8. Motion

Không `/wf-anim`. Confirm revoke · toast auto-dismiss · busy disable per row.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-F-TTB-01 | hint browser → thiết bị | **PASS** · copy adapt native |
| GAP-F-TTB-02 | revoke-all | **PASS** · OUT UI |
| GAP-F-TTB-04 | ipAddress | **PASS** · OUT UI |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** `ME-DEVICES` ios+android |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | card / badge / confirm / toast | **implement_kit** dual |
| GAP-MOB-ACT-07 | no typed CRUD | **PASS** · list + revoke only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:35:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
