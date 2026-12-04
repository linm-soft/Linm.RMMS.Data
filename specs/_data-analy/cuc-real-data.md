# Real-data bind — cuc (mobile · Public hub Cục)

| | |
|---|---|
| feature | `cuc` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_45f9bd09` |
| at | `2026-11-18T14:49:42.000Z` |
| bffAlign | khớp `cuc-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + assets) | `PublicHomePage.tsx` · `SkyLayout.tsx` · `lookupStatic.ts` · URL-MAP api `—` · CTX `docs/context/features/cuc.md` | n/a — luôn có brand + 3 doors | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → login next vs sibling slug | — | login fail → màn `dang-nhap` |
| `api` (sibling only) | doors → `cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` | — | — |

**Cấm** invent home/summary API · in-app `demoItems` làm SSOT list.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| brandOrg | Cục Đường bộ Việt Nam | Text | LOOKUP `org` | **—** | — | yes | gap (native chưa ship) |
| brandOrgEn | Vietnam Road Administration | Text | LOOKUP `orgEn` | **—** | — | yes | gap |
| brandMark | AI-RMMS | Text | LOOKUP `mark` | **—** | — | yes | gap |
| logoRing | RMMS | Image | `—` | **—** asset logo | — | yes | gap |
| homeMap | (map stage) | Image | `—` | **—** asset `map-bg.svg` | — | yes | gap |
| doorInfo | Thông tin về hệ thống đường bộ | HubDoor | LOOKUP `info` | **—** (nav) | — | yes | gap |
| doorWork | Hoạt động quản lý, bảo trì đường bộ | HubDoor | LOOKUP `work` | **—** (nav) | — | yes | gap |
| doorWorkSub | Dành cho cán bộ được cấp quyền | Text | LOOKUP `workSub` | **—** | — | yes | gap |
| doorHot | Đường dây nóng | HubDoor | LOOKUP `hot` | **—** (nav) | — | yes | gap |

**Không** hàng list/count — packKind hub static · URL-MAP **api: —**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PUBLIC_LOOKUP_STATIC` (web-rmms-cuc-public) | **không** search API · `lookupStatic.ts` / OMS `useFormOptions('web-rmms-cuc-public')` | file cite trên | Dropdown cứng copy lệch web |

## §D — Map / vẽ

`map: none` — `homeMap` = decorative Image, **không** GIS engine / overlay.

## §E — Progress / vòng đời

`progress: none`

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = brand + 3 doors thật (nav)» · AC auth gate info/work |
| Design | control-map khớp §B · dual · reuse icons web |
| SA | **không** migration hub · giữ api none · sibling giữ path URL-MAP |
| Dev | **không** mock door list · bind LOOKUP + nav slug |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) |
| Chưa token + door info/work | navigate login với `next=` đúng path |
| Sibling chưa native | CTA vẫn route đúng slug · blocker theo feature đó |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/home` | api none · URL-MAP |
| In-app `demoItems` doors | 3 doors cố định từ web |
| Bind GET road-routes trên hub | sibling `cuc-mang-luoi` |
| Gộp InfoHub rows vào slug | owner `cuc-thong-tin` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:49:42.000Z |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
