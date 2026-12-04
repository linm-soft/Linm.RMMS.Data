# Control hint — tuan-duong-lich-su (list · `/tuan-duong/lich-su`)

| | |
|---|---|
| feature | `tuan-duong-lich-su` |
| title | Nhật ký tuần đường |
| kind | `list` |
| packKind | **`list`** (STATUS · BY-URL · URL-MAP · journal group · **≠** hub · **≠** typed Kind A–G) |
| changeScope | `new_page` (native BY-URL · web `HistoryPage` SSOT · Delta: **cấm** typed CRUD new_page) |
| status | **done** |
| taskId | `task_48f831aa` |
| autoApprove | `ON` |
| demo | **N/A** · zones `sc-patrol-history` / `history-*` / `row-history-*` / `sheet-history-filter` |
| ctx | `docs/context/features/tuan-duong-lich-su.md` · peer `patrol-history.md` cite |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileA/HistoryPage.tsx` |
| webRoute | `/tuan-duong/lich-su` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `tuan-duong-lich-su` · list |
| urlMap | `URL-MAP.md` · `HistoryPage` · **live** `GET /patrol/check-ins` (URL-MAP `sessions` = **stale** · GAP cite) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T10:36:12.000Z` |
| thisAction | **List nhật ký tuần đường** only · GET check-ins + `patrolType=Tuần đường` · filterScope `patrol-journal` · journal day→ca→points · print official · row → `tuan-duong-detail` · **không** POST |
| parent | `tuan-duong` quick.history |
| peer | `patrol-history` · `patrol-history-detail` — **cite only · cấm overwrite** |

**Cấm:** invent `api/v1/tuan-duong-lich-su` · ERP.* · Domains/Master · mfeStdUrl · typed CRUD · Excel Kind A–G · bind primary `GET patrol/sessions` trên slug này · ship mock journal · gộp detail/mo-ca/ket-ca · overwrite peer `patrol-history*`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech |
| [`tuan-duong-lich-su-bff-endpoints.md`](tuan-duong-lich-su-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`tuan-duong-lich-su-real-data.md`](tuan-duong-lich-su-real-data.md) | 6b bind §A–§F |
| [`tuan-duong-lich-su-action-tree.md`](tuan-duong-lich-su-action-tree.md) | 7 tree + share |

## § Source

| Source | Cite |
|--------|------|
| Web page | `HistoryPage.tsx` · `data-testid=sc-patrol-history` |
| Endpoint | `patrolSessionsEndpoint.searchCheckIns` → `GET /patrol/check-ins` |
| Filter | `phoneListFilterSession` scope **`patrol-journal`** · STATUS_OPTIONS · settle ≤62d |
| Print | `officialPrintFromCheckIns` · `PatrolOfficialPrintModal` · kind `road` |
| Nav | `paths.patrolSession(sessionId)` → `/tuan-duong/:id` |
| BY-URL | parent hub children · list |
| Peer | `patrol-history` P1 native · cite parity · **không** gộp STATUS |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | List owner | `sc-patrol-history` | title «Nhật ký tuần đường» · lookup `history.title.road` |
| — | Search | `history-search` | debounce 300ms · max 80 |
| — | Filter sheet | `sheet-history-filter` · scope `patrol-journal` | status · from/to · Apply/Today · **live** |
| — | Chip | `history-filter-chip` | khi filterOn |
| — | Journal | day → ca → points | `groupJournal` |
| — | Row ca | `row-history-{sessionId}` | → detail |
| — | Empty | `history-list-empty` / `history-filter-empty` | live |
| — | Toolbar | print + filter | print = official · **≠** Excel Kind A–G |
| — | export Kind A–G | `export: none` (Excel) | print official = **yes** (web) |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (HistoryPage + BY-URL) | Surface |
|----|---------|----------------------------|---------|
| GAP-MOB-TDLS-NAV-01 | peer `patrol-history` / hub quick | Dual route `/tuan-duong/lich-su` · STD VN | entry |
| GAP-MOB-TDLS-SCR-01 | Web HistoryPage | Dual Design pack + reviewUrl | screen |
| GAP-MOB-TDLS-API-01 | Live GET check-ins (+ patrolType road) | Native Mobile.Bff proxy same · **≠** sessions-as-primary | data |
| GAP-MOB-TDLS-FLT-01 | filterScope `patrol-journal` | Server search/status/from/to · chip · ≤62d | filter |
| GAP-MOB-TDLS-JRN-01 | groupJournal day→ca→points | Bind check-in rows · badge status | list |
| GAP-MOB-TDLS-PRT-01 | Official print road | Toolbar In · empty/disabled when 0 | print |
| GAP-MOB-TDLS-DTL-01 | Row → session detail | enqueue/cite `tuan-duong-detail` | nav |
| GAP-MOB-TDLS-MAP-01 | URL-MAP says sessions | Correct to check-ins · cite GAP | docs |
| GAP-MOB-TDLS-PEER-01 | peer `patrol-history*` | **cite** · **cấm** overwrite | share |

**OUT:** invent controller · ERP.* · mfeStdUrl · typed CRUD · Excel export · POST check-in · gộp detail vào slug.

## UI control — `#sc-patrol-history` (native dual)

| Field / zone | VN | controlHint | Kit | Notes |
|--------------|----|-------------|-----|-------|
| pageTitle | Nhật ký tuần đường | LargeTitle / NavTitle | `LinmLargeTitle` / `LinmTopBar` | `history.title.road` · inspect title = peer |
| navPrint | In | IconButton | toolbar | disabled loading/empty |
| navFilter | Lọc | IconButton | toolbar | open filter sheet · pressed when open |
| search | Tìm mã ca, tuyến, nội dung… | SearchField | `LinmSearchField` | `history-search` |
| filterChip | (status · range) | Chip | chip | tap → sheet |
| filterStatus | Trạng thái | Select | sheet | All / Đang tuần / Hoàn thành / Bỏ sót / Offline queue |
| filterFrom / filterTo | Từ / Đến ngày | DateField pair | sheet | ICT yyyy-MM-dd · ≤62d |
| filterToday | Hôm nay | TextButton | sheet | settle today |
| filterApply | Áp dụng | PrimaryButton | sheet | settleListRange |
| loading | Đang tải… | Skeleton/Text | chrome | |
| emptyDefault | Chưa có điểm tuần | Empty | `history-list-empty` | |
| emptyFilter | Không có… khớp bộ lọc | Empty | `history-filter-empty` | |
| dayHeader | (ngày ICT) | SectionTitle | journal | |
| caHead | Ca {code} | ListRow + Badge | `LinmListRow` · `LinmBadge` | tap → detail |
| caSub | person · route | Text | | |
| caKm | km span | Text | | chainageKmOnly |
| pointTime | HH:mm | Text | rail | |
| pointChainage | (label) | Text | | |
| pointContent | nội dung | Text | | trống → `—` |
| pointResolved | Đã giải quyết… | Text | | + onSiteResult |
| toastLoadFail | Không tải được nhật ký. | Toast | `LinmToast` | **cấm** alert |
| toastRangeMax | Khoảng ngày tối đa 62 ngày. | Toast | warning | |
| export Excel | — | — | **OUT** | |

## Fields (dual VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Nhật ký tuần đường | Title | * | LOOKUP road | |
| search | Tìm… | Search | | query `search` | |
| status | Trạng thái | Select | | query `status` | enum STATUS_OPTIONS |
| from / to | Từ / Đến | Date | * | query | default today |
| ca.code | Ca %s | Text | * | sessionCode | |
| ca.person | Người | Text | * | userDisplayName/userName | `—` |
| ca.route | Tuyến | Text | * | sessionRouteName/sessionRoute | |
| ca.status | Badge | Badge | * | sessionStatus | tone map |
| ca.km | Km | Text | | sessionKm*Label | |
| point.time | Giờ | Text | * | checkIn.createdAt ICT | |
| point.chainage | Lý trình | Text | | chainageLabel | |
| point.content | Nội dung | Text | * | content | |
| point.resolved | Xử lý tại chỗ | Text | | resolvedOnSite + onSiteResult | |
| print | In | Button | | officialPrintFromCheckIns | road |

## Tech factors

| Factor | List `tuan-duong-lich-su` | Note |
|--------|---------------------------|------|
| GPS | no capture | RO labels only |
| camera | no | — |
| offline | list mở · empty/error | **cấm** demo bind |
| map | no | — |
| filter | search+status+from/to · scope `patrol-journal` | ≤62d · **≠** supervise-road |
| patrolType | locked `Tuần đường` | inspect = peer/menuMode · **cấm** omit |
| print | official road | **≠** Excel Kind A–G |
| export Excel | **none** | **cấm invent** |
| token | Keychain / Encrypted | Bearer BFF |

## Hành vi

| Case | UI |
|------|-----|
| Appear | boot filter scope · GET check-ins road · groupJournal |
| Search debounce | 300ms reload |
| Filter apply | settle range · write session · reload |
| Filter today | from=to=today |
| Range >62d | toast warning · không apply |
| Row ca | → `tuan-duong-detail` `/tuan-duong/:sessionId` |
| Print | modal official · disabled khi empty/loading |
| Load fail | toast · empty list |
| Visibility + no saved filter | reset today |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:36:12.000Z |
| versionGate | ok |
| contentHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| taskId | `task_48f831aa` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
