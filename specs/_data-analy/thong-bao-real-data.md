# Real-data bind — thong-bao (list)

| | |
|---|---|
| feature | `thong-bao` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Notification inbox proxy |
| packKind | `list` |
| taskId | `task_bc71b6e4` |
| webPage | `OpsInboxPage.tsx` · zone `OP-02` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `thong-bao-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · GET `notification/inbox` · `NotificationInboxController.GetList` | «Không có thông báo» · **không** mock | «Không tải được thông báo. Thử lại.» |
| `session` | Bearer / hasAccessToken guest gate | guest copy | 401 mark-read → toast |
| `local` | reload / markingId | — | — |
| `derived` | datetime = sentAt \|\| createdAt · unread style | — | — |
| `write` | POST `notification/inbox/{id}/mark-read` | — | «Không đánh dấu đã đọc. Thử lại.» |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| id | (key) | Hidden | — | GET items[].id | POST path id | yes | yes |
| title | (title) | Text | — | GET title | — | yes | yes |
| isUnread | Chưa đọc | Badge/dot | — | GET isUnread | mark-read → false | yes | yes |
| priority | (chip) | Chip meta | — | GET priority | — | yes | yes |
| type | (chip) | Chip meta | — | GET type | — | yes | yes |
| sentAt | (datetime) | Text datetime | — | GET sentAt\|\|createdAt | — | yes | yes |
| btnReload | Làm mới | Toolbar | — | GET refetch | — | yes | yes |
| guestGate / CTA | Đăng nhập… | Empty/nav | — | session local | — | yes | yes |
| markRead | (tap unread) | Row action | — | POST mark-read | isUnread | yes | yes |
| search / filters | — | **OUT** | — | — | — | no UI | no UI |
| body / detail | — | **OUT** | — | — | — | no | no |
| mark-all-read | — | **OUT** | — | — | — | no UI | no UI |

§B path **khớp** BFF table — list GET + mark-read POST trên slug.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | labels = static lookup | `OPS_LOOKUP_STATIC` · `useFormOptions('web-rmms-ops')` fallback | Invent dropdown catalogKind · filter invent |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

| State | Trigger | UI |
|-------|---------|-----|
| guest | !token | OP-06 guest + CTA login |
| loading | mount / reload GET | «Đang tải…» · ẩn empty |
| ready | GET 200 · items>0 | rows OP-03 |
| empty | GET 200 · [] · !error | «Không có thông báo» |
| error | GET fail | error + retry + toast |
| mark-read | unread tap | POST · clear badge · disable row |
| mark-read-error | POST fail | toast · giữ unread |
| reload | header | refetch GET |

`progress: list + mark-read lifecycle` — **không** create/edit workflow trên slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở list = GET inbox thật» · mark-read · guest gate · tạo CTX |
| Design | zone `OP-02`/`OP-03`/`OP-04`/`OP-06` · dual · **cấm** filter/export/detail invent |
| SA | giữ Notification proxy · **cấm** ERP.* / invent `api/v1/ops` |
| Dev iOS + Android | cùng §B · page=1 pageSize=50 · **cấm** mock SSOT · **không** overwrite `ops` |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `OP-02` · list-surface=inbox |
| Title | Thông báo |
| Empty | Không có thông báo |
| Fail load | Không tải được thông báo. Thử lại. |
| Mark-read fail | Không đánh dấu đã đọc. Thử lại. |
| Guest | Đăng nhập để xem thông báo. · CTA Đăng nhập |
| Datetime | ICT `formatIctDisplay` · empty `—` |

## § Cấm

- In-app mock notifications làm SSOT (`GAP-MOB-REAL-02`)
- Invent `api/v1/ops` / mobile-only inbox DTO fork
- Bind `mfeStdUrl` / ERP.*
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**
- Wire create/edit/delete / mark-all / detail trên slug list
- Overwrite peer `ops-*` artifacts

## Version meta (REQUIRED)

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
