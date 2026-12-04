# Data-analy — research nguồn — layout placeholder

| Field | Value |
|-------|-------|
| feature | `web-rmms-layout` + `web-rmms-ph-*` |
| mode | `feature_context` |
| status | research · chưa handoff PO từng nút (trừ `web-rmms-ph-net`) |
| prefix | `api/v1` · Mobile BFF `mobile-bff/api/v1` · `:5202` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` |
| analyzedAt | `2026-11-13T21:20:00.000Z` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |

Mỗi nút giữ nhãn tờ layout. Dữ liệu đọc từ API đã có. Không mở route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`. `web-rmms-ph-net` đã có `web-rmms-ph-net-real-data.md`.

## Đã có bind

| Nút | Peer | API live |
|-----|------|----------|
| net | `web-rmms-ph-net` | `GET integration/road-routes` · `…/search` · `…/{id}` |

## Tài sản — catalog + list

Nguồn: `GET integration/asset-types` · `GET asset/road-assets` · peer `web-rmms-asset-list` · `web-rmms-asset-kcht` · `web-rmms-asset-hub`.

| Nút | Bind | Gap |
|-----|------|-----|
| asset-road · asset-bridge · asset-tunnel · asset-culvert · asset-atgt · asset-other | list `road-assets` lọc theo loại từ `asset-types` | Chưa có mã loại khớp đúng 6 nhãn tờ. Cấm gán mã |
| asset-search | cùng list · query `search` | — |

## Tuần · nghiệm thu · sổ

| Nút | Peer | API live |
|-----|------|----------|
| map | `web-rmms-gis` | `GET gis/geojson/all` · `gis/geojson/tuyen-duong` · `gis/layers` · `gis/tiles/…` |
| mail | `web-rmms-field-reflect` | `POST incident/incidents` · catalog `GET integration/asset-types`. Public: `api/v1/public/incidents` |
| patrol-road | patrol sessions | `GET patrol/sessions` |
| patrol-inspect | `tuan-kiem-context` | `GET patrol/findings` · `GET patrol/sessions/{id}/reviewed-journal-lines` |
| accept | `web-rmms-nghiem-thu` | `GET patrol/nghiem-thu` |
| report-road | `rpt-nhat-ky-tuan-duong` | `GET report/patrol-log-road` |
| report-inspect | cùng họ report | `GET report/patrol-log-inspect` |
| report-stat | report query | `GET report/maintenance-summary` · `GET report/assets` |
| report-period · report-sudden | report query | Chưa có path định kỳ / đột xuất. Gần nhất: `GET report/worklogs` · `GET report/maintenance-work-logs` |
| report-chart | — | Không có API biểu đồ. Cùng số với `report-stat` |

## Kế hoạch

`GET maintenance/work-orders?workType=` chỉ nhận `repair` · `inspect` · `emergency` (`WorkOrderService.AllowedWorkTypes`). Bốn khu và ba loại trên tờ (bảo dưỡng thường xuyên, sửa chữa định kỳ, sửa chữa đột xuất) không có mã này.

| Nút | Kết luận |
|-----|----------|
| plan-info | `GET maintenance/work-orders` không lọc loại |
| plan-z1…z4 × routine / periodic / sudden | GAP. Không map nhãn tờ sang `repair`/`inspect`/`emergency` |

Catalog khu gần nhất, chưa gắn mã: `GET integration/departments` · `GET integration/org-units`.

## Chưa có API đúng việc

| Nút | Gần nhất | Gap |
|-----|----------|-----|
| pay | `GET contract/contracts` | Không có API thanh toán hồ sơ / khối lượng |
| storm-doc | `GET report/official-docs` | Đọc công văn, không phải văn bản chỉ đạo thiên tai |
| storm-forecast | — | Không có API dự báo |
| storm-work | `GET report/disasters` | Báo cáo đã ghi, không phải hoạt động ứng phó |
| storm-result | `GET report/disasters` | Cùng bảng báo cáo |
| safety-report | `GET report/traffic-accidents` | Báo cáo TNGT, không phải báo cáo ATGT đủ tờ |
| safety-result | `GET incident/incidents` | Sự cố, không phải kết quả xử lý ATGT |

## Lệch packet layout

`web-rmms-layout-real-data.md` vẫn ghi `info.map` → `/ban-do` và `hot.mail` → `/phan-anh`. Hai nút đó là `web-rmms-ph-map` và `web-rmms-ph-mail`. Nguồn dữ liệu là Gis và Incident. Route sản phẩm nằm trong task từng nút.
