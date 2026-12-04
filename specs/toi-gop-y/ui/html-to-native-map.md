# HTML → native map — toi-gop-y

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (list `FEEDBACK-LIST` / DES-MOB-FEEDBACK-LIST):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `.root` section / pageTitle | `LinmLargeTitle` / `LinmTopBar` | «Góp ý hệ thống» + back → `toi` |
| `.btn` new `#btnNew` | `LinmPrimaryButton` | «Gửi góp ý mới» → `toi-gop-y-moi` |
| `.filters` chips `#statusFilter` | chip / filter bar | 6 values · query `status` · refetch |
| `.meta` loading / empty | Text / EmptyChrome | «Đang tải…» · «Chưa có góp ý.» · **không** mock |
| `.error` | error text / `LinmToast` | «Không tải được danh sách góp ý.» · giữ back |
| `.card` `data-field=feedback` | `LinmCard` / `LinmListRow` | pressable → `toi-gop-y-detail` |
| `.title` screenName | row/card title | fallback `code` · rồi `—` |
| `.badge` status | `LinmBadge` | `statusLabel` |
| `.meta` sender/ticket/note | secondary Text | prefix VN · ẩn nếu empty |
| submittedAt | secondary Text | ICT display · empty `—` |
| search textbox | — | **OUT** · BE có · web không · **GAP-F-TGY-02** |
| export | — | **none** · **cấm** invent |
| body / media / timeline | — | sibling moi/detail · **cấm** list |
| `.tabbar` | — | **không** trên slug push |

**kit_missing_confirm:** `implement_kit` — `LinmPrimaryButton` · chip filter · `LinmCard`/`LinmListRow` · `LinmBadge` · EmptyChrome dual.

**Bind:** GET `integration/feedbacks?page=1&pageSize=50[&status=]` · Bearer · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent `api/v1/feedback` / `nhan-dan/gop-ys`.

**Cấm:** WebView HTML-as-app · mock feedbacks SSOT · gộp shell `toi` · overwrite peer `feedback-*`.
