# HTML → native map — xac-nhan-tuyen

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (sheet `ROUTE-CONFIRM` / DES-MOB-ROUTE-CONFIRM):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `.root` + `.content` | sheet page · LargeTitle / TopBar | «Xác nhận» / «Cập nhật» · **hide tab bar** |
| `.lead` | Text caption | lead copy |
| `.check` | `LinmCheckbox` / Toggle row | «Tôi là quản lý» |
| `.hint` | caption Text | needOne **hoặc** managerHint |
| `.rowHead` + title | section header | «Tuyến {n}» |
| remove | text button | «Xóa tuyến» |
| `RouteChainageField` route | Search / picker shared | «Tuyến đường» · `road-routes/search` |
| `RouteChainageField` from/to | Number / chainage shared | «Từ km» / «Đến km» |
| `RouteChainageField` locate | Button secondary shared | «Lấy vị trí» · GPS optional · **không** map screen |
| `.add` | text / outline button | «Thêm tuyến» |
| `.error` | inline error / toast | formError · **cấm** raw alert |
| `.save` | `LinmPrimaryButton` | «Xác nhận» · saving disable |
| filter / search toolbar / export | — | **none** · web không · **cấm** invent |
| `.tabbar` | — | **hidden** trên slug |
| typed CRUD / ERP.* | — | **OUT** |

**kit_missing_confirm:** `implement_kit` — `LinmLargeTitle`/`LinmTopBar` · `LinmCheckbox` · shared RouteChainage · `LinmPrimaryButton` · error/toast dual.

**Bind:** GET `auth/profile` · GET `integration/road-routes/search` · POST `integration/users/me/route-confirm` · Bearer · **cấm** invent `xac-nhan-tuyen` · **cấm** ERP.* · **cấm** mfeStdUrl.

**Cấm:** WebView HTML-as-app · mock segments SSOT · fake success toast · gộp shell / sibling `toi-ly-trinh`.
