# Control hint — tuan-kiem (mobile hub · `/tuan-kiem`)

| | |
|---|---|
| feature | `tuan-kiem` |
| title | Tuần kiểm |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native greenfield · web `InspectHubPage` SSOT) |
| status | **done** |
| taskId | `task_5505f9ea` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web zones `inspect-*` / `btn-open-inspect` · `TK-00` |
| ctx | `docs/context/features/tuan-kiem.md` · chain cite `tuan-kiem-context.md` · peer `tuan-duong.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileA/InspectHubPage.tsx` |
| webRoute | `/tuan-kiem` · alias `/field/tuan-kiem` (redirect) |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `tuan-kiem` hub |
| urlMap | `URL-MAP.md` · `InspectHubPage` · `GET /patrol/sessions` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T22:47:35.000Z` |
| thisAction | **Hub `/tuan-kiem` only** · hero + mở ca + assigned + work grid + active/ended · **cấm** typed CRUD · **cấm** gộp Activity cuc/hoat-dong |
| peerP1 | `tuan-duong` field hub · **cite only · cấm overwrite** |

**Cấm:** invent `api/v1/tuan-kiem` · ERP.* · mfeStdUrl · FilterBar/export Kind A–G · overwrite `tuan-duong` / `cuc-tuan-tuan-kiem*` · POST begin-shift trên hub (owner `tuan-kiem-mo-dot`).

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`tuan-kiem-bff-endpoints.md`](tuan-kiem-bff-endpoints.md) | 6 BFF · **không invent** |
| [`tuan-kiem-action-tree.md`](tuan-kiem-action-tree.md) | 7 tree + share |
| [`tuan-kiem-real-data.md`](tuan-kiem-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `InspectHubPage.tsx` · GROUPS · `groupTarget` · LOOKUP `PATROL_LOOKUP_STATIC` |
| Endpoint | `services/patrol/endpoint.ts` · sessions · start-options · `PATROL_TYPE_INSPECT` |
| Paths | `WebRmmsMobileA/paths.ts` · openInspect / inspectSession / inspectGroup / inspectBook / inspectPause |
| Entry | home / shell · `tuan-duong` menuMode → `/tuan-kiem` |
| URL-MAP | `/tuan-kiem` · slug `tuan-kiem` · kind **hub** |
| BY-URL | children mo-dot / detail / diem-tuan / ket-ca / nhom / viec / so / so-line |
| Peer | `tuan-duong` · Activity `cuc-tuan-tuan-kiem` · **không** gộp STATUS |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + InspectHubPage) | Surface |
|----|---------|--------------------------------|---------|
| GAP-MOB-TK-HUB-01 | peer `tuan-duong` / Activity list | Native route `/tuan-kiem` · same hub RO | screen |
| GAP-MOB-TK-HUB-02 | — | GET sessions active+ended + start-options · **cấm** invent hub ctrl · **cấm** POST trên hub | BFF |
| GAP-MOB-TK-HUB-03 | — | CTA / work tiles → BY-URL siblings · **không** gộp sheet | nav |
| GAP-MOB-TK-HUB-04 | — | **cấm** typed CRUD FilterBar/export trên hub | pack |
| GAP-MOB-TK-HUB-05 | live meta `checkInCount` | Dual: **không** KPI check-in (GAP-TK-CTX-05) · empty → `—` · live DTO only | bind |

**OUT:** invent hub API · ERP.* · mfeStdUrl · gộp `cuc-tuan-tuan-kiem` · overwrite `tuan-duong`.

## § Tab index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| — | (no in-page segment tuần đường/chấm công) | — | inspect hub standalone · **không** copy segment `tuan-duong` |

## UI control — `#sc-tuan-kiem` (native dual · web `TK-00`)

| Field / zone | VN | controlHint | Kit | Notes |
|--------------|----|-------------|-----|-------|
| pageTitle | Tuần kiểm | LargeTitle | `LinmLargeTitle` | LOOKUP `patrolType.inspect` |
| heroLoading | Đang tải… | Skeleton | hero | `inspect-hero` |
| heroIdle | Chưa mở ca | Empty | `LinmHeroCard` | no active |
| heroMulti | Ca đang kiểm | Text | hero | items.length>1 · chưa pick |
| heroLive | Ca đang kiểm | HeroCard | `LinmHeroCard` | tap → `tuan-kiem-detail` |
| hero.route | (route) | Text | hero title | raw · trống → `—` |
| hero.chainage | FromKm–ToKm / note | Text | hero meta | sessionFacts |
| hero.codePerson | code · person | Text | hero meta | |
| btnOpenInspect | Mở ca / Thêm ca | PrimaryButton | `LinmPrimaryButton` | → `tuan-kiem-mo-dot` · add khi đã có ca |
| assigned.* | Tuyến được giao / Ca tuần gần đây | ListRow | `LinmListRow` | start-options · state start |
| work.* | Việc tuần kiểm | QuickGrid × 6 | `LinmListRow` / tile | GROUPS |
| work.bao-ve | Bảo vệ kết cấu | Tile | | → `tuan-kiem-nhom` group=bao-ve |
| work.hu-hong | Hư hỏng | Tile | | → nhom=hu-hong |
| work.atgt | An toàn giao thông | Tile | | → nhom=atgt |
| work.nhat-ky | Nhật ký | Tile | | → `tuan-kiem-so` |
| work.tan-suat | Tần suất | Tile | | → `tan-suat` |
| work.tam-dung | Tạm dừng | Tile | | → `tuan-kiem-ket-ca?action=tam-dung` |
| active.* | Đợt đang kiểm | CardList | `LinmListRow` | pick + open detail |
| ended.* | Đã kết thúc hôm nay | ListRow + badge Xong | `LinmListRow` | audience staff\|self |
| emptyActive | Chưa có ca | Empty | | |
| emptyEnded | Chưa có ca kết thúc trong ngày. | Empty | | |
| bannerHint | needSession / pickSession | Banner | | toast warning |
| toast.* | load fail | Toast | `LinmToast` | **cấm** alert |

## Fields (dual VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Tuần kiểm | Text | * | LOOKUP | |
| hero.route | Tuyến | Text RO | * | session.route/routeCode | **cấm** sample QL.1 |
| hero.chainage | Lý trình | Text RO | | fromKm/toKm · note | |
| hero.person | Người kiểm | Text RO | | userDisplayName/userName | trống → `—` |
| hero.code | Mã ca | Text RO | * | session.code | |
| hero.status | Đang tuần | Badge | * | status active | |
| assigned.routeName | Tuyến | Text | * | start-options | |
| assigned.chainage | Lý trình | Text | | option | |
| active[].code | Mã ca | Text | * | GET sessions | |
| active[].route | Tuyến | Text | * | | |
| active[].checkInCount | (meta web) | Number | | | **native: ẩn KPI** GAP-TK-CTX-05 |
| ended[].code | Mã ca | Text | * | GET done today | |
| ended[].badge | Xong | Badge | * | LOOKUP | |
| offline | — | — | | | **không** badge offline P1 hub inspect |

## Không có trên slug `tuan-kiem` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| `/tuan-kiem/mo-dot` · `/:id` · `/:id/diem-tuan` · `/:id/ket-ca` · `/:id/nhom/:g` · `/:id/viec/:d` · `/:id/so*` | sibling BY-URL |
| `/tan-suat` | work tile |
| `/cuc/tuan/tuan-kiem*` · `/hoat-dong/tuan/tuan-kiem*` | Activity peers |
| peer hub `tuan-duong` | cite only |
| FilterBar / export / typed CRUD list | **GAP-MOB-ACT-07** hub |
| POST sessions / PUT ket-ca / findings write | siblings |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|-----|----------|
| Large title | title | `LinmLargeTitle` |
| Hero | hero | `LinmHeroCard` |
| Primary CTA | button | `LinmPrimaryButton` |
| Assigned / active / ended | list | `LinmListRow` |
| Work grid | tiles | `LinmListRow` / quick grid |
| Toast / banner | toast | `LinmToast` |

## Tech factors

| Factor | Hub `tuan-kiem` | Note |
|--------|-----------------|------|
| GPS | no on hub | diem-tuan sibling |
| camera | no | duty/group siblings |
| offline | hub mở | fail GET → toast · **cấm** demo bind |
| map | no | — |
| biometric | no | — |
| push | no | — |
| session mutate | **no** trên hub | POST = `tuan-kiem-mo-dot` |

## Hành vi

| Case | UI |
|------|-----|
| Appear | GET active self + ended today · start-options · **không** demo fallback |
| No active | hero idle + CTA Mở ca → mo-dot · work tiles warn needSession |
| 1 active | hero live · CTA Thêm ca · work dùng chosen |
| N active | hero multi · pick card · warn pickSession trước work |
| Assigned row | → mo-dot state `{ start }` |
| Active/ended row | → detail |
| Work nhat-ky / groups / pause | need chosen · else toast |
| Work tan-suat | `/tan-suat` (không cần session) |
| Load fail | toast + error block · hub vẫn mở |
| Staff | ended audience=staff |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T22:47:35.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
