# Control hint — toi-gop-y (list · `/toi/gop-y`)

| | |
|---|---|
| feature | `toi-gop-y` |
| title | Góp ý hệ thống |
| kind | `list` |
| packKind đề xuất | `list` (inbox góp ý · filter status · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `FeedbackListPage` SSOT) |
| status | **done** |
| taskId | `task_8119d3d2` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `FEEDBACK-LIST` |
| ctx | **MISSING** `docs/context/features/toi-gop-y.md` — cite web + URL-MAP · PO tạo CTX |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsFeedback/FeedbackListPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi/gop-y` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `FeedbackListPage` · `GET /integration/feedbacks` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T08:12:21.000Z` |
| thisAction | **List góp ý hệ thống** only · filter status · CTA → `toi-gop-y-moi` · row → `toi-gop-y-detail` |
| parent | `toi` `#meFeedback` — **không** gộp shell |
| peer | slug `feedback` (P1 sheet Me) — **không** overwrite `feedback-*` |

**Cấm:** invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · ERP.* · mfeStdUrl · gộp form/detail · watermark · nhầm `citizen` · ship mock list làm SSOT · invent export.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`toi-gop-y-bff-endpoints.md`](toi-gop-y-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-gop-y-real-data.md`](toi-gop-y-real-data.md) | 6b bind §A–§F |
| [`toi-gop-y-action-tree.md`](toi-gop-y-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List page | `FEEDBACK-LIST` | 1 surface scroll |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: status chips` | `''` · `pending` · `confirmed` · `doing` · `done` · `rejected` · query `status` |
| — | Toolbar export | `export: none` | web **không** export · **cấm** invent |

### Filter chips (dual copy · `FEEDBACK_LOOKUP_STATIC`)

| value | VN label |
|-------|----------|
| `` (all) | Tất cả |
| `pending` | Chờ xác nhận |
| `confirmed` | Đã xác nhận |
| `doing` | Đang thực hiện |
| `done` | Đã thực hiện |
| `rejected` | Loại bỏ |

## UI control — như thế nào

Màn `FEEDBACK-LIST` = CTA tạo mới + status chips + list card. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Góp ý hệ thống» |
| btnNew | Button primary | `LinmPrimaryButton` | «Gửi góp ý mới» → `toi-gop-y-moi` |
| statusFilter | Chip / Segment filter | chip kit / filter bar | query `status` · refetch GET |
| listLoading | Loading | loading indicator | hide empty while load |
| listError | Text error | error / toast | «Không tải được danh sách góp ý.» |
| listEmpty | Text empty | empty state | «Chưa có góp ý.» |
| row.card | ListRow / Card button | `LinmListRow` / card | tap → `toi-gop-y-detail` `/:id` |
| row.screenName | Text title | title | `screenName` \|\| `code` \|\| `—` |
| row.status | Badge | `LinmBadge` | `statusLabel` |
| row.senderName | Text meta | secondary | prefix «Người gửi:» · ẩn nếu empty |
| row.ticketName | Text meta | secondary | «Tên ticket:» · ẩn nếu empty |
| row.ticketId | Text meta | secondary | «Số ticket:» · ẩn nếu empty |
| row.ticketDueOn | Text date | secondary | «Dự kiến hoàn thành:» · ICT date · ẩn nếu empty |
| row.confirmNote | Text meta | secondary | «Ghi chú:» · ẩn nếu empty |
| row.submittedAt | Text datetime | secondary | ICT display · empty `—` |
| back | Nav back | system / LargeTitle back | → parent `toi` |

## Fields (`FEEDBACK-LIST` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Góp ý hệ thống | LargeTitle | * | lookup `title` | — |
| btnNew | Gửi góp ý mới | Button primary | * | nav sibling | → `/toi/gop-y/moi` |
| statusAll…rejected | (chip labels) | Chip filter | * | local → query | **GAP-F-TGY-01** |
| id | (key) | Hidden | * | GET items | path detail |
| screenName | (title) | Text | * | GET | fallback code / `—` |
| code | (fallback title) | Text | | GET | IdCode `FB-…` |
| status | (badge) | Badge | * | GET | lookup status.* |
| senderName | Người gửi | Text meta | | GET | optional row |
| ticketName | Tên ticket | Text meta | | GET | optional |
| ticketId | Số ticket | Text meta | | GET | optional |
| ticketDueOn | Dự kiến hoàn thành | Text date | | GET | date-only ICT |
| confirmNote | Ghi chú | Text meta | | GET | optional |
| submittedAt | (datetime) | Text datetime | * | GET | ICT |
| body / media / timeline | — | **OUT** | | detail/moi | **cấm** trên list |
| search textbox | — | **OUT** | | BE có `search` | web **không** · **GAP-F-TGY-02** |
| export | — | **OUT** | | — | **cấm** invent |

## Không có trên slug `toi-gop-y` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Shell `#meRoot` / profile / logout | parent `toi` / `login-logout` |
| `/toi/gop-y/moi` form + POST create + files | sibling `toi-gop-y-moi` |
| `/toi/gop-y/:id` detail + status POST | sibling `toi-gop-y-detail` |
| Peer P1 `#sc-feedback` sheet Me | slug `feedback` — **không** overwrite |
| `citizen` cổng dân | ≠ góp ý hệ thống |
| Export / typed CRUD / schema editor | web list **không** |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.root` `FEEDBACK-LIST` | list page | LargeTitle + scroll |
| `.btn` new | primary CTA | `LinmPrimaryButton` |
| `.filters` chips | filter bar | chip / filter kit |
| `.card` | list row | `LinmListRow` / card pressable |
| `.badge` | status | `LinmBadge` |
| `.meta` / `.error` | caption / error | secondary / error text |

## Tech factors

| Factor | List `toi-gop-y` | Note |
|--------|------------------|------|
| GPS | no | — |
| Camera | no | attach = sibling moi/detail |
| Offline | optional | GET fail → error copy · **cấm** fake rows |
| Map | no | — |
| Biometric | no | — |
| Push | no | — |
| Token | **yes** | Bearer · list own / Linm-all (BE rule) |

## Hành vi

| Case | UI |
|------|-----|
| Appear | GET `integration/feedbacks?page=1&pageSize=50` (+ `status` nếu chip ≠ Tất cả) |
| Change chip | set status · refetch |
| Empty | «Chưa có góp ý.» (không error) |
| Error | «Không tải được danh sách góp ý.» |
| Tap CTA mới | push `toi-gop-y-moi` |
| Tap row | push `toi-gop-y-detail` với `id` |
| Back | pop `toi` |
| CTX missing | PO tạo `docs/context/features/toi-gop-y.md` từ packet |

## UNCLEAR

**none** — web `FeedbackListPage` + URL-MAP + live `AppFeedbacksController.GetList` chốt.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `toi-gop-y` / **list** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `toi-gop-y-bff-endpoints.md` |
| Action tree | `toi-gop-y-action-tree.md` |
| Real-data | `toi-gop-y-real-data.md` |
| Next | `/agent-po-mobile` |
| Open for PO | tạo CTX · AC list + filter + nav sibling · ≠ `feedback` P1 sheet · ≠ citizen |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:12:21.000Z |
| versionGate | ok |
| contentHash | sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461 |
| sources | FeedbackListPage.tsx · lookupStatic.ts · URL-MAP `/toi/gop-y` · AppFeedbacksController |
| taskId | `task_8119d3d2` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
