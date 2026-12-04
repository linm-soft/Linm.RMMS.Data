# Real-data bind — cuc-duong-day-nong (mobile)

| | |
|---|---|
| feature | `cuc-duong-day-nong` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| taskId | `task_e3f8a3d9` |
| at | `2026-11-18T14:20:19.000Z` |
| bffAlign | khớp `cuc-duong-day-nong-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + page const) | `HotlinePage.tsx` · `lookupStatic.ts` `PUBLIC_LOOKUP_STATIC` · URL-MAP api `—` | n/a — luôn có copy static | n/a — không GET |
| `derived` (OS tel) | `href=tel:1900545570` trên page | — | dialer OS fail → OS UI |
| `api` (sibling only) | CTA → `phan-anh` · URL-MAP `POST /incident/incidents` **không** bind trên slug này | — | — |

**CTX:** `docs/context/features/cuc-duong-day-nong.md` **MISSING** — bind từ web page (GAP-DA-REAL cite path file có trong repo). **Cấm** invent hotline API.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| orgTitle | Cục Đường bộ Việt Nam | Text | `—` (LOOKUP_STATIC `org`) | **—** | — | yes | gap (native chưa ship) |
| hotlineLabel | Hotline: | Text | LOOKUP `hotline` | **—** | — | yes | gap |
| hotlineNumber | 1900 545 570 | PhoneLink | `—` | **—** | — | yes | gap |
| addressLabel | Địa chỉ: | Text | LOOKUP `address` | **—** | — | yes | gap |
| addressValue | Ô D20 KĐT mới Cầu Giấy, Phường Cầu Giấy, TP. Hà Nội | Text | LOOKUP `addressValue` | **—** | — | yes | gap |
| bandHot | (ảnh hero) | Image | `—` | **—** asset `bg-hotline.jpg` | — | yes | gap |
| btnMail | Gửi phản ánh, kiến nghị | NavLink | LOOKUP `mail` | **—** (nav `phan-anh`) | — | yes | gap |

**Không** hàng list/count — packKind sheet static · URL-MAP **api: —**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PUBLIC_LOOKUP_STATIC` (web-rmms-cuc-public) | **không** search API · options in `lookupStatic.ts` / OMS `useFormOptions('web-rmms-cuc-public')` khi có | file cite trên | Dropdown cứng số hotline khác page · invent endpoint lookup |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

`progress: none` — không status / % trên sheet hotline.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = copy static + tel hoạt động» · CTX file mới · AC CTA → `phan-anh` |
| Design | control-map khớp §B · dual iOS/Android · reuse Phone/Pin/Pen |
| SA | **không** migration hotline · giữ api none · sibling `phan-anh` giữ path incident |
| Dev | **không** mock list · bind static copy SSOT · `tel:` + nav `phan-anh` |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | sheet vẫn mở (static) |
| Dialer không hỗ trợ | OS handle · **cấm** fake toast success |
| `phan-anh` chưa native | CTA vẫn route đúng slug · toast/blocker theo feature đó |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET/POST …/hotline` | api none · URL-MAP |
| In-app `demoItems` làm SSOT | LOOKUP_STATIC + page const |
| Gộp POST incident vào slug này | sibling `phan-anh` |
| Mock số khác `1900 545 570` | đúng web |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:20:19.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
