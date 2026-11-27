# PO — requirement — web-rmms-ph-plan-z4-periodic

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z4-periodic` |
| title | Khu Quản lý đường bộ 4 — Sửa chữa định kỳ |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676` |
| writtenAt | `2026-11-14T04:25:00.000Z` |
| demo | **N/A** |
| sourceFormReady | `no` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*`) |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-plan-z4-periodic` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-periodic` |
| productHub | `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` |
| productList | `/cuc/ke-hoach/khu-4/dinh-ky` · twin list — **deferred P1** |

> PO chốt DoD từ analy (hash skip · không re-scan demo). Design chốt control-map + reviewUrl. SA chốt DOMAIN-MAP khi có Live API.

## 1. Goal / In scope

| # | Requirement |
|---|-------------|
| G1 | **Một nút** trên hub: `planZone4` × `planPeriodic` («Sửa chữa định kỳ») — **giữ** nhãn LOOKUP `web-rmms-activity`. |
| G2 | Nguồn chưa đủ (`sourceFormReady=no`) → **giữ** `data-placeholder="1"` + dòng phụ LOOKUP `placeholder` («Chưa có màn hình.»). |
| G3 | **Không** Nav / InAppLink tới list P1 · **không** mount `/khu-4/dinh-ky`. |
| G4 | Twin hub `/hoat-dong/ke-hoach` cùng 1 nút nếu hàng có — cùng rule placeholder. |
| G5 | Alias review `/web-rmms-ph-plan-z4-periodic` = hub-focus / Design review · **không** Live list. |
| G6 | Auth: surface cần token → `/dang-nhap?next=` · **giữ mở** `/cuc` · `/cuc/duong-day-nong`. |
| G7 | Phone frame ≤430px · **cấm** native iOS/Android · **cấm** nhét phone vào MFE desktop. |

## 2. Out of scope (Leave)

| id | Leave |
|----|-------|
| L-SIB | zone1/2/3 × routine/periodic/emergency · zone4 routine/sudden · planInfo |
| L-LIST | PH-LIST / PH-LIST-TWIN mount · mock list · fake rows |
| L-API | invent `PlanZ4Periodic*` · bind `workType=repair\|inspect\|emergency` · Web BFF · ERP.* |
| L-WRITE | POST/PUT/DELETE trên slug |
| L-OLD | route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` |
| L-FILTER | LinErpListFilterBar / DES-GRID Kind B trên hub (**N/A** phone) |
| L-GPS | bắt GPS / map surface trên slug |
| L-DEMO | demo HTML / mock SSOT / JPEG tờ làm nền in-app |

## 3. Screens / zones

| id | route | DoD surface |
|----|-------|-------------|
| PH-00 | phone | frame `max-width: 430px` |
| PH-HUB | `/cuc/ke-hoach` | `PlanHubPage` · zone `planZone4` · kid `planPeriodic` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng `PlanHubPage` · cùng 1 nút |
| PH-LIST | `/cuc/ke-hoach/khu-4/dinh-ky` | **deferred** · không mount P1 |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-4/dinh-ky` | **deferred** |
| PH-STD | `/web-rmms-ph-plan-z4-periodic` | alias review · hub-focus |
| PH-AUTH | `/dang-nhap?next=` | khi surface cần auth |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

## 4. Inventory → AC (controlHint reuse)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.planZone4 | Accordion | LOOKUP `planZone4` · expand only · không đổi scope task |
| hub.planPeriodic | Placeholder | LOOKUP `planPeriodic` · **giữ** `data-placeholder="1"` · **cấm** Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` · **giữ** dòng phụ trên đúng nút |
| list.* | — | **N/A P1** — không Grid AC Live |
| auth.gate | Navigate | `next=` khi cần token |
| public.keep | — | không đổi gate public |

**Labels:** `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.

## 5. Grid AC / Report AC / Filter bar

| Rule | Verdict |
|------|---------|
| packKind | `list` **confirm** |
| Grid AC (Live list) | **N/A P1** — list deferred · `sourceFormReady=no` |
| Report AC | **N/A** — không report pack |
| filterBar Kind B / DES-GRID-* | **N/A** — phone hub |
| `{feature}-filter-bar.md` | **skip** |

## 6. FormMode → API

| Mode | API | Note |
|------|-----|------|
| Placeholder hub | **no** Live GET bind | DoD = giữ placeholder |
| List (future) | TBD SA/BE | GAP workType / zone code / list API |
| Write | **Out** | cấm POST/PUT/DELETE P1 |

**Nearest cite only (không bind):**  
`GET mobile-bff/api/v1/maintenance/work-orders` · `GET …/integration/departments` · `…/org-units`.

## 7. Acceptance criteria (DoD)

| # | AC | Pass when |
|---|----|-----------|
| AC1 | 1 nút đúng zone×kid | `planZone4` × `planPeriodic` trên PH-HUB (+ twin nếu có) |
| AC2 | Nhãn tờ | LOOKUP keys — không hardcode VN mới |
| AC3 | Placeholder giữ | `data-placeholder="1"` + dòng `placeholder` vẫn hiện |
| AC4 | Không Nav list | không InAppLink / route tới `/khu-4/dinh-ky` P1 |
| AC5 | Không Live bind | không GET work-orders / invent controller trên slug |
| AC6 | Không sibling | không sửa nút placeholder khác / planInfo |
| AC7 | Auth + public | gate `next=` · `/cuc`+hotline mở |
| AC8 | Phone 430 | frame ≤430 · không native |
| AC9 | Alias STD | `/web-rmms-ph-plan-z4-periodic` review hub-only |
| AC10 | Empty/error UX | toast · **cấm** `window.alert` (khi có surface lỗi) |

## 8. GAP → SA/BE (không block PO DoR)

| id | Issue | Owner |
|----|-------|-------|
| GAP-PH-WORKTYPE | AllowedWorkTypes ≠ «Sửa chữa định kỳ» · **cấm** map | SA/BE |
| GAP-PH-ZONE-CODE | departments/org-units chưa mã Khu 4 | SA/BE |
| GAP-PH-LIST-API | không GET khu=4 + loại=periodic đúng tờ | SA · **cấm** invent |
| GAP-PH-DOMAIN-MAP | chưa row slug | SA khi Live |
| GAP-PH-ROUTE-ALIAS | product list chưa có vs alias STD | Design reviewUrl · Dev không mount list P1 |
| NOTE-MFE-ATTR | `hubKidFeature`/`zoneFeature` chưa map z4-periodic | Dev **optional** attr focus · vẫn giữ placeholder · **cấm** Nav |

## 9. Handoff

| Role | Packet |
|------|--------|
| Design | Phone 430 · zones PH-* · prototype + reviewUrl · hub card placeholder · **cấm** fake list |
| SA | DOMAIN-MAP khi API · **cấm** invent controller · **cấm** map workType |
| TL/Dev | **không** wire Nav/list · **không** sibling · optional attr focus · auth/public giữ |
| QA | queued E2E — chỉ `/agent-qa*` · AC1–AC10 |

## 10. Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T04:25:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list` · `status=confirmed`
