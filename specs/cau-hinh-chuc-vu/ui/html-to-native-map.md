# HTML → native map — cau-hinh-chuc-vu

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (sheet `RG-02` / DES-MOB-CHUC-VU):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `data-feature=web-rmms-role-gate` `data-testid=rmms-chuc-vu-page` `#chucVuPage` | sheet page scroll | TopBar + list\|form · **không** TabBar |
| pageTitle «Cấu hình chức vụ» | `LinmLargeTitle` / `LinmTopBar` | back → `toi` |
| `.search` search | search field | placeholder «Mã hoặc tên» · GET `search` |
| `.btn` btnAdd | `LinmPrimaryButton` | «Thêm chức vụ» → EMPTY_FORM |
| `.item` row | pressable list row | code · name · viewSummary · badge Đã ẩn |
| enable.{view} | Checkbox rows | `enabledViewCodes` từ init-data |
| default.{view} | Radio rows | `viewCode` ∈ enabled · needDefault |
| requireRouteConfirm | Checkbox / toggle | peer xac-nhan-tuyen |
| allowUserDataAccess | Checkbox / toggle | gates select |
| userDataAccess | Picker / Select | None…System · needAccess |
| isActive | Checkbox / toggle | badge list khi false |
| code | TextField | create only · disabled edit · **cấm** Guid |
| name | TextField | needName |
| titleGroup / packageHint | Hidden | GET row → PUT · **không** UI |
| `.btn` save | `LinmPrimaryButton` | «Lưu» · busy «Đang lưu…» · POST\|PUT |
| `.btn` cancel / ghost | secondary | «Huỷ» → list |
| `.err` formError / listError | Text error | need* / API · **cấm** fake ok |
| empty / loading | empty + indicator | «Chưa có chức vụ» / «Đang tải…» |
| gate !LinmSoft | nav replace | → `/web-rmms-role-gate` |
| filter chips / export / DELETE | — | **none** · **cấm** invent |
| Master `/mas/chuc-vu` | — | **OUT** · peer `job-title` |
| `.tabbar` | — | **không** trên slug push |

**kit_missing_confirm:** `implement_kit` — LargeTitle/TopBar · search · list row · checkbox/radio · picker · text · primary/ghost · inline error dual.

**Bind:** `GET integration/job-titles/init-data` · `GET/POST/PUT integration/job-titles` · Bearer Keychain · normalizeView legacy → `quan-ly` · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent `cau-hinh-chuc-vu` API.

**Cấm:** WebView HTML-as-app · mock list SSOT khi BFF OK · gộp shell `toi` · overwrite Master `job-title` · raw alert.
