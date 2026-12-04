# Real-data bind — tai-san (mobile · Hub Tài sản `/tai-san`)

| | |
|---|---|
| feature | `tai-san` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_75549978` |
| at | `2026-11-19T13:03:13.000Z` |
| bffAlign | khớp `tai-san-bff-endpoints.md` · 3 GET hub |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` (wallet title) | GET `integration/road-routes/search?page=1&pageSize=1` · `endpoint.ts` | `—` LOOKUP placeholder | toast loadError · sub loadError |
| `api` (wallet count) | GET `integration/asset-types?page=1&pageSize=1` · `totalCount` | fmt `0 loại…` | cùng wallet fail path |
| `api` (AI pending) | GET `ai-vision/asset-candidates?status=Draft…` | ẩn AH-07 | toast candidatesError (nếu wallet OK) · list [] |
| `static` (LOOKUP + tiles) | `lookupStatic.ts` · `paths.ts` · AssetHubPage | tiles luôn khi auth | n/a |
| `derived` (auth) | `hasAccessToken` | guestGate | CTA `/trang-chu` |

**Cấm** invent hub/summary/org API · in-app `demoItems` làm SSOT list · bind CRUD road-assets trên hub.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitle | Tài sản | Text | LOOKUP `title` | **—** | — | yes | gap (native) |
| walletEyebrow | Hồ sơ tài sản | Text | LOOKUP | **—** | — | yes | gap |
| walletTitle | (route) | Text | road-route row | `integration/road-routes/search` | — | yes | gap |
| walletSub | {count} loại… | Text | asset-types `totalCount` | `integration/asset-types` | — | yes | gap |
| tileKcht | Kết cấu hạ tầng | HubTile | LOOKUP + path | **—** (nav) | — | yes | gap |
| tileList | Danh sách | HubTile | LOOKUP + path | **—** (nav) | — | yes | gap |
| tileCollect | Thêm thủ công | HubTile | LOOKUP + path | **—** (nav) | — | yes | gap |
| tileAi | Nhận diện ảnh | HubTile | LOOKUP + path | **—** (nav) | — | yes | gap |
| tileAdjust | Cập nhật / bớt | HubTile | LOOKUP + path | **—** (nav) | — | yes | gap |
| rowGis | Xem bản đồ | ListRow | path `/ban-do` | **—** (nav) | — | yes | gap |
| pendingItem | class — Bản nháp | ListRow | candidate DTO | `ai-vision/asset-candidates` | — | yes | gap |
| pendingCta | Xem danh sách chờ | PrimaryButton | LOOKUP | **—** (nav ai) | — | yes | gap |
| btnReload | Làm mới | IconButton | chrome | re-GET 3 | — | yes | gap |

**Không** hàng CRUD list trên hub — packKind hub · URL-MAP 3 GET only.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ASSET_HUB_LOOKUP_STATIC` (`web-rmms-asset-hub`) | **không** search cho copy UI | `lookupStatic.ts` / `useFormOptions` | Dropdown cứng lệch web |
| asset-types (count only) | GET asset-types pageSize=1 | URL-MAP | ship full catalog list trên hub |
| road-routes (title only) | GET search pageSize=1 | endpoint | invent org wallet API |
| asset-candidates Draft | GET status=Draft | endpoint | invent nearby bắt buộc |

## §D — Map / vẽ

`map: none` trên slug hub — GIS = sibling `ban-do` (done).

## §E — Progress / vòng đời

`progress: none` trên hub · Draft candidate lifecycle = sibling HITL.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «auth + wallet Live + 5 tiles + rowGis + optional AH-07 + reload · không CRUD» |
| Design | control-map §B · dual · zones AH-* · kit wallet/tile/row |
| SA | **không** migration hub · giữ 3 GET proxy · siblings giữ URL-MAP |
| Dev | bind endpoint parity web · toast **không** alert · nav stub sibling |

## § Empty / fail

| Case | UI |
|------|-----|
| Guest | gate + CTA trang-chu · không GET |
| Wallet fail | placeholder + toast · tiles vẫn mở |
| Candidates empty | ẩn AH-07 |
| Candidates fail | [] + toast · hub vẫn mở |
| Sibling draft | tile vẫn route đúng slug · blocker theo feature đó |
| Offline | hub mở · fail path toast · **cấm** block nav |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/asset-hub` | 3 GET URL-MAP |
| Bind GET road-assets trên hub | sibling `tai-san-danh-sach` |
| Gộp Activity `/cuc/tai-san` | 1 action = 1 feature |
| Overwrite `asset-hub` analy | cite peer only |
| ERP.* · mfeStdUrl | DOMAIN-MAP RMMS only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T13:03:13.000Z |
| versionGate | ok |
| taskId | `task_75549978` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
