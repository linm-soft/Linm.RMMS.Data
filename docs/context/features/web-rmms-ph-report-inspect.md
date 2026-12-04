# Feature context — web-rmms-ph-report-inspect

> **Slug:** `web-rmms-ph-report-inspect` · **Nút:** Nhật ký Tuần kiểm
> **Status:** draft → data_analy · **packKind:** `report` · **changeScope:** `edit_page`
> **Demo:** N/A · **cấm** demo HTML / mock SSOT / dán JPEG tờ làm nền
> **MFE:** `Linm.Web.RMMS.Mobile` · phone `max-width` 430px · **cấm** native
> **BE:** `Linm.RMMS.WebService` · Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** ERP.* · **cấm** Web BFF client
> **mfeStdRoute:** `/web-rmms-ph-report-inspect` · **mfeStdUrl:** `http://localhost:9301/web-rmms-ph-report-inspect`
> **Queue:** `/agent-qldb-workflow` · alias `web-rmms-ph-report-inspect`
> **RAG:** `docs/context/_rag/parts.json` · research `specs/_data-analy/features/web-rmms-ph-research.md` · **cấm** duyệt cây docs

## 1. Mục tiêu

Một nút trên hub. Giữ nhãn tờ. Mở list tại `/cuc/bao-cao/nhat-ky-tuan-kiem` bằng API live. **Cấm** nút anh em. **Cấm** route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## 2. Route map

| Id | Route | View |
|----|-------|------|
| PH-HUB | `/cuc/bao-cao` | `ReportHubPage` · giữ nhãn · bỏ dòng Chưa có màn hình · wire list |
| PH-LIST | `/cuc/bao-cao/nhat-ky-tuan-kiem` | **2026-12-03:** dùng chung `InspectJournalPage` (như `/tuan-kiem/nhat-ky`) · `/:id` cũ → list · đã xóa `ReportInspectList/DetailPage` · alias review `/web-rmms-ph-report-inspect` |
| PH-TWIN | `/hoat-dong/bao-cao` · list `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` | cùng nút trên /hoat-dong nếu hàng đó có |
| AUTH | `/dang-nhap?next=` | khách chưa token · replace |
| PUBLIC | `/cuc` · `/cuc/duong-day-nong` | giữ mở |

## 3. Nguồn

| Source | Path |
|--------|------|
| Tờ | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| Parent | `docs/context/features/web-rmms-layout.md` |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` |
| RAG | `docs/context/_rag/parts.json` · `by-date.json` |
| MFE | `Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/ReportHubPage.tsx` hoặc CucPublic cùng tên |
| Peer | ReportQueryController |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · **cấm** hardcode nhãn VN mới |

## 4. API

| Surface | Path |
|---------|------|
| BFF | `http://localhost:5202` · `mobile-bff/api/v1` |
| Live | GET report/patrol-log-inspect |
| Gap | — |
| Write | **cấm** POST/PUT/DELETE trên slug này cho đến khi real-data cite đúng method |

## 5. UI

- Khung phone 430px
- Nhãn `useFormOptions('web-rmms-activity')`
- Empty / lỗi: toast · **cấm** `window.alert`
- filterBar Kind B: **N/A** trên hub

## 6. DoD data_analy

- Đọc context này + RAG index. Không scan `docs/**`.
- Ghi control-hint + real-data. §B bind đúng path Live.
- Một nút. PO/Design/Dev/QA pending.

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `qa` | `await_confirm` | `2026-11-14T18:13:47.625Z` |
| mobile | — | — | — |
