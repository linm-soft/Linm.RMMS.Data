# Design — toi (mobile shell)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_a2bac372`  
> `/agent-design-mobile` · packKind=`shell` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `toi` |
| Title | [Mobile] Tab Tôi — shell profile hub |
| Role | `design` |
| thisAction | Shell `#meRoot` only · siblings nav · logout `reuse=login-logout` |
| peerP1 | `me` — **không** gộp / overwrite |
| kit_missing_confirm | **implement_kit** · `LinmListRow` tap/leading/chevron/badge dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `MeTabPage` zone `DES-MOB-ME` |
| formPattern | N/A |
| analyHash | `sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b` |
| updatedAt | `2026-11-15T03:30:59.000Z` |
| taskId | `task_a2bac372` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/toi.md` |
| DEM | **N/A** · zone web `#meRoot` `DES-MOB-ME` (hash skip) |
| CH | `_data-analy/toi-control-hint.md` |
| RD | `_data-analy/toi-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · S-TOI-01 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen shell tab · scroll list · **tabs: none** in-page |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | `LinmTabBar` tab **Tôi** selected · `shell-tabs` `shared_kit` |
| Action this slug | GET profile display · local views · nav sibling · logout confirm |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-ME` `#meRoot` | Tôi | rows + logout |
| `#meProfile` | Hero profile | live name · org · signal |
| `#meLoginCta` | Đăng nhập | guest only |
| `DES-MOB-TABBAR` | Tab 5 | chrome |

### IA lock

```
Login (ngoài) → Tab 5
  … · Tôi → #meRoot / DES-MOB-ME
    guest → #meLoginCta → login (reuse)
    staff → rows → sibling slug (nav only)
    #meLogout → Confirm → login-logout · toast Đã đăng xuất
```

**Cấm** invent tab · gộp sibling form · «Có mạng» · watermark Gói · device label trên title.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| orgSignal | companyId · tín hiệu | `LinmStatusCapsule` + `LinmNetSignalMark` | pill `#meProfile` |
| displayName | fullName / Khách | `LinmLargeTitle` / hero | GET `auth/profile` · **cấm** mock SSOT prod |
| activeView | Tuần đường / … | text | ẩn nếu không có |
| loginCta | Đăng nhập | `LinmPrimaryButton` | guest |
| views.* | Views | tile kit | local `viewRole` · ẩn ≤1 |
| meOffline | Hàng đợi mất sóng | `LinmListRow` `#i-sync` | → `luu-tru` · badge 0 ẩn |
| meNotify | Thông báo | `LinmListRow` `#i-bell` | → `thong-bao` · unread badge |
| meFeedback | Góp ý hệ thống | `LinmListRow` `#i-info` | → `toi-gop-y` |
| meChainage | Xem lý trình của tôi | `LinmListRow` `#i-mappin` | → `toi-ly-trinh` |
| meDevices | Thiết bị đăng nhập | `LinmListRow` `#i-list` | → `toi-thiet-bi` |
| mePassword | Đổi mật khẩu | `LinmListRow` `#i-gear` | → `toi-doi-mat-khau` |
| meInfo | Cập nhật thông tin | `LinmListRow` `#i-person` | → `toi-cap-nhat` |
| meLogout | Đăng xuất | `LinmListRow` danger + confirm | `reuse=login-logout` |
| meChucVu / meMimic | host-only | `LinmListRow` | **ẩn** session thường |
| tabMe | Tôi | `LinmTabBar` | `tabLabel` **13** · glyph **22** |

SF ↔ Material: `#i-*` cùng `d=` (`/convert-web-icon-to-mobile`) · tab house/mappin/warning/wrench/person outline · **cấm** `Icons.Filled` / `Build` / pill nền icon.

## 4. States

| State | UI |
|-------|-----|
| default | live `fullName` · pill org + signal Tốt |
| guest | «Khách» · CTA Đăng nhập · ẩn rows staff |
| offline / profile fail | fallback lastWho/Khách · toast · hub **vẫn mở** |
| loading | `LinmBusyOverlay` optional trên hero |
| empty badge | meta/badge **ẩn** khi 0 |
| leave dirty | N/A |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| List zones | N/A (shell) |
| Form zones | N/A |
| SSOT | control-hint · MeTabPage zone · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[#meProfile] orgSignal pill · displayName · activeView · signal Tốt/TB/Yếu/Mất mạng
[guest]     #meLoginCta Đăng nhập
[views]     tile select (ẩn ≤1)
[rows]      #meOffline · #meNotify · #meFeedback · #meChainage · #meDevices · #mePassword · #meInfo
[#meLogout] danger + Confirm · toast Đã đăng xuất
[tabbar]    5 · selected Tôi · label 13 · glyph 22 · no pill
```

## 6. Cấm

WebView MFE · invent `api/v1/users/me` · POST logout body trong turn `toi` · «Có mạng» · skin CCCD · M3 tím tab · gộp peer `me` · child forms trên slug `toi`.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-15T03:30:59.000Z |
| versionGate | ok |
| contentHash | sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.15.2 schemaVersion=2 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
