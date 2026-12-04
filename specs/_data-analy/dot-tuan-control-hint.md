# Control hint — dot-tuan (mobile hub · `/dot-tuan`)

| | |
|---|---|
| feature | `dot-tuan` |
| title | Kết ca (đợt D hub) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native greenfield · web `WaveDHubPage` SSOT) |
| status | **done** |
| taskId | `task_855c7752` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web zone `D-00` |
| ctx | `docs/context/features/dot-tuan.md` · peer `web-rmms-mobile-d.md` · `tuan-duong.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileD/WaveDHubPage.tsx` |
| webRoute | `/dot-tuan` · paths `BASE` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `dot-tuan` hub |
| urlMap | `URL-MAP.md` · `WaveDHubPage` · `GET /patrol/sessions` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T03:00:00.000Z` |
| thisAction | **Hub `/dot-tuan` only** · resolve active road session · CTA ket-ca · nav sổ KN · nav tuần kiểm · **cấm** typed CRUD · **cấm** PUT/POST trên hub |
| peerP1 | `tuan-duong` Field hub · **cite only · cấm overwrite** |

**Cấm:** invent `api/v1/dot-tuan` · ERP.* · mfeStdUrl · FilterBar/export Kind A–G · overwrite `tuan-duong-ket-ca` / `kien-nghi*` · gộp Activity cuc/hoat-dong · mock session.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`dot-tuan-bff-endpoints.md`](dot-tuan-bff-endpoints.md) | 6 BFF · **không invent** |
| [`dot-tuan-action-tree.md`](dot-tuan-action-tree.md) | 7 tree + share |
| [`dot-tuan-real-data.md`](dot-tuan-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `WaveDHubPage.tsx` · `data-des-id=D-00` · shell title Kết ca |
| Endpoint | `services/patrol/endpoint.ts` · `getList` · `PATROL_STATUS_ACTIVE` · filter `PATROL_TYPE_ROAD` |
| Paths | `WebRmmsMobileD/paths.ts` · close → `/tuan-duong/:id/ket-ca` · petitions · PEER_A_INSPECT |
| Entry | Field / shell · back `PEER_A_HUB`=`/tuan-duong` |
| URL-MAP | `/dot-tuan` · slug `dot-tuan` · kind **hub** |
| BY-URL | children ket-ca / kien-nghi* · peer tuan-kiem |
| Peer | `tuan-duong` · wave D sheets · **không** gộp STATUS |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Hub | `D-00` · `#sc-dot-tuan` | resolve session · card · CTAs |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | hub · **cấm invent** |
| — | Toolbar | `toolbar: none` | shell title **Kết ca** · Back → tuan-duong |
| — | Toolbar export | `export: none` | pack hub · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + WaveDHubPage) | Surface |
|----|---------|------------------------------|---------|
| GAP-MOB-DT-HUB-01 | native stub / wave D web only | Native route `/dot-tuan` · same hub RO | screen |
| GAP-MOB-DT-HUB-02 | — | GET sessions active self · client filter Tuần đường · **cấm** invent hub ctrl · **cấm** PUT/POST trên hub | BFF |
| GAP-MOB-DT-HUB-03 | — | CTA → `tuan-duong-ket-ca` · ghost → `kien-nghi` / `tuan-kiem` · **không** gộp sheet | nav |
| GAP-MOB-DT-HUB-04 | — | **cấm** typed CRUD FilterBar/export trên hub | pack |
| GAP-MOB-DT-HUB-05 | CTX missing | CTX `dot-tuan.md` từ WaveDHub + URL-MAP | ctx |
| GAP-MOB-DT-PEER-01 | peer `tuan-duong` / ket-ca / kien-nghi | **reuse** Patrol API · **không** fork DTO / overwrite siblings | share |

**OUT:** invent DotTuanController · ERP.* · mfeStdUrl · gộp ket-ca form · invent petitions trên hub.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Camera | n/a | |
| GPS | n/a | hub RO · ket-ca sibling owns pause/handover |
| Offline | yes | banner + queue · **cấm** fake 200 session |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| On-device AI | n/a | |
| token | Keychain / Encrypted | Bearer |

## § Demo dual

demo **N/A**. Dual chrome theo WaveDHubPage:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | Quay lại → tuan-duong | icon back | `PEER_A_HUB` |
| Title | Kết ca | **same** | shell |
| Loading | Đang tải… | **same** | |
| Empty | Chưa có ca đang tuần · Mở ca… | **same** | |
| Card | code · status/paused chip · route · chainage | **same** | live DTO |
| Primary | Kết ca / bàn giao / tạm dừng | **same** | → ket-ca |
| Ghost1 | Sổ kiến nghị | **same** | → kien-nghi |
| Ghost2 | Tuần kiểm (phiếu / giao BDTX) | **same** | → tuan-kiem |

## UI control — `#sc-dot-tuan` (native dual · web `D-00`)

| Field / zone | VN | controlHint | Kit | Notes |
|--------------|----|-------------|-----|-------|
| pageTitle | Kết ca | NavTitle | shell | useShellPageTitle |
| loading | Đang tải… | Status | Text | boot GET |
| error | (message) | Banner | Banner danger | toast/banner · **cấm** alert |
| emptyTitle | Chưa có ca đang tuần | Empty | EmptyState | !session |
| emptyHint | Mở ca tuần đường trước khi kết ca / bàn giao. | Text | Empty | |
| card.code | (code) | Text | card title | session.code |
| card.status | Đang tuần / Tạm dừng / … | Chip | Chip | isPaused → Tạm dừng |
| card.route | (route) | Text RO | meta | trống → `—` |
| card.chainage | (chainage) | Text RO | meta | `sessionChainageText(note)` · ẩn nếu trống |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | Primary block | → `tuan-duong-ket-ca` |
| btnPetitions | Sổ kiến nghị | SecondaryButton | Ghost block | → `kien-nghi` |
| btnInspect | Tuần kiểm (phiếu / giao BDTX) | SecondaryButton | Ghost block | → `tuan-kiem` |
| toast.loadFail | Không tải ca | Toast | Toast | |

## Fields (dual VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Kết ca | Text | * | shell | |
| session.code | Mã ca | Text RO | * | session.code | **cấm** sample |
| session.status | Trạng thái | Chip RO | * | status / isPaused | |
| session.route | Tuyến | Text RO | * | session.route | trống → `—` |
| session.chainage | Lý trình | Text RO | | note chainage | optional |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | * | nav | sibling owns PUT |
| btnPetitions | Sổ kiến nghị | SecondaryButton | | nav | |
| btnInspect | Tuần kiểm… | SecondaryButton | | nav | peer |

## Cấm (hub)

- FilterBar · export · typed Kind A–G  
- PUT `patrol/sessions/{id}` · POST petitions trên slug  
- Invent DotTuan* API · ERP.* · mfeStdUrl  
- Mock / sample session khi empty  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:00:00.000Z |
| versionGate | ok |
| contentHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| status | done |
