# Control hint — thong-bao (list · `/thong-bao`)

| | |
|---|---|
| feature | `thong-bao` |
| title | Thông báo |
| kind | `list` |
| packKind đề xuất | `list` (ops inbox · mark-read · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `OpsInboxPage` SSOT · **≠** overwrite peer `ops`) |
| status | **done** |
| taskId | `task_bc71b6e4` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `OP-02` |
| ctx | **MISSING** `docs/context/features/thong-bao.md` — cite web + URL-MAP · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsOps/OpsInboxPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/thong-bao` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `OpsInboxPage` · `GET /notification/inbox` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T09:52:18.000Z` |
| thisAction | **List thông báo** only · header reload · unread tap → mark-read · **không** detail P1 |
| parent | shell tab / Home bell · back → `trang-chu` (guest CTA) |
| peer | slug `ops` (legacy `#sc-ops` / `/ops`) — **không** overwrite `ops-*` |

**Cấm:** invent `api/v1/ops` · ERP.* · mfeStdUrl · gộp create/edit form · watermark · invent filter/export UI · invent detail route · ship mock list làm SSOT · overwrite peer `ops`.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`thong-bao-bff-endpoints.md`](thong-bao-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`thong-bao-real-data.md`](thong-bao-real-data.md) | 6b bind §A–§F |
| [`thong-bao-action-tree.md`](thong-bao-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List page | `OP-02` | `data-list-surface=inbox` · 1 surface scroll |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | BE có query · web **không** chip · **cấm invent** |
| — | Toolbar | `toolbar: reload` | header «Làm mới» |
| — | Toolbar export | `export: none` | web **không** · **cấm invent** |

## UI control — như thế nào

Màn `OP-02` = LargeTitle + header reload + list row (unread badge). Guest gate khi chưa JWT. Design kit dual · Dev **cấm** raw alert (toast/error kit).

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Thông báo» |
| btnReload | Toolbar button | header action / reload | «Làm mới» → GET refetch |
| guestGate | Empty + CTA | empty state + primary | «Đăng nhập để xem thông báo.» · CTA → `trang-chu` |
| listLoading | Loading | loading indicator | «Đang tải…» · hide empty |
| listError | Text error + retry | error / toast + button | «Không tải được thông báo. Thử lại.» |
| listEmpty | Text empty | empty state | «Không có thông báo» |
| row.card | ListRow button | `LinmListRow` / pressable | unread → POST mark-read · read = disabled |
| row.title | Text title | title | `title` |
| row.unreadBadge | Badge / dot | unread indicator | `isUnread` · aria «Chưa đọc» |
| row.priority | Chip meta | chip / caption | ẩn nếu empty |
| row.type | Chip meta | chip / caption | ẩn nếu empty |
| row.sentAt | Text datetime | secondary | `sentAt \|\| createdAt` · ICT · empty `—` |
| markReadError | Toast error | `LinmToast` | «Không đánh dấu đã đọc. Thử lại.» |
| back | Nav back | system / LargeTitle back | → parent shell / home |

## Fields (`OP-02` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Thông báo | LargeTitle | * | lookup `title` | OPS_LOOKUP_STATIC |
| btnReload | Làm mới | Toolbar | * | header | GET refetch |
| guestGate | Đăng nhập để xem thông báo. | Empty | * | session | khi !token |
| guestLoginCta | Đăng nhập | Button primary | * | nav | → `/trang-chu` |
| loading | Đang tải… | Loading | * | local | — |
| loadError | Không tải được thông báo. Thử lại. | Text error | * | GET fail | toast + retry |
| empty | Không có thông báo | Text empty | * | GET [] | — |
| id | (key) | Hidden | * | GET items | mark-read path |
| title | (title) | Text | * | GET | rowTitle |
| isUnread | Chưa đọc | Badge/dot | * | GET | unread style + enable tap |
| priority | (chip) | Chip meta | | GET | ẩn nếu empty |
| type | (chip) | Chip meta | | GET | ẩn nếu empty |
| sentAt / createdAt | (datetime) | Text datetime | * | GET | ICT display |
| body / linkRef / reply / org* | — | **OUT** | | DTO | web list **không** show · **cấm invent detail** |
| search / filter chips | — | **OUT** | | BE query | web **không** · **GAP-F-TB-01** |
| export / mark-all-read | — | **OUT** | | BE có mark-all | web **không** · **GAP-F-TB-02** |
| create / edit / delete | — | **OUT** | | domain CRUD | **cấm** trên slug list |

## Không có trên slug `thong-bao` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Detail sheet / `:id` | web comment **no detail P1** |
| Create / PUT / DELETE inbox | domain admin / web Kind B — **OUT** mobile list |
| `mark-all-read` CTA | web **không** |
| Filter chips / search box | web **không** (**GAP-F-TB-01**) |
| Peer `ops` `#sc-ops` legacy | slug `ops` — **không** overwrite |
| Home bell overview badge | parent `trang-chu` · GET overview |
| Export / typed CRUD / schema editor | web phone inbox **không** |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.content` `OP-02` | list page | LargeTitle + scroll |
| header reload | toolbar | reload / header action |
| `#opsGuestGate` `OP-06` | guest empty | empty + CTA |
| `#opsEmpty` `OP-06` | empty | empty state |
| `.row` `OP-03` | list row | `LinmListRow` pressable |
| `.unreadBadge` `OP-04` | unread | badge/dot |
| `.chip` priority/type | meta chips | caption chips |
| toast markReadError | toast | `LinmToast` |

## Tech factors

| Factor | Value |
|--------|-------|
| Auth | Guest gate UI khi !token · GET list BE `[AllowAnonymous]` (thông báo chung) · mark-read cần session thật |
| Page | `page=1` · `pageSize=50` (web hardcode) |
| Datetime | ICT `formatIctDisplay` · fallback `createdAt` |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Notification · **cấm** ERP.* / Domains/Master |

## Open questions / GAP

| Id | Note |
|----|------|
| GAP-F-TB-01 | BE query search/status/priority/type/unreadOnly · web **không** UI — native **cấm invent** filter |
| GAP-F-TB-02 | BE `mark-all-read` · web **không** — **OUT** slug |
| CTX | MISSING — PO tạo từ packet |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T09:52:18.000Z |
| versionGate | ok |
| contentHash | sha256:thong-bao-analy-20261119 |
| taskId | `task_bc71b6e4` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
