# PO Requirement — toi-gop-y (mobile · list)

| | |
|---|---|
| feature | `toi-gop-y` |
| title | [Mobile] [Tôi] → Góp ý hệ thống |
| packKind | `list` |
| changeScope | `new_page` |
| lane | native dual (iOS + Android) · **cấm** mfeStdUrl / WebView |
| parent | `toi` · `#meFeedback` · back only |
| siblings | `toi-gop-y-moi` (POST create) · `toi-gop-y-detail` (GET+status) — **không** gộp |
| peer | `feedback` P1 sheet Me — **không** overwrite |
| demo | **N/A** · zone web `FEEDBACK-LIST` |
| BFF | `GET mobile-bff/api/v1/integration/feedbacks?page=1&pageSize=50[&status=]` · proxy Integration · `AppFeedbacksController` · **cấm ERP.*** · **cấm invent** `api/v1/feedback` / `nhan-dan/gop-ys` |
| thisAction | **List góp ý hệ thống** only · filter status · CTA → moi · row → detail |
| taskId | `task_15761185` |
| prior | data_analy `confirmed` · contentHash `sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461` · hash skip · **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| autoApprove | ON · handoff Design không chờ board |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e / start:std ở role PO |
| status | `confirmed` |

**Cấm:** invent search UI (**GAP-F-TGY-02**) · export · typed CRUD · gộp moi/detail/shell · overwrite `feedback-*` · ERP.* · mfeStdUrl · mock list SSOT · raw Alert · watermark · citizen nhầm · re-scan demo.

## 1. Goal / DoD

Staff mở **Góp ý hệ thống** từ shell Tôi → inbox list thật từ BFF Integration feedbacks · filter status chips · CTA **Gửi góp ý mới** nav sibling · tap row → detail sibling · dual kit iOS/Android.

**DoD (PASS khi):**
1. Screen `/toi/gop-y` · zone `FEEDBACK-LIST` · LargeTitle «Góp ý hệ thống» · primary CTA · status chips · scroll list cards.
2. Appear → `GET integration/feedbacks?page=1&pageSize=50` (+ `status` nếu chip ≠ Tất cả) · Bearer · **không** mock SSOT.
3. Chip change → set status · refetch · loading ẩn empty.
4. Empty `[]` → «Chưa có góp ý.» · fail → «Không tải được danh sách góp ý.» · rows=[].
5. Row title = `screenName` \|\| `code` \|\| `—` · badge `statusLabel` · meta optional (sender/ticket*/confirmNote) · `submittedAt` ICT · empty `—`.
6. CTA → `toi-gop-y-moi` · row tap → `toi-gop-y-detail` + `id` · **0** write API trên slug.
7. Back → parent `toi` · **không** gộp shell / siblings · **≠** peer `feedback` P1.
8. Dual iOS 6.9" + Android emulator · cùng copy/bind/kit · **cấm** raw Alert.
9. **Cấm** search textbox / export toolbar trên list (**GAP-F-TGY-02**).

## 2. Screens / zones

| Screen id | Route | Zone | Chrome |
|-----------|-------|------|--------|
| `FEEDBACK-LIST` | `/toi/gop-y` | `data-zone=FEEDBACK-LIST` · `data-phone-frame=430` | LargeTitle · CTA primary · status chips · list · system back |

### Layout (1 surface · `tabs: none`)

1. **Nav** — LargeTitle «Góp ý hệ thống» · back → `toi`
2. **CTA** `btnNew` — Button primary «Gửi góp ý mới» → `toi-gop-y-moi`
3. **Filter** `statusFilter` — chips: Tất cả / Chờ xác nhận / Đã xác nhận / Đang thực hiện / Đã thực hiện / Loại bỏ → query `status` (`''`·`pending`·`confirmed`·`doing`·`done`·`rejected`)
4. **List** — loading / error / empty / cards (`row.card`)

### Field inventory (controlHint)

| id | VN | controlHint | Required | Source |
|----|----|-------------|----------|--------|
| pageTitle | Góp ý hệ thống | LargeTitle | * | lookup title |
| btnNew | Gửi góp ý mới | Button primary | * | nav sibling moi |
| statusFilter | Tất cả…Loại bỏ | Chip filter | * | local → query `status` |
| listLoading | — | Loading | * | GET in-flight |
| listError | Không tải được danh sách góp ý. | Text error | * | GET fail |
| listEmpty | Chưa có góp ý. | Text empty | * | GET 200 · [] |
| row.card | — | ListRow / Card | * | tap → detail |
| row.screenName | (title) | Text | * | screenName\|\|code\|\|— |
| row.status | (badge) | Badge | * | statusLabel |
| row.senderName | Người gửi | Text meta | | GET · ẩn nếu empty |
| row.ticketName | Tên ticket | Text meta | | optional |
| row.ticketId | Số ticket | Text meta | | optional |
| row.ticketDueOn | Dự kiến hoàn thành | Text date | | ICT date · optional |
| row.confirmNote | Ghi chú | Text meta | | optional |
| row.submittedAt | (datetime) | Text datetime | * | ICT · empty `—` |
| back | (system) | BackButton | * | → `toi` |
| search / export / body / media | — | **OUT** | | **cấm** invent |

## 3. Action tree (1 action = 1 feature)

```
toi                              ← parent shell · #meFeedback · không implement turn này
└── toi-gop-y                    ← THIS · list · FEEDBACK-LIST
    ├── back → toi               ← chrome · không enqueue
    ├── filter status            ← chips → GET ?status= · in-page · không enqueue
    ├── refresh list             ← GET · in-page · không enqueue
    ├── new → toi-gop-y-moi      ← CTA · sibling sheet · enqueue riêng
    └── row → toi-gop-y-detail   ← card tap · sibling · enqueue riêng
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `toi-gop-y` | List + filter + nav | list | **this** `task_15761185` |
| `toi` | parent back | shell | **không** |
| `toi-gop-y-moi` | POST create | sheet | **không** (STATUS draft · queue riêng) |
| `toi-gop-y-detail` | GET + status | sheet | **không** (STATUS draft · queue riêng) |
| `feedback` | peer P1 sheet | sheet | **không** · **cấm** overwrite |

## 4. Device AC (iOS + Android · dual)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-TGY-01 Open | Login · shell Tôi | Tap `#meFeedback` / mở `/toi/gop-y` | LargeTitle + CTA + chips + list · GET page=1 pageSize=50 |
| AC-TGY-02 Bind | GET 200 · items≥1 | Load OK | Cards title/badge/meta/datetime · **không** mock |
| AC-TGY-03 Empty | GET 200 · [] | Load OK | «Chưa có góp ý.» · **không** error |
| AC-TGY-04 Fail | Network/BFF error | Fail GET | «Không tải được danh sách góp ý.» · rows=[] |
| AC-TGY-05 Filter | Chip ≠ Tất cả | Tap chip | Refetch với `status=` · loading ẩn empty |
| AC-TGY-06 Filter all | Chip Tất cả | Tap | Refetch **không** query status |
| AC-TGY-07 Title fallback | screenName empty | Render | code rồi `—` |
| AC-TGY-08 Meta hide | optional empty | Render | Ẩn sender/ticket*/confirmNote |
| AC-TGY-09 CTA | Tap «Gửi góp ý mới» | Navigate | → `toi-gop-y-moi` · **0** POST trên slug |
| AC-TGY-10 Row | Tap card | Navigate | → `toi-gop-y-detail` + id · **0** write trên slug |
| AC-TGY-11 Back | Tap back | Navigate | → parent `toi` |
| AC-TGY-12 Dual | Same AC | iOS 6.9" + Android emulator | Cùng copy/bind/kit · **cấm** raw Alert |
| AC-TGY-13 No search | List surface | Inspect | **Không** search box (**GAP-F-TGY-02**) · **không** export |
| AC-TGY-14 Auth | 401 | GET | Reuse login flow · **không** fake rows |

## 5. Non-goals / Cấm

- ERP.* / Domains/Master · invent `api/v1/feedback` · `nhan-dan/gop-ys` · dedicated FeedbackController trên Mobile.Bff  
- `mfeStdUrl` · WebView HTML · `yarn start:std` / e2e ở role PO  
- Gộp `toi` shell · `toi-gop-y-moi` · `toi-gop-y-detail` · peer `feedback`  
- Search UI · export · typed CRUD · create/status/files trên slug list  
- Mock list làm SSOT · watermark · citizen cổng dân · raw `UIAlert`/`AlertDialog`  
- Re-scan demo HTML / crawl DemoRoot (`GAP-PO-DEMO-RESCAN-01`)

## 6. Gaps (handoff Design / SA / Dev)

| ID | Note | Owner next |
|----|------|------------|
| GAP-F-TGY-01 | Status chips static lookup VN labels | Design + Dev |
| GAP-F-TGY-02 | BE `search` có · UI **không** — **cấm** invent search | Design + SA + Dev |
| GAP-MOB-TGY-NAV-01 | Native route `/toi/gop-y` · entry `#meFeedback` | Design + Dev |
| GAP-MOB-TGY-DATA-01 | GET feedbacks bind §B · pageSize=50 | SA + Dev |
| GAP-MOB-TGY-PEER-01 | ≠ overwrite `feedback-*` P1 | Design + Dev |
| DEP-MOI | Sibling `toi-gop-y-moi` STATUS draft | PO note · không block list DoD |
| DEP-DETAIL | Sibling `toi-gop-y-detail` STATUS draft | PO note · không block list DoD |

## 7. Handoff → Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios\|android/index.html` |
| zones | `FEEDBACK-LIST` · btnNew · statusFilter · row.card · loading/empty/error |
| kit | LargeTitle · `LinmPrimaryButton` · chip/filter · `LinmListRow`/card · `LinmBadge` · Toast/error |
| reviewUrl | (Design fill) |
| peerStdUrl | — (native) |
| filter | status chips · export=none |
| autoApprove | ON |
| next | `/agent-design-mobile` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T15:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:tgy-po-req-20261119a |
| analyContentHash | sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461 |
| status | done |
| taskId | task_15761185 |
| changeScope | new_page |
| packKind | list |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
