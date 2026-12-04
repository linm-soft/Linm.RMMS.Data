# Real-data bind — toi-gop-y (list)

| | |
|---|---|
| feature | `toi-gop-y` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Integration feedbacks proxy |
| packKind | `list` |
| taskId | `task_8119d3d2` |
| webPage | `FeedbackListPage.tsx` · zone `FEEDBACK-LIST` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `toi-gop-y-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · GET `integration/feedbacks` · `AppFeedbacksController.GetList` | «Chưa có góp ý.» · **không** mock | «Không tải được danh sách góp ý.» |
| `session` | Bearer (+ Linm session thấy mọi row — BE) | — | 401 → reuse login |
| `local` | status chip filter | — | refetch GET |
| `derived` | title = screenName \|\| code \|\| `—` · badge label | — | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| id | (key) | Hidden | — | GET items[].id | — | yes | yes |
| screenName | (title) | Text | — | GET screenName | — | yes | yes |
| code | (fallback) | Text | — | GET code | — | yes | yes |
| status | (badge) | Badge | — | GET status | query filter | yes | yes |
| senderName | Người gửi | Text meta | — | GET senderName | — | yes | yes |
| ticketName | Tên ticket | Text meta | — | GET ticketName | — | yes | yes |
| ticketId | Số ticket | Text meta | — | GET ticketId | — | yes | yes |
| ticketDueOn | Dự kiến hoàn thành | Text date | — | GET ticketDueOn | — | yes | yes |
| confirmNote | Ghi chú | Text meta | — | GET confirmNote | — | yes | yes |
| submittedAt | (datetime) | Text datetime | — | GET submittedAt | — | yes | yes |
| statusFilter | Tất cả… | Chip | — | query `status` | — | yes | yes |
| btnNew / row nav | — | Button/nav | — | local | — | yes | yes |
| search | — | **OUT** | — | — | — | no UI | no UI |
| body/media | — | **OUT** | — | sibling | — | no | no |

§B path **khớp** BFF table — list GET only trên slug.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | status chips = static lookup | `FEEDBACK_LOOKUP_STATIC` | Invent dropdown catalogKind · search invent |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

| State | Trigger | UI |
|-------|---------|-----|
| loading | mount / chip change GET | loading · ẩn empty |
| ready | GET 200 · items>0 | cards |
| empty | GET 200 · [] · !error | «Chưa có góp ý.» |
| error | GET fail | error copy · rows=[] |
| filter | chip tap | set status · refetch |
| open-new | CTA | nav `toi-gop-y-moi` |
| open-detail | row tap | nav `toi-gop-y-detail` + id |

`progress: list filter lifecycle` — **không** business workflow status change trên slug này.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở list = GET feedbacks thật» · filter status · nav sibling · tạo CTX |
| Design | zone `FEEDBACK-LIST` · dual · chips + card meta · **cấm** export |
| SA | giữ Integration proxy · **cấm** ERP.* / invent path |
| Dev iOS + Android | cùng §B · page=1 pageSize=50 · **cấm** mock SSOT |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `FEEDBACK-LIST` · `data-phone-frame=430` |
| Title | Góp ý hệ thống |
| CTA | Gửi góp ý mới |
| Empty | Chưa có góp ý. |
| Fail load | Không tải được danh sách góp ý. |
| Chips | Tất cả · Chờ xác nhận · Đã xác nhận · Đang thực hiện · Đã thực hiện · Loại bỏ |
| Datetime | ICT `formatIctDisplay` · empty `—` |

## § Cấm

- In-app mock feedbacks làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only feedback path / `nhan-dan/gop-ys`  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Wire create/status/files trên slug list  
- Overwrite peer `feedback-*` P1 sheet artifacts  

## Version meta (REQUIRED)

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
| taskId | `task_8119d3d2` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
