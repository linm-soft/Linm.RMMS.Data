# HTML → native map — thong-bao

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (list `OP-02` / DES-MOB-INBOX):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `.content` `OP-02` / pageTitle | `LinmLargeTitle` / `LinmTopBar` | «Thông báo» + back → shell / Home |
| header reload `#btnReload` | Toolbar / header action | «Làm mới» → GET refetch |
| `#opsGuestGate` `OP-06` | EmptyChrome + `LinmPrimaryButton` | «Đăng nhập để xem thông báo.» · CTA → `trang-chu` |
| `#opsEmpty` `OP-06` | EmptyChrome | «Không có thông báo» · **không** mock |
| loading / error | Text / `LinmToast` + retry | «Đang tải…» · «Không tải được thông báo. Thử lại.» |
| `.row` `OP-03` | `LinmListRow` pressable | unread → POST mark-read · read disabled |
| `.unreadBadge` `OP-04` | badge / dot | `isUnread` · aria «Chưa đọc» |
| `.chip` priority / type | caption chips | ẩn nếu empty |
| `.when` sentAt | secondary Text | `sentAt \|\| createdAt` · ICT · empty `—` |
| markReadError toast | `LinmToast` | «Không đánh dấu đã đọc. Thử lại.» |
| filter / search / export | — | **OUT** · **GAP-F-TB-01** |
| mark-all-read | — | **OUT** · **GAP-F-TB-02** |
| detail / body / linkRef | — | **OUT** · no detail P1 |
| `.tabbar` | — | **không** trên slug push |

**kit_missing_confirm:** `implement_kit` — `LinmLargeTitle`/`LinmTopBar` · toolbar reload · `LinmListRow` · unread badge/dot · meta chips · EmptyChrome · `LinmPrimaryButton` · `LinmToast` dual.

**Bind:** GET `notification/inbox?page=1&pageSize=50` · POST `notification/inbox/{id}/mark-read` · Bearer guest gate · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent `api/v1/ops`.

**Cấm:** WebView HTML-as-app · mock inbox SSOT · gộp shell Home · overwrite peer `ops-*`.
