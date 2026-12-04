# Feature context — web-rmms-ph-plan-z3-routine

> **Slug:** `web-rmms-ph-plan-z3-routine` · **Nút:** Khu Quản lý đường bộ 3 — Bảo dưỡng thường xuyên
> **Status:** draft → data_analy · **packKind:** `list` · **changeScope:** `edit_page`
> **Demo:** N/A · **cấm** demo HTML / mock SSOT / dán JPEG tờ làm nền
> **MFE:** `Linm.Web.RMMS.Mobile` · phone `max-width` 430px · **cấm** native
> **BE:** `Linm.RMMS.WebService` · Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** ERP.* · **cấm** Web BFF client
> **mfeStdRoute:** `/web-rmms-ph-plan-z3-routine` · **mfeStdUrl:** `http://localhost:9301/web-rmms-ph-plan-z3-routine`
> **Queue:** `/agent-qldb-workflow` · alias `web-rmms-ph-plan-z3-routine`
> **RAG:** `docs/context/_rag/parts.json` · research `specs/_data-analy/features/web-rmms-ph-research.md` · **cấm** duyệt cây docs

## 1. Mục tiêu

Một nút trên hub. Giữ nhãn tờ. Nguồn chưa đủ: giữ `data-placeholder="1"`. **Cấm** nút anh em. **Cấm** route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## 2. Route map

| Id | Route | View |
|----|-------|------|
| PH-HUB | `/cuc/ke-hoach` | `PlanHubPage` · giữ nhãn · giữ placeholder |
| PH-LIST | `/cuc/ke-hoach/khu-3/bao-duong` | chưa mở — chờ API |
| PH-TWIN | `/hoat-dong/ke-hoach` · list `/hoat-dong/ke-hoach/khu-3/bao-duong` | cùng nút trên /hoat-dong nếu hàng đó có |
| AUTH | `/dang-nhap?next=` | khách chưa token · replace |
| PUBLIC | `/cuc` · `/cuc/duong-day-nong` | giữ mở |

## 3. Nguồn

| Source | Path |
|--------|------|
| Tờ | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| Parent | `docs/context/features/web-rmms-layout.md` |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` |
| RAG | `docs/context/_rag/parts.json` · `by-date.json` |
| MFE | `Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/PlanHubPage.tsx` hoặc CucPublic cùng tên |
| Peer | AllowedWorkTypes = repair, inspect, emergency |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · **cấm** hardcode nhãn VN mới |

## 4. API

| Surface | Path |
|---------|------|
| BFF | `http://localhost:5202` · `mobile-bff/api/v1` |
| Live | — |
| Gap | Nhãn tờ không nằm trong workType. Cấm map sang repair/inspect/emergency. Catalog khu chưa gắn mã (integration/departments · org-units). Giữ placeholder. |
| Write | **cấm** POST/PUT/DELETE trên slug này cho đến khi real-data cite đúng method |

## 5. UI

- Khung phone 430px
- Nhãn `useFormOptions('web-rmms-activity')`
- Empty / lỗi: toast · **cấm** `window.alert`
- filterBar Kind B: **N/A** trên hub

## 6. DoD data_analy

- Đọc context này + RAG index. Không scan `docs/**`.
- Ghi control-hint + real-data. Gap giữ nguyên. Không bịa API. Report thiếu form nguồn thì `sourceFormReady=no`.
- Một nút. PO/Design/Dev/QA pending.

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `qa` | `await_confirm` | `2026-11-14T03:13:10.719Z` |
| mobile | — | — | — |
