# URL map — Linm.Web.RMMS.Mobile → iOS + Android

**Nguồn:** `MFE-Source/Linm.Web.RMMS.Mobile/src/index.tsx`  
**Phạm vi:** mọi route gắn page, mọi view (tuần đường, tuần kiểm, quản lý, cục).  
**Quy tắc:** 1 URL gắn page = 1 slug. `:id` / `:key` / `:sessionId` = một slug, không nhân theo bản ghi.  
**API:** path tương đối `mobile-bff/api/v1`, chỉ call có trong page hoặc service page đó import. Không có call thì `—`.  
**platforms** của hàng enqueue = `ios+android`.

Slug tách khi cùng component nhưng hai URL:

| Component | URL | Slug |
|-----------|-----|------|
| `PlanHubPage` | `/cuc/ke-hoach` | `cuc-ke-hoach` |
| `PlanHubPage` | `/hoat-dong/ke-hoach` | `hoat-dong-ke-hoach` |
| `PlanInfoDetailPage` | `/cuc/ke-hoach/thong-tin/:id` | `cuc-ke-hoach-thong-tin-detail` |
| `PlanInfoDetailPage` | `/hoat-dong/ke-hoach/thong-tin/:id` | `hoat-dong-ke-hoach-thong-tin-detail` |
| `PlanInfoListPage` | `/cuc/ke-hoach/thong-tin` | `cuc-ke-hoach-thong-tin` |
| `PlanInfoListPage` | `/hoat-dong/ke-hoach/thong-tin` | `hoat-dong-ke-hoach-thong-tin` |
| `AssetSearchDetailPage` | `/cuc/tai-san/tra-cuu/:id` | `cuc-tai-san-tra-cuu-detail` |
| `AssetSearchDetailPage` | `/hoat-dong/tai-san/tra-cuu/:id` | `hoat-dong-tai-san-tra-cuu-detail` |
| `AssetSearchListPage` | `/cuc/tai-san/tra-cuu` | `cuc-tai-san-tra-cuu` |
| `AssetSearchListPage` | `/hoat-dong/tai-san/tra-cuu` | `hoat-dong-tai-san-tra-cuu` |
| `ActivityAssetPage` | `/cuc/tai-san` | `cuc-tai-san` |
| `ActivityAssetPage` | `/hoat-dong/tai-san` | `hoat-dong-tai-san` |
| `PatrolRoadDetailPage` | `/cuc/tuan/tuan-duong/:id` | `cuc-tuan-tuan-duong-detail` |
| `PatrolRoadDetailPage` | `/hoat-dong/tuan/tuan-duong/:id` | `hoat-dong-tuan-tuan-duong-detail` |
| `PatrolRoadListPage` | `/cuc/tuan/tuan-duong` | `cuc-tuan-tuan-duong` |
| `PatrolRoadListPage` | `/hoat-dong/tuan/tuan-duong` | `hoat-dong-tuan-tuan-duong` |
| `PatrolInspectDetailPage` | `/cuc/tuan/tuan-kiem/:id` | `cuc-tuan-tuan-kiem-detail` |
| `PatrolInspectDetailPage` | `/hoat-dong/tuan/tuan-kiem/:id` | `hoat-dong-tuan-tuan-kiem-detail` |
| `PatrolInspectListPage` | `/cuc/tuan/tuan-kiem` | `cuc-tuan-tuan-kiem` |
| `PatrolInspectListPage` | `/hoat-dong/tuan/tuan-kiem` | `hoat-dong-tuan-tuan-kiem` |
| `PatrolActivityPage` | `/cuc/tuan` | `cuc-tuan` |
| `PatrolActivityPage` | `/hoat-dong/tuan` | `hoat-dong-tuan` |
| `AcceptDetailPage` | `/cuc/nghiem-thu/danh-sach/:id` | `cuc-nghiem-thu-danh-sach-detail` |
| `AcceptDetailPage` | `/hoat-dong/nghiem-thu/danh-sach/:id` | `hoat-dong-nghiem-thu-danh-sach-detail` |
| `AcceptListPage` | `/cuc/nghiem-thu/danh-sach` | `cuc-nghiem-thu-danh-sach` |
| `AcceptListPage` | `/hoat-dong/nghiem-thu/danh-sach` | `hoat-dong-nghiem-thu-danh-sach` |
| `AcceptHubPage` | `/cuc/nghiem-thu` | `cuc-nghiem-thu` |
| `AcceptHubPage` | `/hoat-dong/nghiem-thu` | `hoat-dong-nghiem-thu` |
| `StormHubPage` | `/cuc/thien-tai` | `cuc-thien-tai` |
| `StormHubPage` | `/hoat-dong/thien-tai` | `hoat-dong-thien-tai` |
| `SafetyHubPage` | `/cuc/atgt` | `cuc-atgt` |
| `SafetyHubPage` | `/hoat-dong/atgt` | `hoat-dong-atgt` |
| `ReportStatListPage` | `/cuc/bao-cao/thong-ke` | `cuc-bao-cao-thong-ke` |
| `ReportStatListPage` | `/hoat-dong/bao-cao/thong-ke` | `hoat-dong-bao-cao-thong-ke` |
| `ReportInspectDetailPage` | `/cuc/bao-cao/nhat-ky-tuan-kiem/:id` | `cuc-bao-cao-nhat-ky-tuan-kiem-detail` |
| `ReportInspectDetailPage` | `/hoat-dong/bao-cao/nhat-ky-tuan-kiem/:id` | `hoat-dong-bao-cao-nhat-ky-tuan-kiem-detail` |
| `ReportInspectListPage` | `/cuc/bao-cao/nhat-ky-tuan-kiem` | `cuc-bao-cao-nhat-ky-tuan-kiem` |
| `ReportInspectListPage` | `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` | `hoat-dong-bao-cao-nhat-ky-tuan-kiem` |
| `ReportHubPage` | `/cuc/bao-cao` | `cuc-bao-cao` |
| `ReportHubPage` | `/hoat-dong/bao-cao` | `hoat-dong-bao-cao` |
| `IncidentCreatePage` | `/phan-anh` | `phan-anh` |
| `IncidentCreatePage` | `/van-de/moi` | `van-de-moi` |
| `SuperviseRoadPage` | `/giam-sat/tuan-duong` | `giam-sat-tuan-duong` |
| `SuperviseInspectPage` | `/giam-sat/tuan-kiem` | `giam-sat-tuan-kiem` |
| `CheckInSheet` | `/tuan-duong/diem-tuan` | `tuan-duong-diem-tuan` |
| `CheckInSheet` | `/tuan-duong/:sessionId/diem-tuan` | `tuan-duong-session-diem-tuan` |
| `CheckInSheet` | `/tuan-kiem/:sessionId/diem-tuan` | `tuan-kiem-diem-tuan` |
| `PatrolDetailPage` | `/tuan-duong/:sessionId` | `tuan-duong-detail` |
| `PatrolDetailPage` | `/tuan-kiem/:sessionId` | `tuan-kiem-detail` |
| `CloseSessionPage` | `/tuan-duong/:sessionId/ket-ca` | `tuan-duong-ket-ca` |
| `CloseSessionPage` | `/tuan-kiem/:sessionId/ket-ca` | `tuan-kiem-ket-ca` |
| `JournalFormPage` | `/nhat-ky/:sessionId/moi` | `nhat-ky-moi` |
| `JournalFormPage` | `/nhat-ky/:sessionId/:lineId` | `nhat-ky-line` |
| `FindingFormPage` | `/phat-hien/:sessionId/moi` | `phat-hien-moi` |
| `FindingFormPage` | `/phat-hien/:sessionId/:findingId/sua` | `phat-hien-sua` |
| `NghiemThuFormPage` | `/nghiem-thu/moi` | `nghiem-thu-moi` |
| `NghiemThuFormPage` | `/nghiem-thu/:id` | `nghiem-thu-detail` |

## Page

| url | page | slug | kind | platforms | api | skip |
|-----|------|------|------|-----------|-----|------|
| `/trang-chu` | `HomePage` | `trang-chu` | hub | ios+android | `GET /notification/overview` · `GET /integration/road-routes/search` · `GET /integration/asset-types` | no |
| `/cuc` | `CucPublicHomePage` | `cuc` | hub | ios+android | — | no |
| `/cuc/thong-tin` | `CucInfoPage` | `cuc-thong-tin` | hub | ios+android | — | no |
| `/cuc/duong-day-nong` | `CucHotlinePage` | `cuc-duong-day-nong` | sheet | ios+android | — | no |
| `/cuc/mang-luoi/:id` | `CucNetDetailPage` | `cuc-mang-luoi-detail` | sheet | ios+android | GET /integration/road-routes/{id} | no |
| `/cuc/mang-luoi` | `CucNetListPage` | `cuc-mang-luoi` | list | ios+android | GET /integration/road-routes | no |
| `/cuc/ban-do-so` | `CucPhMapPage` | `cuc-ban-do-so` | map | ios+android | GET /gis/geojson/{layer} · GET /asset/road-assets/{id} · /incident/incidents | no |
| `/cuc/dbvn` | `CucHomePage` | `cuc-dbvn` | hub | ios+android | — | no |
| `/cuc/phien` | `CucInspectListPage` | `cuc-phien` | list | ios+android | `GET /patrol/sessions` | no |
| `/cuc/ke-hoach` | `PlanHubPage` | `cuc-ke-hoach` | hub | ios+android | — | no |
| `/cuc/ke-hoach/thong-tin/:id` | `PlanInfoDetailPage` | `cuc-ke-hoach-thong-tin-detail` | sheet | ios+android | GET /maintenance/work-orders/{id} | no |
| `/cuc/ke-hoach/thong-tin` | `PlanInfoListPage` | `cuc-ke-hoach-thong-tin` | list | ios+android | GET /maintenance/work-orders | no |
| `/cuc/tai-san/tra-cuu/:id` | `AssetSearchDetailPage` | `cuc-tai-san-tra-cuu-detail` | sheet | ios+android | GET /asset/road-assets/{id} | no |
| `/cuc/tai-san/tra-cuu` | `AssetSearchListPage` | `cuc-tai-san-tra-cuu` | list | ios+android | GET /asset/road-assets | no |
| `/cuc/tai-san` | `ActivityAssetPage` | `cuc-tai-san` | hub | ios+android | — | no |
| `/cuc/tuan/tuan-duong/:id` | `PatrolRoadDetailPage` | `cuc-tuan-tuan-duong-detail` | sheet | ios+android | GET /patrol/sessions/{id} | no |
| `/cuc/tuan/tuan-duong` | `PatrolRoadListPage` | `cuc-tuan-tuan-duong` | list | ios+android | GET /patrol/sessions | no |
| `/cuc/tuan/tuan-kiem/:id` | `PatrolInspectDetailPage` | `cuc-tuan-tuan-kiem-detail` | sheet | ios+android | GET /patrol/findings/{id} | no |
| `/cuc/tuan/tuan-kiem` | `PatrolInspectListPage` | `cuc-tuan-tuan-kiem` | list | ios+android | GET /patrol/findings · GET /patrol/sessions · GET /patrol/sessions/{sessionId}/reviewed-journal-lines | no |
| `/cuc/tuan` | `PatrolActivityPage` | `cuc-tuan` | hub | ios+android | — | no |
| `/cuc/nghiem-thu/danh-sach/:id` | `AcceptDetailPage` | `cuc-nghiem-thu-danh-sach-detail` | sheet | ios+android | GET /patrol/nghiem-thu/{id} | no |
| `/cuc/nghiem-thu/danh-sach` | `AcceptListPage` | `cuc-nghiem-thu-danh-sach` | list | ios+android | GET /patrol/nghiem-thu | no |
| `/cuc/nghiem-thu` | `AcceptHubPage` | `cuc-nghiem-thu` | hub | ios+android | — | no |
| `/cuc/thien-tai` | `StormHubPage` | `cuc-thien-tai` | hub | ios+android | — | no |
| `/cuc/atgt` | `SafetyHubPage` | `cuc-atgt` | hub | ios+android | — | no |
| `/cuc/bao-cao/thong-ke` | `ReportStatListPage` | `cuc-bao-cao-thong-ke` | list | ios+android | GET /report/maintenance-summary · GET /report/assets | no |
| `/cuc/bao-cao/nhat-ky-tuan-kiem/:id` | `ReportInspectDetailPage` | `cuc-bao-cao-nhat-ky-tuan-kiem-detail` | sheet | ios+android | GET /report/patrol-log-inspect | no |
| `/cuc/bao-cao/nhat-ky-tuan-kiem` | `ReportInspectListPage` | `cuc-bao-cao-nhat-ky-tuan-kiem` | list | ios+android | GET /report/patrol-log-inspect | no |
| `/cuc/bao-cao` | `ReportHubPage` | `cuc-bao-cao` | hub | ios+android | — | no |
| `/cuc/:khuKey/ha-tang/:topic` | `InfraDetailPage` | `cuc-ha-tang` | sheet | ios+android | `GET /cuc/zones/{code}/infrastructure/{topic}` | no |
| `/cuc/:khuKey/van-hanh` | `CucOpsPage` | `cuc-van-hanh` | hub | ios+android | `GET /cuc/zones/{code}/dashboard` | no |
| `/cuc/:khuKey` | `CucKhuPage` | `cuc-khu` | hub | ios+android | `GET /cuc/zones/{code}` · `GET /cuc/zones/{code}/infrastructure` | no |
| `/toi` | `MeTabPage` | `toi` | shell | ios+android | `GET /auth/profile` | no |
| `/toi/ly-trinh` | `MyChainagePage` | `toi-ly-trinh` | sheet | ios+android | `GET /auth/profile` | no |
| `/toi/doi-mat-khau` | `ChangePasswordPage` | `toi-doi-mat-khau` | sheet | ios+android | `POST /auth/change-password` | no |
| `/toi/thiet-bi` | `MyDevicesPage` | `toi-thiet-bi` | list | ios+android | `GET /auth/sessions` · `POST /auth/sessions/{deviceId}/revoke` | no |
| `/toi/cap-nhat` | `UpdateInfoPage` | `toi-cap-nhat` | sheet | ios+android | `GET /auth/profile` · `PUT /auth/profile` · `PUT /integration/users/me/profile` | no |
| `/toi/gop-y` | `FeedbackListPage` | `toi-gop-y` | list | ios+android | `GET /integration/feedbacks` | no |
| `/toi/gop-y/moi` | `FeedbackFormPage` | `toi-gop-y-moi` | sheet | ios+android | `POST /files/commit` · `POST /integration/feedbacks` · `POST /incident/image-marks` | no |
| `/toi/gop-y/:id` | `FeedbackDetailPage` | `toi-gop-y-detail` | sheet | ios+android | `GET /integration/feedbacks` · `POST /files/commit` · `GET /incident/image-marks` | no |
| `/web-rmms-role-gate` | `RoleGatePage` | `web-rmms-role-gate` | shell | ios+android | `GET /auth/profile` | no |
| `/xac-nhan-tuyen` | `RouteConfirmPage` | `xac-nhan-tuyen` | sheet | ios+android | `POST /integration/users/me/route-confirm` | no |
| `/cau-hinh-chuc-vu` | `ChucVuConfigPage` | `cau-hinh-chuc-vu` | sheet | ios+android | `GET /integration/job-titles` · `POST /integration/job-titles` · `PUT /integration/job-titles/{id}` | no |
| `/thong-bao` | `OpsInboxPage` | `thong-bao` | list | ios+android | `GET /notification/inbox` | no |
| `/luu-tru` | `OfflineQueuePage` | `luu-tru` | list | ios+android | local `offlineQueueStore` · `POST /patrol/sessions/{id}/check-ins` · `POST /integration/sync/offline-batch` | no |
| `/tai-san` | `AssetHubPage` | `tai-san` | hub | ios+android | `GET /integration/road-routes/search` · `GET /integration/asset-types` · `GET /ai-vision/asset-candidates` | no |
| `/tai-san/ket-cau` | `AssetKchtPage` | `tai-san-ket-cau` | hub | ios+android | `GET /integration/asset-types` | no |
| `/tai-san/danh-sach` | `AssetListPage` | `tai-san-danh-sach` | list | ios+android | `GET /asset/road-assets` | no |
| `/tai-san/thu-thap` | `AssetCollectPage` | `tai-san-thu-thap` | sheet | ios+android | `GET /asset/road-assets` · `POST /asset/road-assets` · `GET /integration/asset-types` · `GET /integration/road-routes/search` | no |
| `/tai-san/ai` | `AssetAiDetectPage` | `tai-san-ai` | sheet | ios+android | `POST /ai-vision/detect-assets` · `POST /ai-vision/uploads/init` · `GET /ai-vision/asset-candidates` · `GET /integration/road-routes/search` | no |
| `/tai-san/ai/hitl/:id` | `AssetAiHitlPage` | `tai-san-ai-hitl` | sheet | ios+android | `GET /ai-vision/asset-candidates` | no |
| `/tai-san/dieu-chinh` | `AssetAdjustPage` | `tai-san-dieu-chinh` | list | ios+android | `GET /asset/road-assets` · `DELETE /asset/road-assets/{id}` | no |
| `/ban-do` | `GisMapPage` | `ban-do` | map | ios+android | `GET /gis/geojson/{layer}` · `GET /asset/road-assets/{id}` · `/incident/incidents` | no |
| `/ban-do-tuan` | `PatrolMapPage` | `ban-do-tuan` | map | ios+android | `GET /patrol/sessions` · `GET /patrol/sessions/{id}/check-ins` · `GET /patrol/sessions/{id}/plan-points` | no |
| `/camera-tuan` | `CamPatrolPage` | `camera-tuan` | sheet | ios+android | `GET /patrol/sessions` · `POST /ai-vision/detect` · `GET /ai-vision/detections` · `POST /incident/incidents` · `/files` | no |
| `/chup-hien-truong` | `VisCapturePage` | `chup-hien-truong` | sheet | ios+android | cùng wire camera: `POST /ai-vision/detect` · `POST /ai-vision/uploads` · `POST /incident/incidents` · `GET /patrol/sessions` | no |
| `/anh-vi-tri` | `PhotoGeoPage` | `anh-vi-tri` | sheet | ios+android | `/files` · `POST /ai-vision/detect` · `GET /patrol/sessions` | no |
| `/phan-anh` | `IncidentCreatePage` | `phan-anh` | sheet | ios+android | POST /incident/incidents · GET /gis · GET /patrol/sessions | no |
| `/van-de` | `IncidentListPage` | `van-de` | list | ios+android | `GET /incident/incidents` · `GET /patrol/findings` · `GET /patrol/sessions` · `GET /integration/road-routes/search` | no |
| `/van-de/moi` | `IncidentCreatePage` | `van-de-moi` | sheet | ios+android | `POST /incident/incidents` · `GET /gis` · `GET /patrol/sessions` | no |
| `/van-de/checklist` | `IncidentChecklistConfigPage` | `van-de-checklist` | sheet | ios+android | `GET /integration/asset-types` · `/incident/checklist` | no |
| `/van-de/:id` | `IncidentDetailPage` | `van-de-detail` | sheet | ios+android | `GET /incident/incidents/{id}` | no |
| `/bien-ban` | `BienBanListPage` | `bien-ban` | list | ios+android | `GET /patrol/petitions` | no |
| `/bien-ban/td/new` | `BienBanCreateTdPage` | `bien-ban-td-new` | sheet | ios+android | `GET /patrol/journal-lines/{id}` · `POST /patrol/petitions` · `PUT /patrol/journal-lines/{id}` | no |
| `/bien-ban/tk/new` | `BienBanCreateTkPage` | `bien-ban-tk-new` | sheet | ios+android | `GET /patrol/findings/{id}` · `POST /patrol/petitions` · `PUT /patrol/findings/{id}` | no |
| `/bien-ban/:id` | `BienBanDetailPage` | `bien-ban-detail` | sheet | ios+android | `GET /patrol/petitions/{id}` | no |
| `/cong-viec` | `WorkListPage` | `cong-viec` | list | ios+android | `GET /maintenance/work-orders` · `GET /integration/road-routes/search` | no |
| `/cong-viec/:id` | `WorkDetailPage` | `cong-viec-detail` | sheet | ios+android | `GET /maintenance/work-orders/{id}` | no |
| `/cong-viec/tien-do` | `MntProgressPage` | `cong-viec-tien-do` | sheet | ios+android | `GET /maintenance/work-orders` | no |
| `/cong-viec/nhat-ky` | `MntLogPage` | `cong-viec-nhat-ky` | list | ios+android | `GET /maintenance/work-orders` | no |
| `/cong-viec/trao-doi` | `MntChatPage` | `cong-viec-trao-doi` | sheet | ios+android | `GET /maintenance/work-orders` | no |
| `/van-de/trao-doi` | `IncidentChatPage` | `van-de-trao-doi` | sheet | ios+android | `/incident/incidents` messages | no |
| `/uoc-luong` | `EstimateFormPage` | `uoc-luong` | sheet | ios+android | `/ai-vision/estimates` · `GET /incident/incidents/{id}` · `POST /maintenance/work-orders` | no |
| `/cham-cong` | `AttendanceHubPage` | `cham-cong` | hub | ios+android | `GET /auth/profile` · `GET /patrol/sessions` · `GET /patrol/attendance-logs` | no |
| `/cham-cong/report` | `AttendanceReportPage` | `cham-cong-report` | list | ios+android | `GET /patrol/attendance-logs` | no |
| `/cham-cong/day/:key` | `AttendanceDayPage` | `cham-cong-day` | list | ios+android | `GET /patrol/attendance-logs` | no |
| `/cham-cong/log/:id` | `AttendanceLogPage` | `cham-cong-log` | sheet | ios+android | `GET /patrol/attendance-logs/{id}` | no |
| `/giam-sat` | `SuperviseListPage` | `giam-sat` | list | ios+android | `GET /patrol/check-ins` | no |
| `/giam-sat/tuan-duong` | `SuperviseRoadPage` | `giam-sat-tuan-duong` | list | ios+android | GET /patrol/check-ins | no |
| `/giam-sat/tuan-kiem` | `SuperviseInspectPage` | `giam-sat-tuan-kiem` | list | ios+android | GET /patrol/check-ins | no |
| `/giam-sat/tk-gs-td` | `SuperviseRoadJournalPage` | `giam-sat-tk-gs-td` | list | ios+android | GET /patrol/check-ins | no |
| `/giam-sat/tk-gs-td/:lineId` | `SuperviseRoadDetailPage` | `giam-sat-tk-gs-td-detail` | sheet | ios+android | GET /patrol/check-ins · GET /patrol/sessions/{id} · GET /patrol/sessions/{sessionId}/check-ins | no |
| `/giam-sat/ban-do` | `SuperviseMapPage` | `giam-sat-ban-do` | map | ios+android | `GET /patrol/check-ins` | no |
| `/giam-sat/ban-do-camera` | `SuperviseCameraMapPage` | `giam-sat-ban-do-camera` | map | ios+android | `GET /cameras` | no |
| `/giam-sat/tai-san` | `SuperviseAssetDashPage` | `giam-sat-tai-san` | hub | ios+android | `GET /gis/summary-by-type` | no |
| `/giam-sat/:id` | `SuperviseDetailPage` | `giam-sat-detail` | sheet | ios+android | `GET /patrol/attendance-logs/{id}` | no |
| `/tuan-duong` | `PatrolHubPage` | `tuan-duong` | hub | ios+android | `GET /patrol/sessions` | no |
| `/tuan-duong/mo-ca` | `OpenPatrolPage` | `tuan-duong-mo-ca` | sheet | ios+android | `POST /patrol/sessions` · `GET /integration/road-routes/search` | no |
| `/tuan-duong/diem-tuan` | `CheckInSheet` | `tuan-duong-diem-tuan` | sheet | ios+android | `GET /patrol/check-in-policy` · `POST /patrol/sessions/{id}/check-ins` | no |
| `/tuan-duong/lich-su` | `HistoryPage` | `tuan-duong-lich-su` | list | ios+android | `GET /patrol/sessions` | no |
| `/tuan-duong/:sessionId` | `PatrolDetailPage` | `tuan-duong-detail` | sheet | ios+android | `GET /patrol/sessions/{id}` | no |
| `/tuan-duong/:sessionId/diem-tuan` | `CheckInSheet` | `tuan-duong-session-diem-tuan` | sheet | ios+android | `GET /patrol/check-in-policy` · `POST /patrol/sessions/{id}/check-ins` | no |
| `/tuan-duong/:sessionId/ket-ca` | `CloseSessionPage` | `tuan-duong-ket-ca` | sheet | ios+android | `PUT /patrol/sessions/{id}` | no |
| `/tuan-kiem` | `InspectHubPage` | `tuan-kiem` | hub | ios+android | `GET /patrol/sessions` | no |
| `/tuan-kiem/mo-dot` | `OpenInspectPage` | `tuan-kiem-mo-dot` | sheet | ios+android | `POST /patrol/sessions` | no |
| `/tuan-kiem/:sessionId` | `PatrolDetailPage` | `tuan-kiem-detail` | sheet | ios+android | `GET /patrol/sessions/{id}` | no |
| `/tuan-kiem/:sessionId/diem-tuan` | `CheckInSheet` | `tuan-kiem-diem-tuan` | sheet | ios+android | `POST /patrol/sessions/{id}/check-ins` | no |
| `/tuan-kiem/:sessionId/ket-ca` | `CloseSessionPage` | `tuan-kiem-ket-ca` | sheet | ios+android | `PUT /patrol/sessions/{id}` | no |
| `/tuan-kiem/:sessionId/nhom/:group` | `InspectGroupPage` | `tuan-kiem-nhom` | list | ios+android | `GET /patrol/findings` · `GET /patrol/sessions/{id}` | no |
| `/tuan-kiem/:sessionId/viec/:duty` | `InspectDutyPage` | `tuan-kiem-viec` | sheet | ios+android | `GET /patrol/findings` · `GET /patrol/sessions/{id}` | no |
| `/tuan-kiem/:sessionId/so` | `InspectBookPage` | `tuan-kiem-so` | list | ios+android | `GET /patrol/sessions/{id}` · `GET /patrol/findings` · `GET /patrol/sessions/{id}/reviewed-journal-lines` · `POST /patrol/sessions/{id}/book-sign` | no |
| `/tuan-kiem/:sessionId/so/:findingId` | `InspectJournalLinePage` | `tuan-kiem-so-line` | sheet | ios+android | `GET /patrol/findings/{id}` | no |
| `/nhat-ky` | `JournalEntryPage` | `nhat-ky` | hub | ios+android | `GET /patrol/sessions` | no |
| `/nhat-ky/:sessionId` | `JournalListPage` | `nhat-ky-session` | list | ios+android | `GET /patrol/sessions/{id}` · `GET /patrol/sessions/{id}/journal-lines` | no |
| `/nhat-ky/:sessionId/moi` | `JournalFormPage` | `nhat-ky-moi` | sheet | ios+android | `POST /patrol/journal-lines` | no |
| `/nhat-ky/:sessionId/:lineId` | `JournalFormPage` | `nhat-ky-line` | sheet | ios+android | `GET /patrol/journal-lines/{id}` · `PUT /patrol/journal-lines/{id}` | no |
| `/phat-hien` | `FindingEntryPage` | `phat-hien` | hub | ios+android | `GET /patrol/sessions` | no |
| `/phat-hien/:sessionId` | `FindingListPage` | `phat-hien-session` | list | ios+android | `GET /patrol/findings` · `GET /patrol/sessions/{id}` | no |
| `/phat-hien/:sessionId/moi` | `FindingFormPage` | `phat-hien-moi` | sheet | ios+android | `POST /patrol/findings` | no |
| `/phat-hien/:sessionId/review/:lineId` | `JournalReviewPage` | `phat-hien-review` | sheet | ios+android | `GET /patrol/journal-lines/{id}` | no |
| `/phat-hien/:sessionId/:findingId/sua` | `FindingFormPage` | `phat-hien-sua` | sheet | ios+android | `GET /patrol/findings/{id}` · `PUT /patrol/findings/{id}` | no |
| `/phat-hien/:sessionId/:findingId` | `FindingDetailPage` | `phat-hien-detail` | sheet | ios+android | `GET /patrol/findings/{id}` | no |
| `/dot-tuan` | `WaveDHubPage` | `dot-tuan` | hub | ios+android | `GET /patrol/sessions` | no |
| `/kien-nghi` | `PetitionListPage` | `kien-nghi` | list | ios+android | `GET /patrol/petitions` | no |
| `/kien-nghi/moi` | `PetitionFormPage` | `kien-nghi-moi` | sheet | ios+android | `POST /patrol/petitions` | no |
| `/kien-nghi/:petitionId` | `PetitionDetailPage` | `kien-nghi-detail` | sheet | ios+android | `GET /patrol/petitions/{id}` | no |
| `/tan-suat` | `FrequencyPlanListPage` | `tan-suat` | list | ios+android | `GET /patrol/frequency-plans` | no |
| `/hoat-dong` | `ActivityHomePage` | `hoat-dong` | hub | ios+android | — | no |
| `/hoat-dong/ke-hoach` | `PlanHubPage` | `hoat-dong-ke-hoach` | hub | ios+android | — | no |
| `/hoat-dong/ke-hoach/thong-tin/:id` | `PlanInfoDetailPage` | `hoat-dong-ke-hoach-thong-tin-detail` | sheet | ios+android | GET /maintenance/work-orders/{id} | no |
| `/hoat-dong/ke-hoach/thong-tin` | `PlanInfoListPage` | `hoat-dong-ke-hoach-thong-tin` | list | ios+android | GET /maintenance/work-orders | no |
| `/hoat-dong/tai-san/tra-cuu/:id` | `AssetSearchDetailPage` | `hoat-dong-tai-san-tra-cuu-detail` | sheet | ios+android | GET /asset/road-assets/{id} | no |
| `/hoat-dong/tai-san/tra-cuu` | `AssetSearchListPage` | `hoat-dong-tai-san-tra-cuu` | list | ios+android | GET /asset/road-assets | no |
| `/hoat-dong/tai-san` | `ActivityAssetPage` | `hoat-dong-tai-san` | hub | ios+android | — | no |
| `/hoat-dong/tuan/tuan-duong/:id` | `PatrolRoadDetailPage` | `hoat-dong-tuan-tuan-duong-detail` | sheet | ios+android | GET /patrol/sessions/{id} | no |
| `/hoat-dong/tuan/tuan-duong` | `PatrolRoadListPage` | `hoat-dong-tuan-tuan-duong` | list | ios+android | GET /patrol/sessions | no |
| `/hoat-dong/tuan/tuan-kiem/:id` | `PatrolInspectDetailPage` | `hoat-dong-tuan-tuan-kiem-detail` | sheet | ios+android | GET /patrol/findings/{id} | no |
| `/hoat-dong/tuan/tuan-kiem` | `PatrolInspectListPage` | `hoat-dong-tuan-tuan-kiem` | list | ios+android | GET /patrol/findings · GET /patrol/sessions · GET /patrol/sessions/{sessionId}/reviewed-journal-lines | no |
| `/hoat-dong/tuan` | `PatrolActivityPage` | `hoat-dong-tuan` | hub | ios+android | — | no |
| `/hoat-dong/nghiem-thu/danh-sach/:id` | `AcceptDetailPage` | `hoat-dong-nghiem-thu-danh-sach-detail` | sheet | ios+android | GET /patrol/nghiem-thu/{id} | no |
| `/hoat-dong/nghiem-thu/danh-sach` | `AcceptListPage` | `hoat-dong-nghiem-thu-danh-sach` | list | ios+android | GET /patrol/nghiem-thu | no |
| `/hoat-dong/nghiem-thu` | `AcceptHubPage` | `hoat-dong-nghiem-thu` | hub | ios+android | — | no |
| `/hoat-dong/thien-tai` | `StormHubPage` | `hoat-dong-thien-tai` | hub | ios+android | — | no |
| `/hoat-dong/atgt` | `SafetyHubPage` | `hoat-dong-atgt` | hub | ios+android | — | no |
| `/hoat-dong/bao-cao/thong-ke` | `ReportStatListPage` | `hoat-dong-bao-cao-thong-ke` | list | ios+android | GET /report/maintenance-summary · GET /report/assets | no |
| `/hoat-dong/bao-cao/nhat-ky-tuan-kiem/:id` | `ReportInspectDetailPage` | `hoat-dong-bao-cao-nhat-ky-tuan-kiem-detail` | sheet | ios+android | GET /report/patrol-log-inspect | no |
| `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` | `ReportInspectListPage` | `hoat-dong-bao-cao-nhat-ky-tuan-kiem` | list | ios+android | GET /report/patrol-log-inspect | no |
| `/hoat-dong/bao-cao` | `ReportHubPage` | `hoat-dong-bao-cao` | hub | ios+android | — | no |
| `/nghiem-thu` | `NghiemThuListPage` | `nghiem-thu` | list | ios+android | `GET /patrol/nghiem-thu` | no |
| `/nghiem-thu/moi` | `NghiemThuFormPage` | `nghiem-thu-moi` | sheet | ios+android | `POST /patrol/nghiem-thu` | no |
| `/nghiem-thu/:id` | `NghiemThuFormPage` | `nghiem-thu-detail` | sheet | ios+android | `GET /patrol/nghiem-thu/{id}` · `PUT /patrol/nghiem-thu/{id}` | no |
| `/dang-nhap` | `LoginPage` | `dang-nhap` | shell | ios+android | `authService.login` · `GET /auth/profile` | no |

## Bỏ — redirect, alias, dev, not-found

Layout không path không thành hàng. `Navigate` và alias redirect không thành feature.

| url | page | slug | kind | platforms | api | skip |
|-----|------|------|------|-----------|-----|------|
| `/dev` | `DevPageRoute` | — | — | — | — | yes · dev |
| `/` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-net` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-map` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-layout` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z1-routine` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z1-periodic` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z1-sudden` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z2-routine` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z2-periodic` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z2-sudden` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z3-routine` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z3-periodic` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z3-sudden` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z4-routine` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z4-periodic` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-z4-sudden` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-plan-info` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-asset-search` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-asset-road` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-asset-bridge` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-asset-tunnel` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-asset-culvert` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-asset-atgt` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-asset-other` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-patrol-road` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-patrol-inspect` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-accept` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-pay` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-storm-doc` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-storm-forecast` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-storm-work` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-storm-result` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-safety-report` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-safety-result` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-report-period` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-report-sudden` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-report-chart` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-report-stat` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-ph-report-inspect` | `Navigate` | — | — | — | — | yes · redirect |
| `/web-rmms-giao-viec-ql-hat` | `GiaoViecQlHatAliasRedirect` | — | — | — | — | yes · alias |
| `/gis` | `GisAliasRedirect` | — | — | — | — | yes · alias |
| `/field` | `FieldAliasRedirect` | — | — | — | — | yes · alias |
| `/field/tuan-duong` | `FieldPatrolAliasRedirect` | — | — | — | — | yes · alias |
| `/field/tuan-kiem` | `FieldInspectAliasRedirect` | — | — | — | — | yes · alias |
| `/field/history` | `FieldHistoryAliasRedirect` | — | — | — | — | yes · alias |
| `/field/reflect` | `FieldReflectAliasRedirect` | — | — | — | — | yes · alias |
| `/field/supervise` | `FieldSuperviseAliasRedirect` | — | — | — | — | yes · alias |
| `/field/supervise/:id` | `SuperviseDetailAliasRedirect` | — | — | — | — | yes · alias |
| `/field/map` | `PatrolMapAliasRedirect` | — | — | — | — | yes · alias |
| `/field/cam` | `CamPatrolAliasRedirect` | — | — | — | — | yes · alias |
| `/field/attendance` | `AttendanceAliasRedirect` | — | — | — | — | yes · alias |
| `/field/attendance/report` | `AttendanceReportAliasRedirect` | — | — | — | — | yes · alias |
| `/field/attendance/day/:key` | `AttendanceDayAliasRedirect` | — | — | — | — | yes · alias |
| `/field/attendance/log/:id` | `AttendanceLogAliasRedirect` | — | — | — | — | yes · alias |
| `/supervise` | `FieldSuperviseAliasRedirect` | — | — | — | — | yes · alias |
| `/supervise/:id` | `SuperviseDetailAliasRedirect` | — | — | — | — | yes · alias |
| `/patrol-map` | `PatrolMapAliasRedirect` | — | — | — | — | yes · alias |
| `/asset` | `Navigate` | — | — | — | — | yes · redirect |
| `/asset/kcht` | `Navigate` | — | — | — | — | yes · redirect |
| `/asset/list` | `AssetListAliasRedirect` | — | — | — | — | yes · alias |
| `/asset/collect` | `AssetCollectAliasRedirect` | — | — | — | — | yes · alias |
| `/asset/ai` | `AssetAiAliasRedirect` | — | — | — | — | yes · alias |
| `/asset/ai/hitl/:id` | `AssetAiHitlAliasRedirect` | — | — | — | — | yes · alias |
| `/asset/adjust` | `AssetAdjustAliasRedirect` | — | — | — | — | yes · alias |
| `/asset/:id` | `AssetDetailAliasRedirect` | — | — | — | — | yes · alias |
| `/offline` | `OfflineAliasRedirect` | — | — | — | — | yes · alias |
| `/field/offline` | `OfflineAliasRedirect` | — | — | — | — | yes · alias |
| `/ops` | `Navigate` | — | — | — | — | yes · redirect |
| `/incident` | `IncidentAliasRedirect` | — | — | — | — | yes · alias |
| `/incident/new` | `IncidentNewAliasRedirect` | — | — | — | — | yes · alias |
| `/incident/vis` | `VisCaptureAliasRedirect` | — | — | — | — | yes · alias |
| `/incident/estimate/:id` | `IncidentEstimateAliasRedirect` | — | — | — | — | yes · alias |
| `/incident/:id/chat` | `IncidentChatAliasRedirect` | — | — | — | — | yes · alias |
| `/incident/:id` | `IncidentDetailAliasRedirect` | — | — | — | — | yes · alias |
| `/web-rmms-cam-journal` | `CamJournalAliasRedirect` | — | — | — | — | yes · alias |
| `/web-rmms-cam-finding` | `CamFindingAliasRedirect` | — | — | — | — | yes · alias |
| `/web-rmms-cam-nghiem-thu` | `CamNghiemThuAliasRedirect` | — | — | — | — | yes · alias |
| `/field/nghiem-thu` | `Navigate` | — | — | — | — | yes · redirect |
| `/field/nghiem-thu/new` | `Navigate` | — | — | — | — | yes · redirect |
| `/field/nghiem-thu/:id` | `NghiemThuFieldAliasRedirect` | — | — | — | — | yes · alias |
| `/login` | `Navigate` | — | — | — | — | yes · redirect |
| `/*` | `SimpleNotFoundPage` | — | — | — | — | yes · not-found |
