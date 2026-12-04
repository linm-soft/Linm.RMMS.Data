# Design — thong-bao (mobile list)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_f3249e7d`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `thong-bao` |
| Title | [Mobile] Thông báo |
| Role | `design` |
| thisAction | List inbox `OP-02` · reload · unread tap → mark-read · guest gate |
| parent | shell / Home bell · back → parent · guest CTA → `trang-chu` |
| kit_missing_confirm | **implement_kit** · `LinmLargeTitle`/`LinmTopBar` · toolbar reload · `LinmListRow` · unread badge/dot · meta chips · EmptyChrome · `LinmToast` dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `OpsInboxPage` zone `OP-02` |
| formPattern | N/A (list + reload + unread mark-read) |
| analyHash | `sha256:thong-bao-analy-20261119` |
| updatedAt | `2026-11-19T10:02:00.000Z` |
| taskId | `task_f3249e7d` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/thong-bao.md` |
| DEM | **N/A** · zone web `OP-02` (hash skip) |
| CH | `_data-analy/thong-bao-control-hint.md` |
| RD | `_data-analy/thong-bao-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-TB-01..15 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| peer | `ops` same Notification API · **không** overwrite |

## 1. Pattern

| Surface | Full-screen push từ Home bell / shell · scroll list · **tabs: none** · **filter: none** · **export: none** · **toolbar: reload** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Thông báo» + system back · toolbar «Làm mới» · **không** TabBar trên slug này |
| Action this slug | GET `notification/inbox?page=1&pageSize=50` · POST `…/{id}/mark-read` · **cấm** typed CRUD / detail / mark-all / filter invent |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-INBOX` `OP-02` | Thông báo | list + reload |
| `#btnReload` | Làm mới | GET refetch |
| `#opsList` `data-list-surface=inbox` | Rows `OP-03` | unread → mark-read |
| `#opsGuestGate` `OP-06` | Guest empty | CTA → `trang-chu` |
| `#opsEmpty` `OP-06` | Empty | copy only |

### IA lock

```
shell / Home bell → thong-bao / OP-02
  !token → OP-06 guest + CTA Đăng nhập → trang-chu
  mount → GET notification/inbox?page=1&pageSize=50
  ready → rows OP-03 (title · unread OP-04 · priority|type chips · sentAt||createdAt ICT)
  empty / error → copy · giữ back + reload
  tap unread → POST mark-read · clear badge · disable row
  read row → disabled (no detail P1)
  reload → GET refetch
  back → shell / Home
```

**Cấm** invent filter/search/export/detail/mark-all (**GAP-F-TB-01/02**) · invent `api/v1/ops` · overwrite peer `ops` · raw alert · mock list SSOT · ERP.* · mfeStdUrl.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Thông báo | `LinmLargeTitle` / nav title | OPS_LOOKUP_STATIC |
| btnReload | Làm mới | Toolbar / header action | GET refetch |
| guestGate | Đăng nhập để xem thông báo. | EmptyChrome | khi !token |
| guestLoginCta | Đăng nhập | `LinmPrimaryButton` | → `trang-chu` |
| listLoading | Đang tải… | loading / caption | hide empty while load |
| listError | Không tải được thông báo. Thử lại. | error + retry / toast | fail GET |
| listEmpty | Không có thông báo | EmptyChrome | GET [] · **không** mock |
| row.card | (pressable unread) | `LinmListRow` | unread → POST mark-read · read disabled |
| row.title | (title) | Text title | GET title |
| row.unreadBadge | Chưa đọc | Badge / dot | `isUnread` · aria |
| row.priority | (chip) | Chip meta | ẩn nếu empty |
| row.type | (chip) | Chip meta | ẩn nếu empty |
| row.sentAt | (datetime) | Text datetime | `sentAt \|\| createdAt` · ICT · empty `—` |
| markReadError | Không đánh dấu đã đọc. Thử lại. | `LinmToast` | POST fail · giữ unread |
| back | ← | system back | → shell / Home |
| search / filter / export / detail / mark-all | — | **OUT** | **cấm** invent |

## 4. States

| State | UI |
|-------|-----|
| guest | OP-06 guest + CTA · ẩn list |
| loading | «Đang tải…» · ẩn empty · **không** fake rows |
| ready | rows · unread emphasis |
| empty | «Không có thông báo» · reload OK |
| error | «Không tải được thông báo. Thử lại.» · retry + back |
| mark-read | POST · clear badge · row disabled |
| mark-read-error | toast · giữ unread |
| reload | header · refetch GET |
| leave dirty | N/A |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| List zones | `OP-02` · `OP-03` · `OP-04` · `OP-06` · `data-list-surface=inbox` |
| Form zones | N/A |
| SSOT | control-hint · OpsInboxPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back · title Thông báo · #btnReload Làm mới
[list]       #opsList data-list-surface=inbox · row × N (OP-03)
[unread]     .unreadBadge / .dot (OP-04)
[states]     #listLoading · #listEmpty · #listError · #opsGuestGate
[toast]      #markReadError
```

## 6. Gaps / kit

| ID | Quyết định |
|----|------------|
| GAP-DES-DEMO-RESCAN-01 | **PASS** · hash skip · không crawl |
| GAP-F-TB-01 | filter OUT UI · **PASS** |
| GAP-F-TB-02 | mark-all OUT · **PASS** |
| GAP-MOB-UX-07 | dual HTML · **PASS** |
| GAP-MOB-DES-PFX-01 | `ios/` · `android/` · **PASS** |
| kit | **implement_kit** dual |
| peer `ops` | **không** overwrite |

## 7. design_confirm

`approve` (autoApprove ON) · board paths: dual prototype · compact handoff next.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-19T10:02:00.000Z` |
| versionGate | ok |
| status | confirmed |
| taskId | `task_f3249e7d` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
