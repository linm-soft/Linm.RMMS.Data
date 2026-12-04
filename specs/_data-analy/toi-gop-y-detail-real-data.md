# Real-data bind — toi-gop-y-detail (sheet detail)

| | |
|---|---|
| feature | `toi-gop-y-detail` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Integration feedbacks + FileService + image-marks |
| packKind | `sheet` |
| taskId | `task_c032ddbd` |
| webPage | `FeedbackDetailPage.tsx` · zone `FEEDBACK-DETAIL` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `toi-gop-y-detail-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | GET `integration/feedbacks/{id}` · POST `…/{id}/status` · files · marks · `AppFeedbacksController` | 404/null → detailFail | detailFail / statusFail · **cấm** fake 200 |
| `session` | Bearer · admin = Linm Soft session | non-admin → read-only | 401 → reuse login · 403 status |
| `local` | confirm/reply form · timelineOpen · busy | validation ticketNeed / replyNeed | imageBusy |
| `copy` | `FEEDBACK_LOOKUP_STATIC` | — | **cấm** invent copy lệch lookup |
| `derived` | nextStatus / canReject / actionLabel · media blobs | — | imageMiss soft |

**Cấm** `demoItems` / hardcode feedback làm nguồn ship (`GAP-MOB-REAL-02`).

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Chi tiết góp ý | TopBar title | — | local | — | yes | yes |
| screenName | Màn hình/tính năng | Text read | — | GET | — | yes | yes |
| body | Nội dung | Text read | — | GET | — | yes | yes |
| images | Hình ảnh đính kèm | Image+pin | — | GET mediaIds + files + marks | — | yes | yes |
| senderName | Người gửi | Text meta | — | GET | — | yes | yes |
| submittedAt | (datetime) | Text datetime | — | GET | — | yes | yes |
| status | (badge) | Badge | — | GET | POST status | yes | yes |
| ticket* / timeline | Ticket | Text / timeline | — | GET | — | yes | yes |
| reply* | Phản hồi | Text / Image | — | GET | POST reply* | yes | yes |
| btnCopy | Copy | Button ghost | — | local clipboard | — | yes | yes |
| btnReject / btnNext | Loại bỏ / action | Button | — | POST status | `status` | yes | yes |
| ticketNameIn | Tên ticket | TextField | — | write confirmed | `ticketName` | yes | yes |
| nextTicketId | Số ticket | TextField RO | — | GET | — | yes | yes |
| ticketDue | Dự kiến hoàn thành | Date | — | write | `ticketDueOn` | yes | yes |
| confirmNoteIn | Ghi chú | TextArea | — | write | `confirmNote` | yes | yes |
| replyText | Phản hồi | TextArea | — | write done | `replyBody` | yes | yes |
| replyImages | Ảnh phản hồi | ImageUpload | — | files/* + commit | → `replyMediaIds[]` | yes | yes |
| back | (back) | BackButton | — | nav `toi-gop-y` | — | n/a | yes |
| filter / export / search / PUT / DELETE | — | **OUT** | — | — | — | no | no |

§B path **khớp** BFF table — GET by id + optional status + file/marks trên slug.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | copy + status labels = static lookup | `FEEDBACK_LOOKUP_STATIC` | Invent dropdown catalogKind · master CUC |

## §D — Map / vẽ (`packKind=sheet`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | pin **read-only** trên ảnh (nx/ny từ marks) |
| Layer | — |
| Load | GET feedback by id · files · marks GET |
| Save | POST status (admin) · reply commit |
| Pick | gallery/camera chỉ khi admin reply |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| row | GET | — | GET by id | fields / badge |
| media/pins | files + marks | — | GET | gallery |
| adminGate | session Linm Soft | — | — | show/hide CTAs |
| busy | local | status/reply | POST | disable buttons |
| confirmOpen / replyOpen | local | user | — | forms |
| status lifecycle | entity | admin | POST status | pending→confirmed→doing→done · rejected |
| fail | 4xx/5xx / net | — | GET/POST | error copy · **cấm** fake ok |

`progress: status workflow` trên slug (admin) · non-admin = read-only.

### Status transitions (web SSOT)

| From | Next CTA | Reject |
|------|----------|--------|
| `pending` / `sent` | `confirmed` (confirm form) | yes |
| `confirmed` | `doing` | yes |
| `doing` | `done` (reply form) | yes |
| `done` | reply nếu thiếu `replyBody` | no |
| `rejected` | — | — |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «GET by id thật · admin status/reply · dual + CTX» |
| Design | zone `FEEDBACK-DETAIL` · dual · read + admin forms · **cấm** export/filter |
| SA | giữ Integration + File + marks · **cấm** ERP.* / invent path · align URL-MAP |
| Dev iOS + Android | cùng §B · admin gate · **cấm** mock SSOT |

## Demo / web rows (tham chiếu UI — **không** fake GET/status 200)

| Field | Value |
|-------|-------|
| Zone | `FEEDBACK-DETAIL` · `data-phone-frame=430` |
| Title | Chi tiết góp ý |
| Read | screen · body · media/pin · sender · submittedAt · status · ticket · reply |
| Admin | Copy · Loại bỏ · Xác nhận/Thực hiện/Hoàn thành · reply+ảnh |
| Error | Không tải được góp ý. · Không đổi được trạng thái |
| filter/export | **none** |

## § Cấm

- In-app mock GET/status 200 làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only feedback path / `nhan-dan/gop-ys`  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Wire list/create PUT/DELETE trên slug detail  
- Overwrite peer `feedback-*` P1 sheet artifacts  
- Show admin CTAs khi không Linm Soft session  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T14:20:56.000Z |
| versionGate | ok |
| contentHash | sha256:tgyd-real-20261119a |
| taskId | `task_c032ddbd` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
