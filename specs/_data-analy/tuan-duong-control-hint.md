# Control hint — tuan-duong (mobile hub · `/tuan-duong`)

| | |
|---|---|
| feature | `tuan-duong` |
| title | Tuần đường |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native greenfield · web `PatrolHubPage` SSOT) |
| status | **done** |
| taskId | `task_c10bacd4` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web zones testid `sc-patrol-home` / `patrol-*` |
| ctx | `docs/context/features/tuan-duong.md` · peer cite `patrol-home.md` · `24-TUAN-DUONG-DUONG-BO.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileA/PatrolHubPage.tsx` |
| webRoute | `/tuan-duong` · alias `/field/tuan-duong` (redirect) |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `tuan-duong` hub |
| urlMap | `URL-MAP.md` · `PatrolHubPage` · `GET /patrol/sessions` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T03:32:00.000Z` |
| thisAction | **Hub `/tuan-duong` only** · hero + KPI + Hôm nay + start-options + quick · **cấm** typed CRUD list · **cấm** gộp Activity cuc/hoat-dong |
| peerP1 | `patrol-home` — **cite only · cấm overwrite** |

**Cấm:** invent `api/v1/tuan-duong` · ERP.* · mfeStdUrl · ship demo leftover hero · FilterBar/export Kind A–G · overwrite `patrol-home` / `cuc-tuan-tuan-duong*`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`tuan-duong-bff-endpoints.md`](tuan-duong-bff-endpoints.md) | 6 BFF · **không invent** |
| [`tuan-duong-action-tree.md`](tuan-duong-action-tree.md) | 7 tree + share |
| [`tuan-duong-real-data.md`](tuan-duong-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PatrolHubPage.tsx` · `data-testid=sc-patrol-home` · QUICK rows · LOOKUP `PATROL_LOOKUP_STATIC` |
| Endpoint | `services/patrol/endpoint.ts` · sessions · check-ins · start-options |
| Paths | `WebRmmsMobileA/paths.ts` · `WebRmmsShell/paths.ts` |
| Entry | shell field tab · `trang-chu` qaPatrolPoint / gridPatrolMap |
| URL-MAP | `/tuan-duong` · slug `tuan-duong` · kind **hub** |
| BY-URL | children mo-ca / diem-tuan / lich-su / detail / ket-ca |
| Peer | `patrol-home` mobile P1 · **không** gộp STATUS |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + PatrolHubPage) | Surface |
|----|---------|------------------------------|---------|
| GAP-MOB-TD-HUB-01 | peer `patrol-home` P1 | Native route `/tuan-duong` · same hub RO | screen |
| GAP-MOB-TD-HUB-02 | — | GET sessions + check-ins + start-options · POST begin-shift · **cấm** invent hub ctrl | BFF |
| GAP-MOB-TD-HUB-03 | — | CTA / rows → BY-URL siblings · **không** gộp sheet | nav |
| GAP-MOB-TD-HUB-04 | — | **cấm** typed CRUD FilterBar/export trên hub | pack |
| GAP-MOB-TD-HUB-05 | peer sample hero risk | live DTO only · empty → `—` | bind |

**OUT:** invent hub API · ERP.* · mfeStdUrl · gộp `cuc-tuan-tuan-duong` · overwrite `patrol-home`.

## § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Shell field tab Tuần đường | chrome `shell-tabs` | **không** enqueue |
| 0 | In-page segment Tuần đường | `patrol-segment` idx 0 | this screen |
| 1 | Segment Chấm công | `patrol-segment` idx 1 | sibling `cham-cong` |

## UI control — `#sc-tuan-duong` (native dual · web `sc-patrol-home`)

| Field / zone | VN | controlHint | Kit | Notes |
|--------------|----|-------------|-----|-------|
| pageTitle | Tuần đường | LargeTitle | `LinmLargeTitle` | LOOKUP |
| navSync | Lưu trữ | IconButton | `LinmTopBar` | → `luu-tru` · badge offlineCount |
| segPatrol | Tuần đường | Segment | `LinmSegment` | idx 0 |
| segAttendance | Chấm công | Segment | `LinmSegment` | → `cham-cong` |
| heroLoading | … | Skeleton | hero | `patrol-hero-loading` |
| heroEmpty | Chưa có ca | Empty + CTA | `LinmHeroCard` | `patrol-hero-empty` |
| heroActive | Ca đang chạy | HeroCard + Progress | `LinmHeroCard` · `LinmProgress` | live session |
| heroSignal | Tín hiệu | SignalQuality | `LinmNetSignalMark` | Tốt/TB/Yếu/Mất mạng |
| heroRoute | (route) | Text | hero title | raw · trống → `—` |
| heroPerson | (user) | Text | hero meta | userDisplayName / userName |
| heroCheckFmt | Điểm tuần n/3 | Text | hero | checkInCount |
| heroCoverFmt | Độ phủ n% | Text | hero | coveragePercent |
| btnContinueMap | Bản đồ ca | Button | secondary | → `ban-do-tuan` khi live |
| btnCheckIn | Ghi điểm tuần | Button | primary | → session diem-tuan / draft |
| btnOpenSession | Mở ca / Thêm ca | PrimaryButton | CTA | → `tuan-duong-mo-ca` |
| startOptions.* | Bắt đầu ca | ListRow | start list | POST sessions · routeCode |
| btnPinHere | Ghim vị trí hiện tại | PrimaryButton | GPS handoff | → diem-tuan + lat/lng |
| kpiStrip | 3 KPI | KpiStrip | `LinmKpiStrip` | đã ghi / còn / phủ |
| todayToggle | Hôm nay | SectionToggle | section | expand |
| todayEmpty | Chưa có… | Empty | empty | |
| todayGroup.* | PAT-* + điểm | ListRow / expand | `LinmListRow` | tap → detail |
| todayMore | Xem thêm | Button | pager | loadMore check-ins |
| quick.* | Thao tác nhanh | ListRow × n | `LinmListRow` | roleCaps filter |
| staff.* | Ca nhân sự | Search + List + pager | staff | audience=staff · ẩn ordinary |
| toast.* | load / checkIn / start | Toast | `LinmToast` | **cấm** alert |

## Fields (dual VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Tuần đường | Text | * | LOOKUP | |
| hero.route | Tuyến | Text RO | * | session.route | **cấm** sample QL.1 |
| hero.user | Người tuần | Text RO | * | userDisplayName/userName | trống → `—` |
| hero.status | Đang tuần | Badge | * | status active | |
| hero.checkInCount | Điểm tuần | Number | * | checkInCount | fmt n/3 P1 |
| hero.coverage | Độ phủ | % | * | coveragePercent | |
| kpi.checked | Đã ghi điểm tuần | KPI | * | checkInCount | |
| kpi.remaining | Còn lại | KPI | * | max(0,3−count) | |
| kpi.coverage | Độ phủ | KPI | * | coveragePercent | |
| today[].code | PAT-* | Text | * | GET sessions | |
| today[].route | Tuyến | Text | * | route/routeCode | |
| today[].checkIns | Điểm | nested | | GET check-ins | |
| start.routeCode | Tuyến mở ca | Row CTA | * | start-options | POST body |
| offlineBadge | N | Badge | | local queue | ẩn khi 0 |
| staff.search | Tìm NV | Search | | staff list | debounce 300ms |

## Không có trên slug `tuan-duong` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| `/tuan-duong/mo-ca` · `/:id` · `/:id/diem-tuan` · `/:id/ket-ca` · `/lich-su` | sibling BY-URL |
| `/cham-cong` · `/phan-anh` · `/camera-tuan` · `/ban-do-tuan` · `/giam-sat` · `/luu-tru` | quick / segment |
| `/cuc/tuan/tuan-duong*` · `/hoat-dong/tuan/tuan-duong*` | Activity peers |
| peer pack `patrol-home` | cite only |
| FilterBar / export / typed CRUD list | **GAP-MOB-ACT-07** hub |
| Kết ca PUT trên hub | owner `tuan-duong-ket-ca` / detail |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|-----|----------|
| Large title | title | `LinmLargeTitle` |
| Segment | tabs | `LinmSegment` |
| Hero card | hero | `LinmHeroCard` · `LinmProgress` |
| KPI strip | kpi | `LinmKpiStrip` |
| Today / quick rows | list | `LinmListRow` |
| Primary CTAs | button | `LinmPrimaryButton` |
| Signal | net | `LinmNetSignalMark` |
| Toast | toast | `LinmToast` |
| Tab bar field | shell | `LinmTabBar` `shared_kit` |

## Tech factors

| Factor | Hub `tuan-duong` | Note |
|--------|------------------|------|
| GPS | yes (pin / start optional) | mở sheet diem-tuan · **không** block hub load |
| camera | no | sibling `phan-anh` / `camera-tuan` |
| offline | hub mở | badge local · fail GET → toast · **cấm** demo bind |
| map | no | sibling `ban-do-tuan` |
| biometric | no | — |
| push | no | — |
| session mutate | **yes** (POST begin-shift) | PUT kết ca = sibling |

## Hành vi

| Case | UI |
|------|-----|
| Appear | GET sessions self + check-ins day · start-options · **không** demo fallback |
| menuMode `tuan-kiem` | replace → `/tuan-kiem` |
| No active | hero empty + CTA mở ca → `tuan-duong-mo-ca` · start-options POST |
| Has active | hero live · CTA bản đồ / ghi điểm · ẩn/đổi CTA mở |
| Pin | GPS → diem-tuan (session hoặc draft) + handoff lat/lng |
| Today row | → `tuan-duong-detail` |
| Staff (QL) | GET audience=staff · pager |
| Ordinary patrol | **ẩn** staff block |
| Offline / load fail | toast · empty · hub vẫn mở |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:32:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
