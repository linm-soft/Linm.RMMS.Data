# PO Requirement — thong-bao (mobile · list)

| | |
|---|---|
| feature | `thong-bao` |
| title | [Mobile] Thông báo |
| packKind | `list` |
| changeScope | `new_page` |
| lane | native dual (iOS + Android) · **cấm** mfeStdUrl / WebView |
| parent | shell / Home bell · guest CTA → `trang-chu` |
| siblings | none (web **no detail P1**) |
| peer | `ops` legacy `#sc-ops` / `/ops` — same Notification API · **không** overwrite |
| demo | **N/A** · zone web `OP-02` |
| BFF | `GET mobile-bff/api/v1/notification/inbox?page=1&pageSize=50` · `POST …/notification/inbox/{id}/mark-read` · DOMAIN Notification · **cấm ERP.*** · **cấm invent** `api/v1/ops` |
| thisAction | **List thông báo** only · header reload · unread tap → mark-read |
| taskId | `task_e7c1831a` |
| prior | data_analy `confirmed` · contentHash `sha256:thong-bao-analy-20261119` · hash skip · **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| autoApprove | ON · handoff Design không chờ board |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e / start:std ở role PO |
| status | `confirmed` |

**Cấm:** invent filter/search UI (**GAP-F-TB-01**) · mark-all (**GAP-F-TB-02**) · detail route · typed CRUD · export · overwrite `ops-*` · ERP.* · mfeStdUrl · mock list SSOT · raw Alert · watermark · re-scan demo.

## 1. Goal / DoD

Staff / guest mở **Thông báo** từ shell hoặc Home bell → inbox list thật từ BFF Notification · **Làm mới** refetch · tap unread → POST mark-read · guest gate khi !token · dual kit iOS/Android.

**DoD (PASS khi):**
1. Screen `/thong-bao` · zones `OP-02`/`OP-03`/`OP-04`/`OP-06` · LargeTitle «Thông báo» · header reload · scroll list rows.
2. Appear (có token) → `GET notification/inbox?page=1&pageSize=50` · **không** mock SSOT.
3. Guest `!token` → OP-06 «Đăng nhập để xem thông báo.» · CTA «Đăng nhập» → `trang-chu` · **không** fake rows.
4. Empty `[]` → «Không có thông báo» · fail → «Không tải được thông báo. Thử lại.» + retry · loading «Đang tải…» ẩn empty.
5. Row: `title` · unread badge khi `isUnread` · optional priority/type chips (ẩn nếu empty) · `sentAt \|\| createdAt` ICT · empty `—`.
6. Unread tap → `POST notification/inbox/{id}/mark-read` · clear badge · disable row · fail → toast «Không đánh dấu đã đọc. Thử lại.» · giữ unread.
7. Read row = disabled · **0** nav detail · **0** filter/export/mark-all.
8. Back → parent shell / home · peer `ops` **không** overwrite.
9. Dual iOS 6.9" + Android emulator · cùng copy/bind/kit · **cấm** raw Alert.

## 2. Screens / zones

| Screen id | Route | Zone | Chrome |
|-----------|-------|------|--------|
| `OP-02` | `/thong-bao` | `data-list-surface=inbox` · phone frame | LargeTitle · reload · list · system back |
| `OP-03` | (row) | `.row` | ListRow pressable |
| `OP-04` | (unread) | `.unreadBadge` | badge/dot «Chưa đọc» |
| `OP-06` | (empty/guest) | guestGate / empty | empty + CTA / empty copy |

### Layout (1 surface · `tabs: none` · `filter: none` · `toolbar: reload` · `export: none`)

1. **Nav** — LargeTitle «Thông báo» · back → shell/home
2. **Toolbar** `btnReload` — «Làm mới» → GET refetch
3. **Guest** `guestGate` — khi !token · CTA → `trang-chu`
4. **List** — loading / error / empty / rows (`row.card`)

### Field inventory (controlHint)

| id | VN | controlHint | Required | Source |
|----|----|-------------|----------|--------|
| pageTitle | Thông báo | LargeTitle | * | OPS_LOOKUP_STATIC |
| btnReload | Làm mới | Toolbar | * | GET refetch |
| guestGate | Đăng nhập để xem thông báo. | Empty | * | session !token |
| guestLoginCta | Đăng nhập | Button primary | * | nav → `trang-chu` |
| listLoading | Đang tải… | Loading | * | GET in-flight |
| listError | Không tải được thông báo. Thử lại. | Text error | * | GET fail |
| listEmpty | Không có thông báo | Text empty | * | GET 200 · [] |
| row.card | — | ListRow button | * | unread → mark-read |
| row.title | (title) | Text | * | GET title |
| row.unreadBadge | Chưa đọc | Badge/dot | * | GET isUnread |
| row.priority | (chip) | Chip meta | | GET · ẩn nếu empty |
| row.type | (chip) | Chip meta | | GET · ẩn nếu empty |
| row.sentAt | (datetime) | Text datetime | * | sentAt\|\|createdAt ICT |
| markReadError | Không đánh dấu đã đọc. Thử lại. | Toast | * | POST fail |
| back | (system) | BackButton | * | → shell/home |
| body / linkRef / search / filter / export / mark-all / detail | — | **OUT** | | **cấm** invent |

## 3. Action tree (1 action = 1 feature)

```
trang-chu / shell            ← parent Home bell / tab · không implement turn này
└── thong-bao                ← THIS · list · OP-02
    ├── back → shell/home    ← chrome · không enqueue
    ├── guest → trang-chu    ← CTA đăng nhập · nav · không enqueue
    ├── reload               ← GET inbox · in-page · không enqueue
    └── row mark-read        ← unread tap · POST mark-read · in-page · không enqueue
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `thong-bao` | List + reload + mark-read | list | **this** `task_e7c1831a` |
| `trang-chu` | Home / guest target | hub | **không** |
| `ops` | peer legacy inbox | list | **không** · **cấm** overwrite |

## 4. Device AC (iOS + Android · dual)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-TB-01 Open | Login · shell/Home bell | Mở `/thong-bao` | LargeTitle + reload + list · GET page=1 pageSize=50 |
| AC-TB-02 Bind | GET 200 · items≥1 | Load OK | Rows title/unread/chips/datetime · **không** mock |
| AC-TB-03 Empty | GET 200 · [] | Load OK | «Không có thông báo» · **không** error |
| AC-TB-04 Fail | Network/BFF error | Fail GET | «Không tải được thông báo. Thử lại.» · retry · rows=[] |
| AC-TB-05 Reload | List ready | Tap «Làm mới» | Refetch GET · loading ẩn empty |
| AC-TB-06 Guest | !token | Open | Guest copy + CTA «Đăng nhập» → `trang-chu` · **không** fake rows |
| AC-TB-07 Mark-read | Unread row | Tap row | POST mark-read · clear badge · disable row |
| AC-TB-08 Mark-read fail | POST fail | Tap unread | Toast «Không đánh dấu đã đọc. Thử lại.» · giữ unread |
| AC-TB-09 Read disabled | isUnread=false | Tap | No POST · no detail nav |
| AC-TB-10 Meta hide | priority/type empty | Render | Ẩn chips |
| AC-TB-11 Datetime | sentAt empty | Render | fallback createdAt · else `—` · ICT |
| AC-TB-12 Back | Tap back | Navigate | → parent shell/home |
| AC-TB-13 Dual | Same AC | iOS 6.9" + Android emulator | Cùng copy/bind/kit · **cấm** raw Alert |
| AC-TB-14 No filter | List surface | Inspect | **Không** filter/search (**GAP-F-TB-01**) · **không** mark-all (**GAP-F-TB-02**) · **không** export/detail |
| AC-TB-15 Auth mark | 401 on POST | Mark-read | Toast/error kit · **không** clear unread fake |

## 5. Non-goals / Cấm

- ERP.* / Domains/Master · invent `api/v1/ops` · mobile-only inbox DTO fork  
- `mfeStdUrl` · WebView HTML · `yarn start:std` / e2e ở role PO  
- Detail sheet / `:id` · body/linkRef trên list · create/edit/delete  
- Filter chips / search · mark-all-read · export toolbar  
- Overwrite peer `ops-*` · mock list SSOT · watermark · raw `UIAlert`/`AlertDialog`  
- Re-scan demo HTML / crawl DemoRoot (`GAP-PO-DEMO-RESCAN-01`)

## 6. Gaps (handoff Design / SA / Dev)

| ID | Note | Owner next |
|----|------|------------|
| GAP-F-TB-01 | BE query search/status/priority/type/unreadOnly · web **không** UI — **cấm** invent filter | Design + SA + Dev |
| GAP-F-TB-02 | BE `mark-all-read` · web **không** — **OUT** slug | Design + Dev |
| GAP-MOB-TB-NAV-01 | Native route `/thong-bao` · entry shell/Home bell · guest → `trang-chu` | Design + Dev |
| GAP-MOB-TB-DATA-01 | GET inbox + POST mark-read bind §B · pageSize=50 · ICT | SA + Dev |
| GAP-MOB-TB-PEER-01 | ≠ overwrite `ops-*` · same Notification API cite | Design + Dev + SA |

## 7. Handoff → Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios\|android/index.html` |
| zones | `OP-02` · `OP-03` · `OP-04` · `OP-06` · btnReload · row.card · loading/empty/error/guest |
| kit | LargeTitle · header reload · `LinmListRow` · unread badge · chips · `LinmToast` / error kit |
| reviewUrl | (Design fill) |
| peerStdUrl | — (native) |
| filter | none · export=none · toolbar=reload |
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
| generatedAt | 2026-11-19T09:56:00.000Z |
| versionGate | ok |
| contentHash | sha256:thong-bao-po-req-20261119a |
| analyContentHash | sha256:thong-bao-analy-20261119 |
| status | done |
| taskId | task_e7c1831a |
| changeScope | new_page |
| packKind | list |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
