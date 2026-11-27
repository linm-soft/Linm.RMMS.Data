# Feature context — web-rmms-ph-map

> **Slug:** `web-rmms-ph-map` · **Nút:** Bản đồ số & tra cứu thông tin
> **Status:** draft → data_analy · **packKind:** `map` · **changeScope:** `edit_page`
> **Demo:** N/A · **cấm** demo HTML / mock SSOT / dán JPEG tờ làm nền
> **MFE:** `Linm.Web.RMMS.Mobile` · phone `max-width` 430px · **cấm** native
> **BE:** `Linm.RMMS.WebService` · Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** ERP.* · **cấm** Web BFF client
> **mfeStdRoute:** `/web-rmms-ph-map` · **mfeStdUrl:** `http://localhost:9301/web-rmms-ph-map`
> **Queue:** `/agent-qldb-workflow` · alias `web-rmms-ph-map`
> **RAG:** `docs/context/_rag/parts.json` · research `specs/_data-analy/features/web-rmms-ph-research.md` · **cấm** duyệt cây docs

## 1. Mục tiêu

Một nút trên hub. Giữ nhãn tờ. Mở list tại `/cuc/ban-do-so` bằng API live. **Cấm** nút anh em. **Cấm** route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## 2. Route map

| Id | Route | View |
|----|-------|------|
| PH-HUB | `/cuc/thong-tin` | `InfoHubPage` · giữ nhãn · bỏ dòng Chưa có màn hình · wire list |
| PH-LIST | `/cuc/ban-do-so` | product list · alias review `/web-rmms-ph-map` |
| OUT-HOAT | `/hoat-dong` | không có nút này · không thêm |
| AUTH | `/dang-nhap?next=` | khách chưa token · replace |
| PUBLIC | `/cuc` · `/cuc/duong-day-nong` | giữ mở |

## 3. Nguồn

| Source | Path |
|--------|------|
| Tờ | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| Parent | `docs/context/features/web-rmms-layout.md` |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` |
| RAG | `docs/context/_rag/parts.json` · `by-date.json` |
| MFE | `Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/InfoHubPage.tsx` hoặc CucPublic cùng tên |
| Peer | docs/context/features/web-rmms-gis.md |
| Catalog | LOOKUP_STATIC `web-rmms-cuc-public` · **cấm** hardcode nhãn VN mới |

## 4. API

| Surface | Path |
|---------|------|
| BFF | `http://localhost:5202` · `mobile-bff/api/v1` |
| Live | GET gis/geojson/all · GET gis/geojson/tuyen-duong · GET gis/layers · GET gis/tiles/{layer}/{z}/{x}/{y}.pbf |
| Gap | — |
| Write | **cấm** POST/PUT/DELETE trên slug này cho đến khi real-data cite đúng method |

## 5. UI

- Khung phone 430px
- Nhãn `useFormOptions('web-rmms-cuc-public')`
- Empty / lỗi: toast · **cấm** `window.alert`
- filterBar Kind B: **N/A** trên hub

## 6. DoD data_analy

- Đọc context này + RAG index. Không scan `docs/**`.
- Ghi control-hint + real-data. §B bind đúng path Live.
- Một nút. PO/Design/Dev/QA pending.

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `done` | `done` | `2026-11-13T22:42:53.324Z` |
| mobile | — | — | — |
