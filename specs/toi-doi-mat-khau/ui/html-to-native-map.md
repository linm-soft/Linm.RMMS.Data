# HTML → native map — toi-doi-mat-khau

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (sheet `ME-PASSWORD` / DES-MOB-PASSWORD):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `data-zone=ME-PASSWORD` `#passwordSheet` | sheet form scroll | TopBar + form · **không** TabBar |
| pageTitle «Đổi mật khẩu» | `LinmLargeTitle` / `LinmTopBar` | back → `toi` |
| `.secret` currentPassword | `LinmSecureTextField` | → POST `currentPassword` |
| `.secret` newPassword | `LinmSecureTextField` | → POST `newPassword` |
| `.secret` againPassword | `LinmSecureTextField` | local only · **không** wire |
| trail eye showPass | IconButton trail | shared toggle · aria Hiện/Ẩn |
| `.rules` / `.ruleOk` / `.ruleBad` | rule rows | length · digit · match · idle/ok/bad |
| `.error` formError | Text error | need / mismatch / API · **cấm** fake ok |
| `.btn` passwordSave | `LinmPrimaryButton` | «Đổi mật khẩu» · busy «Đang lưu…» |
| toast success | `LinmToast` | «Đã đổi mật khẩu» · rồi replace `/toi` |
| leave dirty | confirm kit `#leave-modal` | **cấm** raw UIAlert / JS alert |
| filter / search / export / map | — | **none** · **cấm** invent |
| forgot / reset / admin users change-password | — | **OUT** · slug khác |
| `.tabbar` | — | **không** trên slug push |

**kit_missing_confirm:** `implement_kit` — `LinmSecureTextField` · rule tone · `LinmPrimaryButton` · confirm kit · `LinmToast` dual.

**Bind:** POST `auth/change-password` `{ currentPassword, newPassword }` · Bearer Keychain · session **giữ** · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent `doi-mat-khau` API · **cấm** wire confirm.

**Cấm:** WebView HTML-as-app · mock password SSOT · gộp shell `toi` · overwrite `me-profile`.
