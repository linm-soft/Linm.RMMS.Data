# Design — toi-gop-y (mobile list)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_4666ac77`  
> `/agent-design-mobile` · packKind=`list` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `toi-gop-y` |
| Title | [Mobile] Góp ý hệ thống |
| Role | `design` |
| thisAction | List inbox `FEEDBACK-LIST` · filter status chips · CTA → moi · row → detail |
| parent | `toi` `#meFeedback` · back only · **không** gộp shell |
| kit_missing_confirm | **implement_kit** · `LinmPrimaryButton` · chip filter · `LinmListRow`/`LinmCard` · `LinmBadge` · EmptyChrome dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `FeedbackListPage` zone `FEEDBACK-LIST` |
| formPattern | N/A (list + chips + CTA/nav sibling) |
| analyHash | `sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461` |
| updatedAt | `2026-11-19T15:30:00.000Z` |
| taskId | `task_4666ac77` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/toi-gop-y.md` |
| DEM | **N/A** · zone web `FEEDBACK-LIST` (hash skip) |
| CH | `_data-analy/toi-gop-y-control-hint.md` |
| RD | `_data-analy/toi-gop-y-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-TGY-01..14 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen push từ `toi` · scroll list · **tabs: none** · **filter: status chips** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Góp ý hệ thống» + system back · **không** TabBar trên slug này |
| Action this slug | GET `integration/feedbacks?page=1&pageSize=50[&status=]` · nav sibling only · **cấm** typed CRUD |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-FEEDBACK-LIST` `FEEDBACK-LIST` | Góp ý hệ thống | list + filter + CTA mới |
| `#btnNew` | Gửi góp ý mới | → `toi-gop-y-moi` |
| `#statusFilter` | Chips status | query `status` · refetch |
| `#feedbackList` `data-field=feedback` | Cards góp ý | → `toi-gop-y-detail` |

### IA lock

```
toi #meFeedback → toi-gop-y / FEEDBACK-LIST
  mount → GET integration/feedbacks?page=1&pageSize=50
  ready → cards (title · badge · meta optional · submittedAt)
  chip ≠ Tất cả → GET + status=…
  empty / error → copy · giữ back + CTA
  tap CTA mới → push toi-gop-y-moi
  tap row → push toi-gop-y-detail /:id
  back → toi
```

**Cấm** invent search UI (**GAP-F-TGY-02**) · export · body/media/timeline trên list · gộp moi/detail · overwrite peer `feedback` P1 · raw alert · mock list SSOT · ERP.* · mfeStdUrl.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Góp ý hệ thống | `LinmLargeTitle` / nav title | lookup title |
| btnNew | Gửi góp ý mới | `LinmPrimaryButton` | → `toi-gop-y-moi` |
| statusFilter | Tất cả…Loại bỏ | Chip / filter bar | `''`·`pending`·`confirmed`·`doing`·`done`·`rejected` |
| listLoading | Đang tải… | loading / caption | hide empty while load |
| listError | Không tải được danh sách góp ý. | error / toast | fail GET · giữ back |
| listEmpty | Chưa có góp ý. | EmptyChrome | GET [] · **không** mock |
| row.card | (pressable) | `LinmListRow` / `LinmCard` | tap → detail `id` |
| row.screenName | (live) | title | `screenName` \|\| `code` \|\| `—` |
| row.status | (statusLabel) | `LinmBadge` | lookup status.* |
| row.senderName | Người gửi: … | Text meta | ẩn nếu empty |
| row.ticketName | Tên ticket: … | Text meta | ẩn nếu empty |
| row.ticketId | Số ticket: … | Text meta | ẩn nếu empty |
| row.ticketDueOn | Dự kiến hoàn thành: … | Text date | ICT date · ẩn nếu empty |
| row.confirmNote | Ghi chú: … | Text meta | ẩn nếu empty |
| row.submittedAt | (datetime) | Text datetime | ICT · empty `—` |
| back | ← | system back | → `toi` |
| search / export / body | — | **OUT** | **cấm** invent |

### Chip labels (dual copy)

| value | VN |
|-------|-----|
| `` | Tất cả |
| `pending` | Chờ xác nhận |
| `confirmed` | Đã xác nhận |
| `doing` | Đang thực hiện |
| `done` | Đã thực hiện |
| `rejected` | Loại bỏ |

## 4. States

| State | UI |
|-------|-----|
| loading | «Đang tải…» · ẩn empty · **không** fake rows |
| ready | cards · chip selected |
| empty | EmptyChrome «Chưa có góp ý.» · CTA vẫn hiện |
| error | «Không tải được danh sách góp ý.» · back OK |
| filtering | chip active · refetch GET |
| leave dirty | N/A |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| List zones | `FEEDBACK-LIST` · `data-field=feedback` |
| Form zones | N/A |
| SSOT | control-hint · FeedbackListPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back · title Góp ý hệ thống
[cta]        #btnNew primary
[filter]     #statusFilter chips (6)
[list]       #feedbackList data-field=feedback · card × N
[states]     #listLoading · #listEmpty · #listError
```

## 6. Gaps / kit

| ID | Quyết định |
|----|------------|
| GAP-DES-DEMO-RESCAN-01 | **PASS** · hash skip · không crawl |
| GAP-F-TGY-01 | chips static lookup · **PASS** |
| GAP-F-TGY-02 | search OUT UI · **PASS** |
| GAP-MOB-UX-07 | dual HTML · **PASS** |
| GAP-MOB-DES-PFX-01 | `ios/` · `android/` · **PASS** |
| kit | **implement_kit** dual |
| peer `feedback` | **không** overwrite |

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
| generatedAt | 2026-11-19T15:30:00.000Z |
| versionGate | ok |
| status | confirmed |
| taskId | `task_4666ac77` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
