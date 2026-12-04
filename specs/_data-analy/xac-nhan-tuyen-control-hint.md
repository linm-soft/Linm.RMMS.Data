# Control hint — xac-nhan-tuyen (sheet · `/xac-nhan-tuyen`)

| | |
|---|---|
| feature | `xac-nhan-tuyen` |
| title | Xác nhận tuyến |
| kind | `sheet` |
| packKind đề xuất | `sheet` (form confirm route · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `RouteConfirmPage` SSOT) |
| status | **done** |
| taskId | `task_2831f496` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `ROUTE-CONFIRM` |
| ctx | `docs/context/features/xac-nhan-tuyen.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsRouteConfirm/RouteConfirmPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/xac-nhan-tuyen` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `RouteConfirmPage` · `POST /integration/users/me/route-confirm` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T16:16:52.000Z` |
| thisAction | **Sheet xác nhận tuyến** only · hydrate GET profile · POST route-confirm · **không** gộp `toi-ly-trinh` |
| parent | shell gate `needsRouteConfirm` · sibling entry `toi-ly-trinh?cap-nhat=1` |
| peer | `toi-ly-trinh` RO · **không** overwrite sibling artifacts |

**Cấm:** invent `api/v1/xac-nhan-tuyen` · ERP.* · mfeStdUrl · typed CRUD · filter/export toolbar · gộp shell / ly-trinh · raw alert · fake success toast khi POST fail.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`xac-nhan-tuyen-bff-endpoints.md`](xac-nhan-tuyen-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`xac-nhan-tuyen-real-data.md`](xac-nhan-tuyen-real-data.md) | 6b bind §A–§F |
| [`xac-nhan-tuyen-action-tree.md`](xac-nhan-tuyen-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|----|------|
| 1 | Sheet page | `ROUTE-CONFIRM` · `data-feature=web-rmms-route-confirm` | 1 surface scroll form |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter |
| — | Toolbar export | `export: none` | pack sheet · toolbar theo web = none |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX + live API) | Surface |
|----|------------------------|----------------------|---------|
| GAP-MOB-XNT-NAV-01 | Shell → `/xac-nhan-tuyen` khi `needsRouteConfirm` · CTA từ `toi-ly-trinh` toast-only (DEP-XNT) | Dual sheet · hide tab bar · back/success theo mode | shell · sheet |
| GAP-MOB-XNT-SCR-01 | Web `ROUTE-CONFIRM` | Dual Design pack + reviewUrl | screen |
| GAP-MOB-XNT-API-01 | Web POST route-confirm + GET profile hydrate | Native cùng BFF paths | data |
| GAP-MOB-XNT-KIT-01 | Shared `RouteChainageField` | Native reuse chainage kit · search road-routes | form rows |

## UI control — như thế nào

Màn `ROUTE-CONFIRM` = lead + checkbox quản lý + N hàng tuyến (search + từ/đến km + locate) + Thêm tuyến + Xác nhận. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Xác nhận» / «Cập nhật» |
| lead | Text caption | secondary | lookup lead |
| isManager | Checkbox | `LinmCheckbox` / Toggle row | «Tôi là quản lý» |
| routeHint | Text hint | caption | needOne **hoặc** managerHint |
| routeRow.title | Section / row title | section | «Tuyến {n}» |
| routeRow.remove | Button secondary | text button | «Xóa tuyến» |
| route.routeCode | Search / picker | shared chainage route search | «Tuyến đường» · `road-routes/search` |
| route.kmFrom | Number / chainage | shared from km | «Từ km» |
| route.kmTo | Number / chainage | shared to km | «Đến km» |
| route.locate | Button secondary | shared locate | «Lấy vị trí» · GPS optional |
| addRoute | Button secondary | text / outline | «Thêm tuyến» |
| formError | Text error | inline / toast | validation / API message |
| save | Button primary | `LinmPrimaryButton` | «Xác nhận» · disabled khi saving |
| back | Nav back | system | update→`toi-ly-trinh` · else→`trang-chu` |

## Fields (`ROUTE-CONFIRM` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | * | query `cap-nhat` | shell title |
| lead | Xác nhận tuyến và lý trình trước khi vào màn hình. | Text | * | static | — |
| isManager | Tôi là quản lý | Checkbox | | local + hydrate `isDeclaredManager` | POST body |
| routeHint.needOne | Phải có ít nhất 1 tuyến và lý trình. | Text hint | * when `routeRequired` | `profile.routeRequired` | GAP-F-XNT-01 |
| routeHint.manager | Tuyến và lý trình không bắt buộc. | Text hint | * when !routeRequired | derived | — |
| route.routeCode | Tuyến đường | Search | * if !manager filled | GET search | — |
| route.kmFrom | Từ km | Number | * if started | local | — |
| route.kmTo | Đến km | Number | * if started | local | to ≥ from |
| route.locate | Lấy vị trí | Button | | device GPS | shared field |
| addRoute | Thêm tuyến | Button secondary | | local | append empty row |
| removeRoute | Xóa tuyến | Button secondary | | local | manager → 0 rows OK |
| save | Xác nhận | Button primary | * | POST | saving «Đang lưu…» |
| err.needOne | Phải có ít nhất 1 tuyến và lý trình. | Text error | | validation | `routeRequired` + empty |
| err.needRoute | Chọn tuyến và nhập lý trình từ km, đến km. | Text error | | validation | partial row |
| err.kmOrder | Km đến phải lớn hơn hoặc bằng km từ. | Text error | | validation | — |
| err.save | Không lưu được xác nhận | Text error | | API | message từ BE nếu có |

## Không có trên slug `xac-nhan-tuyen` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Shell tabs / trang-chu hub | parent shell · post-nav only |
| `/toi/ly-trinh` RO sheet | sibling · enqueue riêng |
| `/cau-hinh-chuc-vu` | sibling |
| Filter / export / typed CRUD | web **không** |
| Invent xac-nhan-tuyen controller | **cấm** — dùng Integration users |

## Kit map (Design → Dev)

Nguồn `docs/html-to-native-map.md`.

| Web chrome | Map | Kit dual |
|------------|-----|----------|
| `.root` + `.content` | sheet page | LargeTitle + scroll · **hide tab bar** |
| `.lead` / `.hint` | caption | secondary text |
| `.check` | checkbox | Checkbox / Toggle |
| `.rowHead` + `RouteChainageField` | form group | shared chainage row |
| `.add` | secondary CTA | text button |
| `.error` | inline error | error text / toast |
| `.save` | primary CTA | `LinmPrimaryButton` |

## Tech factors

| Factor | Sheet `xac-nhan-tuyen` | Note |
|--------|------------------------|------|
| GPS | optional | shared locate trên chainage row · **không** map screen |
| camera | no | — |
| offline | fail → inline/toast · **không** fake 200 | — |
| map | no full map | locate may use geo + km pick shared |
| biometric | no | — |
| push | no | — |
| token | Keychain / Encrypted | Bearer POST + GET |
| tabBar | **hidden** | mirror shell on this route |

## Hành vi (không `alert`)

| Case | UI |
|------|----|
| Appear | GET profile hydrate segments / manager |
| `routeRequired` + empty submit | err.needOne |
| Partial row | err.needRoute |
| to < from | err.kmOrder |
| Manager + empty segments | POST OK (BE allow) |
| POST OK · !updating | replace → `/trang-chu` · publish profile |
| POST OK · updating | replace → `/toi/ly-trinh` |
| POST fail | formError message |
| Thêm / Xóa tuyến | mutate rows · clear error |
| Back | updating→ly-trinh · else→trang-chu (mimic leave nếu có) |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:16:52.000Z |
| versionGate | ok |
| contentHash | sha256:xnt-hint-20261119a |
| status | done |
| taskId | task_2831f496 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
