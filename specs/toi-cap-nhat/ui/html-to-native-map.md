# HTML → native map — toi-cap-nhat

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (sheet `ME-INFO` / DES-MOB-INFO):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `data-zone=ME-INFO` `#infoSheet` | sheet form scroll | TopBar + form · **không** TabBar |
| pageTitle «Cập nhật thông tin» | `LinmLargeTitle` / `LinmTopBar` | back → `toi` |
| `.field` fullName | `LinmTextField` | required · → PUT `fullName` |
| `.field` phone | `LinmTextField` | → Auth `phoneNumber` · RMMS `phone` |
| `.field` email | `LinmTextField` | → PUT `email` · `@` check |
| `.error` formError | Text error | nameNeed / emailBad / API · **cấm** fake ok |
| `.btn` infoSave | `LinmPrimaryButton` | «Lưu thông tin» · busy «Đang lưu…» |
| toast success | `LinmToast` | «Đã cập nhật thông tin» · rồi replace `/toi` |
| leave dirty | confirm kit `#leave-modal` | **cấm** raw UIAlert / JS alert · DES leave copy |
| filter / search / export / map | — | **none** · **cấm** invent |
| password / sessions / avatar / admin users | — | **OUT** · slug khác |
| `.tabbar` | — | **không** trên slug push |

**kit_missing_confirm:** `implement_kit` — `LinmTextField` · `LinmPrimaryButton` · confirm kit · `LinmToast` dual.

**Bind:** GET `auth/profile` · PUT `auth/profile` `{ fullName, phoneNumber, email }` · PUT `integration/users/me/profile` `{ fullName, phone, email }` · 404 RMMS OK · Bearer Keychain · session **giữ** · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent `cap-nhat` API.

**Cấm:** WebView HTML-as-app · mock profile SSOT · gộp shell `toi` · overwrite `me-profile`.
