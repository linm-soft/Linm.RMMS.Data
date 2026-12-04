# Control hint — nhat-ky (mobile hub · `/nhat-ky`)

| | |
|---|---|
| feature | `nhat-ky` |
| title | Sổ nhật ký |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native greenfield · web `JournalEntryPage` SSOT · **cấm** typed CRUD Kind A–G) |
| status | **done** |
| taskId | `task_d811ff86` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web zone `data-des-id=TD-04` |
| ctx | `docs/context/features/nhat-ky.md` · peer cite `web-rmms-cam-journal.md` · parent `tuan-duong.md` · PLAN-3-VAI |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileB/JournalEntryPage.tsx` |
| webRoute | `/nhat-ky` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `nhat-ky` hub |
| urlMap | `URL-MAP.md` · `JournalEntryPage` · `GET /patrol/sessions` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T00:53:16.000Z` |
| thisAction | **Hub `/nhat-ky` only** · resolve active road session → redirect list · empty/error · **cấm** list/form/POST journal trên hub |
| peerP1 | `web-rmms-cam-journal` (list/form) · **cite only · cấm overwrite** |

**Cấm:** invent `api/v1/nhat-ky` · ERP.* · mfeStdUrl · FilterBar/export/typed CRUD · gộp `nhat-ky-session`/`moi`/`line` vào hub · fake session · gộp `cong-viec-nhat-ky`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`nhat-ky-bff-endpoints.md`](nhat-ky-bff-endpoints.md) | 6 BFF · **không invent** |
| [`nhat-ky-action-tree.md`](nhat-ky-action-tree.md) | 7 tree + share |
| [`nhat-ky-real-data.md`](nhat-ky-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `JournalEntryPage.tsx` · `data-des-id=TD-04` · title «Sổ nhật ký» |
| Endpoint | `patrolSessionsEndpoint.getList` · status=`Đang tuần` · audience=`self` · pageSize=50 |
| Pick | first item `patrolType === PATROL_TYPE_ROAD` (`Tuần đường`) |
| Paths | `WebRmmsMobileB/paths.ts` · `journal(sessionId)` · empty CTA `/tuan-duong` |
| Entry | shell field · tuan-duong / home deep-link `/nhat-ky` |
| URL-MAP | `/nhat-ky` · slug `nhat-ky` · kind **hub** |
| BY-URL | children `nhat-ky-session` · `nhat-ky-moi` · `nhat-ky-line` |
| Peer | `web-rmms-cam-journal` · parent `tuan-duong` · **≠** `cong-viec-nhat-ky` |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + JournalEntryPage) | Surface |
|----|---------|----------------------------------|---------|
| GAP-MOB-NK-HUB-01 | web resolve only | Native route `/nhat-ky` · same resolve RO | screen |
| GAP-MOB-NK-HUB-02 | — | GET `patrol/sessions` active self · pick road · **cấm** invent hub ctrl | BFF |
| GAP-MOB-NK-HUB-03 | — | hit → replace `nhat-ky-session` · miss → empty + `/tuan-duong` | nav |
| GAP-MOB-NK-HUB-04 | — | **cấm** typed CRUD FilterBar/export trên hub | pack |
| GAP-MOB-NK-HUB-05 | CTX missing → created | live DTO only · **cấm** demo session | bind |
| GAP-MOB-NK-HUB-06 | peer cam-journal list/form | **không** gộp · enqueue siblings only | pack |

**OUT:** invent hub API · ERP.* · mfeStdUrl · POST/PUT journal-lines trên hub · overwrite peer.

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| — | In-page tabs | `tabs: none` | resolver hub · **không** segment |
| — | Filter bar | `filter: none` | **cấm invent** |
| — | Toolbar | `toolbar: none` | shell title + system back · **không** reload/export invent |
| — | Toolbar export | `export: none` | web **không** · **cấm invent** |

## UI control — `#sc-nhat-ky` (native dual · web `TD-04`)

| Field / zone | VN | controlHint | Kit | Notes |
|--------------|----|-------------|-----|-------|
| pageTitle | Sổ nhật ký | LargeTitle / TopBar | `LinmLargeTitle` / `LinmTopBar` | shell title |
| back | (system) | Nav back | system | leave hub |
| loading | Đang tải… | Loading | indicator | boot GET |
| emptyTitle | Chưa có ca | Empty strong | `LinmEmpty` | no road active |
| emptyBody | Mở ca tuần đường trước khi ghi nhật ký. | Caption | empty | |
| btnBackPatrol | Về tuần đường | PrimaryButton block | `LinmPrimaryButton` | → `tuan-duong` |
| loadError | (message) | Error banner | toast/banner | catch · **cấm** fake redirect |
| redirectHit | — | Nav replace | — | → `nhat-ky-session` khi có ca |
| journal list / form / export / typed CRUD | — | **OUT** | — | siblings |

## Fields (dual VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | * | LOOKUP / shell | |
| loading | Đang tải… | Loading | | local | |
| emptyTitle | Chưa có ca | Empty | | local | no road |
| emptyBody | Mở ca tuần đường… | Caption | | local | |
| btnBackPatrol | Về tuần đường | PrimaryButton | * | nav | `/tuan-duong` |
| sessionId | (hidden) | — | when hit | GET pick | handoff sibling |
| loadError | Không tải được ca | Error | | catch | |
| export / FilterBar / POST journal | — | **OUT** | | — | **cấm invent** |

## Tech factors

| Factor | Value |
|--------|-------|
| Native | SwiftUI + Compose · same BFF |
| Prefix | `mobile-bff/api/v1` |
| Domain | Patrol · proxy |
| Auth | Bearer JWT |
| Offline | empty/error · **không** fake active session |
| Step 4b | **N/A** — reuse Signed GET sessions |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:53:16.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-control-hint-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
