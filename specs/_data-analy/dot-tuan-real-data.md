# Real-data bind — dot-tuan (mobile hub)

| | |
|---|---|
| feature | `dot-tuan` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Patrol proxy · same paths web |
| packKind | `hub` |
| taskId | `task_855c7752` |
| webPage | `WaveDHubPage.tsx` · zone `D-00` |
| peer | `tuan-duong` / `web-rmms-mobile-d` cite — **cấm** overwrite |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `dot-tuan-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · GET `patrol/sessions` (active self) | empty «Chưa có ca đang tuần» | error text / toast loadFail · **cấm** fake session |
| `session` | Bearer · roleCaps | redirect login / keep hub | Giữ hub |
| `derived` | pick first `patrolType=Tuần đường` · status chip from isPaused | empty | — |
| `local` | OS net (optional offline banner) | badge ẩn | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| loading | Đang tải… | Status | — | GET boot | — | yes | yes |
| error | (api message) | Banner | — | GET fail | — | yes | yes |
| empty.* | Chưa có ca… | Empty | — | GET empty / no road | — | yes | yes |
| card.code | Mã ca | Text RO | — | GET sessions | — | yes | yes |
| card.status | Trạng thái | Chip RO | — | GET sessions | — | yes | yes |
| card.route | Tuyến | Text RO | — | GET sessions | — | yes | yes |
| card.chainage | Lý trình | Text RO | — | derived note | — | yes | yes |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | — | — | opens `tuan-duong-ket-ca` | yes | yes |
| btnPetitions | Sổ kiến nghị | SecondaryButton | — | — | opens `kien-nghi` | yes | yes |
| btnInspect | Tuần kiểm… | SecondaryButton | — | — | opens `tuan-kiem` | yes | yes |

§B path **khớp** `dot-tuan-bff-endpoints.md`. **Không** write API trên hub.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | — | — | Invent dropdown / status enum ngoài DTO live |

## §D — Map / vẽ

`map: none` trên hub.

## §E — Progress / vòng đời

| State | UI | API |
|-------|----|-----|
| loading | Đang tải… | GET in-flight |
| no active road | empty + hint mở ca | GET list empty / no road match |
| Đang tuần | card + primary CTA | GET · pick road |
| Tạm dừng | chip Tạm dừng · CTA vẫn mở ket-ca | isPaused |
| load fail | error / toast | catch · session=null |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «hub = data thật sessions» · sibling AC riêng · **cấm** mock card |
| Design | zone `D-00` · `#sc-dot-tuan` · dual · reviewUrl next |
| SA | giữ Patrol proxy · **cấm** ERP.* · **cấm** invent DotTuanController · Step 4b N/A |
| Dev iOS + Android | cùng §B · prefix mobile-bff · **cấm** sample code/route |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `D-00` · `#sc-dot-tuan` |
| empty | Chưa có ca đang tuần · Mở ca tuần đường trước khi kết ca / bàn giao. |
| loadFail | Không tải ca / message API |
| dash | `—` |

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
| contentHash | sha256:c276ac0e5bf2fabb40d05c801e5507d17cfb96e258c05f933a507b6fce1c8966 |
| status | done |
