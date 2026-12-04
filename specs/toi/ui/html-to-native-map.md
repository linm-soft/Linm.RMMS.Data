# HTML → native map — toi

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (shell `#meRoot` / DES-MOB-ME):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `.meHeroName` / `#meProfile` displayName | `LinmLargeTitle` / hero text | live `fullName` · guest «Khách» |
| orgSignal pill | `LinmStatusCapsule` + `LinmNetSignalMark` | companyId + Tốt/TB/Yếu/Mất mạng |
| `#meLoginCta` | `LinmPrimaryButton` | guest → login |
| `.viewsTile` / `data-field=views` | tile / segment kit | local `viewRole` · ẩn ≤1 |
| `.meRow` `#meOffline` | `LinmListRow` `#i-sync` | badge pending · → `luu-tru` |
| `#meNotify` | `LinmListRow` `#i-bell` | unread badge 0 ẩn · → `thong-bao` |
| `#meFeedback` | `LinmListRow` `#i-info` | → `toi-gop-y` |
| `#meChainage` | `LinmListRow` `#i-mappin` | → `toi-ly-trinh` |
| `#meDevices` | `LinmListRow` `#i-list` | → `toi-thiet-bi` |
| `#mePassword` | `LinmListRow` `#i-gear` | → `toi-doi-mat-khau` |
| `#meInfo` | `LinmListRow` `#i-person` | → `toi-cap-nhat` |
| `#meLogout` | `LinmListRow` danger + confirm kit | `reuse=login-logout` · toast Đã đăng xuất |
| `.badge` | `LinmBadge` | 0 ẩn |
| toast | `LinmToast` | offline fallback · logout |
| `.tabbar` | `LinmTabBar` dual | `shell-tabs` · glyph 22 · `tabLabel` 13 · **cấm** pill · `#i-*` cùng `d=` |

**kit_missing_confirm:** `implement_kit` — `LinmListRow` `onTap` / `leading` / `showsChevron` / `badge` / `listLeading` 30 dual.

**Cấm:** WebView · invent path · ERP.* · `Icons.Filled` tab · wifi glyph trên signal mark.
