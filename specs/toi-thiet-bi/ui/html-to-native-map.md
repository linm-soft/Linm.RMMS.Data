# HTML → native map — toi-thiet-bi

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (list `ME-DEVICES` / DES-MOB-DEVICES):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `.root` section / pageTitle | `LinmLargeTitle` / `LinmTopBar` | «Thiết bị đăng nhập» + back → `toi` |
| `.meta` `#devicesHint` | caption / body | native adapt · **cấm** browser-only |
| `.meta` loading / empty | Text / EmptyChrome | «Đang tải…» · empty copy · **không** mock |
| `.error` | error text / `LinmToast` | fail load · giữ back |
| `.card` `data-field=device` | `LinmCard` / rich list | label · datetime · revoke |
| `.title` label | row/card title | fallback «Thiết bị» |
| `.badge` isCurrent | `LinmBadge` | «Thiết bị này» · ẩn nếu false |
| signedInAt / lastSeenAt | secondary Text | `dd/MM/yyyy HH:mm` · invalid `—` |
| `.btnDanger` deviceLogout | danger text/button | Confirm trước POST |
| PhoneFrameConfirm | confirm kit | **cấm** raw UIAlert / JS alert |
| toast success | `LinmToast` | «Đã đăng xuất thiết bị» |
| ipAddress row | — | **OUT** · DTO ignore UI |
| revoke-all | — | **OUT** · BFF only · **cấm** UI |
| filter / search / export | — | **none** · web không · **cấm** invent |
| `.tabbar` | — | **không** trên slug push |

**kit_missing_confirm:** `implement_kit` — `LinmCard`/`LinmListRow` · `LinmBadge` · confirm kit · `LinmToast` · EmptyChrome dual.

**Bind:** GET `auth/sessions` · POST `auth/sessions/{deviceId}/revoke` · Bearer + `X-Device-Id` · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent RMMS devices API.

**Cấm:** WebView HTML-as-app · mock sessions SSOT · gộp shell `toi`.
