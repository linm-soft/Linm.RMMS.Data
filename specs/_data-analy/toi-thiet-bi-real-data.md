# Real-data bind — toi-thiet-bi (list)

| | |
|---|---|
| feature | `toi-thiet-bi` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Auth sessions forward |
| packKind | `list` |
| taskId | `task_337b2388` |
| webPage | `MyDevicesPage.tsx` · zone `ME-DEVICES` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `toi-thiet-bi-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX · URL-MAP · GET `auth/sessions` · `AuthSessionsController` | Empty copy · **không** mock | Error meta / toast · giữ back |
| `api` write | POST `auth/sessions/{deviceId}/revoke` | — | Error «Không đăng xuất được…» |
| `session` | Bearer · `X-Device-Id` native | — | 401 → reuse login |
| `derived` | `isCurrent` → after revoke clear local | — | reuse `login-logout` clear |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| deviceId | (key) | Hidden | — | GET `auth/sessions` | path `{deviceId}` | yes | yes |
| label | Tên thiết bị | Text | — | GET `auth/sessions` | — | yes | yes |
| isCurrent | Thiết bị này | Badge | — | GET | — | yes | yes |
| signedInAt | Đăng nhập | Text datetime | — | GET | — | yes | yes |
| lastSeenAt | Dùng gần nhất | Text datetime | — | GET | — | yes | yes |
| deviceLogout | Đăng xuất thiết bị | Button+Confirm | — | POST `auth/sessions/{deviceId}/revoke` | path only · body `{}` | yes | yes |
| ipAddress | — | **OUT** | — | GET (ignore UI) | — | yes (DTO) | **no UI** |
| revokeAll | — | **OUT** | — | — | — | no | **no UI** |

§B path **khớp** BFF table — list + revoke only.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | — | — | Dropdown invent · filter invent |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

| State | Trigger | UI |
|-------|---------|-----|
| loading | mount GET | «Đang tải…» |
| ready | GET 200 | cards |
| empty | GET [] | empty copy |
| error | GET fail | error copy |
| confirming | tap revoke | kit confirm |
| revoking | POST in-flight | busy disable |
| revoked-other | POST OK · !current | toast · refresh GET |
| revoked-current | POST OK · current | toast · clear tokens · nav home |

`progress: session lifecycle` — **không** business workflow CRUD.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở list = GET sessions thật» · revoke confirm · current → logout local |
| Design | zone `ME-DEVICES` · dual · copy thiết bị (không browser) · confirm kit |
| SA | giữ Auth forward · **cấm** ERP.* / invent devices domain |
| Dev iOS + Android | cùng §B · `X-Device-Id` · **cấm** mock SSOT |

## Demo / web rows (tham chiếu UI — **không** fake GET 200)

| Field | Value |
|-------|-------|
| Zone | `ME-DEVICES` · `data-phone-frame=430` |
| Hint (native) | Mỗi thiết bị / cài đặt là một phiên… |
| Loading | Đang tải… |
| Empty | Chưa có thiết bị. Đăng nhập lại để phiên hiện tại được ghi nhận. |
| Fail load | Không tải được danh sách thiết bị. |
| Fail revoke | Không đăng xuất được thiết bị. |
| Toast OK | Đã đăng xuất thiết bị |
| Confirm | Đăng xuất thiết bị này? + label |
| Current badge | Thiết bị này |
| Datetime | `dd/MM/yyyy HH:mm` · invalid → `—` |

## § Cấm

- In-app mock sessions làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only devices path  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Wire revoke-all / ipAddress UI  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:13:35.000Z |
| versionGate | ok |
| contentHash | sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
