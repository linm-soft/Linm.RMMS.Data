# Thiết kế: chế độ offline cho check-in tuần đường, tuần kiểm và ghi sự cố (phone web)

Ngày: 2026-11-28 · Trạng thái: đã duyệt để lập kế hoạch (chủ sản phẩm ra lệnh bắt đầu làm)

## 1. Mục đích

Người đi tuần thường mất sóng từng đoạn (hầm, vùng sóng yếu). Hôm nay khi mất sóng, màn check-in báo lỗi hoặc bị chặn, và các lượt đã vào hàng chờ gửi lại đều bị server từ chối. Ta muốn: mất sóng vẫn mở được form, nhập, chụp ảnh, lưu; có sóng lại thì app tự gửi; lượt nào server không nhận thì hiện rõ lý do để người dùng sửa.

Nguyên tắc đã chốt với chủ sản phẩm: **offline chỉ cần form làm việc được; mọi kiểm tra nghiệp vụ để server làm lúc đồng bộ.**

## 2. Phạm vi

### Trong phạm vi

| Màn | File | Ghi chú |
|---|---|---|
| Check-in tuần đường | `Linm.Web.RMMS.Mobile/src/pages/WebRmmsMobileA/CheckInSheet.tsx` | route `/tuan-duong/diem-tuan`, `/tuan-duong/:sessionId/diem-tuan` |
| Check-in tuần kiểm | cùng file (phân biệt bằng `inspectRoute`) | route `/tuan-kiem/:sessionId/diem-tuan`; cần thêm lối vào khi chưa có ca |
| Ghi sự cố / vấn đề | `src/pages/WebRmmsIncident/IncidentCreatePage.tsx` | trong code "sự cố" và "vấn đề" là một thực thể `Incident`, mã `VD-…` |

Kèm theo: hàng chờ offline, màn hàng chờ, lưu mã nguồn app trên máy (shell), và thay đổi BE cần cho việc gửi lại.

### Ngoài phạm vi (non-goals)

- Bản đồ offline. Offline chỉ hiện dòng "Offline – not available".
- Tự dò tuyến và Km theo GPS khi offline (cần server tính). Người dùng nhập tay.
- Phiếu phát hiện của tuần kiểm (`FindingFormPage`). *Quyết định của người viết, chưa hỏi chủ sản phẩm; nếu cần thì là một đợt sau, dùng lại hàng chờ này.*
- Các màn danh sách, chi tiết, sổ, báo cáo. Offline chúng vẫn báo lỗi như hiện nay.
- Mở app lần đầu tiên trên một máy khi không có mạng.
- App native iOS/Android.

### Điều phải tránh (anti-goals)

- Mất một lượt đã lưu, trong bất kỳ tình huống nào (tải lại trang, đăng xuất, cập nhật bản mới, lỗi đồng bộ).
- Một lượt bị ghi hai lần trên server do gửi lại.
- Lượt lỗi nằm im trong hàng chờ mà người dùng không biết.
- App tự tải lại trang khi người dùng đang nhập form.

## 3. Hiện trạng liên quan

- Hàng chờ đã có ở `src/services/offlineQueue/` (localStorage, khoá `linm.offline.queue.v1`). `OfflineQueueItem` **không lưu `chainageKm` / `chainageLabel`**, trong khi server bắt buộc `ChainageKm`, nên lượt gửi lại bị 422. Gửi lại chỉ bằng nút tay ở `src/pages/WebRmmsOffline/OfflineQueuePage.tsx`; lượt lỗi không có lý do.
- `isNetworkFail` / `isLikelyOffline` chỉ đúng khi `navigator.onLine === false`. Lỗi `ApiConnectionError` của `apiClient` (gói common), lỗi "Load failed" của iOS và request treo không được coi là mất mạng. `apiClient` không có timeout.
- Ảnh có hàng chờ riêng ở `src/services/photoGeo/uploadQueue.ts` (IndexedDB `linm-rmms-photo-upload`), tự đẩy khi có mạng. Kết quả (`attachmentId`) chỉ phát qua sự kiện trong bộ nhớ, và nút Lưu bị khoá khi ảnh còn chờ.
- Không có cache cho dữ liệu GET. Hồ sơ quyền chỉ nằm trong bộ nhớ; tải lại trang offline thì `camCheckInAccess` trả `block`.
- Tuần đường tự mở ca khi lưu (`src/services/patrol/ensureRoadSession.ts`). Tuần kiểm phải mở ca trước ở `OpenInspectPage.tsx` (nhập từ Km, đến Km, khung giờ, ghi chú) và bị chặn nếu chưa có ca.
- Form sự cố chặn lưu khi offline, và bắt phải có ca đang mở ở phía client dù server không nhận mã ca. Hàng chờ kiểu `incident` hiện chỉ để xem, không gửi được.
- Server (`PatrolSessionService.cs`): lượt check-in bắt buộc thuộc một ca (id trên URL); `CreatedAt` là giờ server; không có khoá chống trùng; mã ca do server sinh; mở ca bị từ chối nếu khung giờ ca đã hết theo giờ server. Request mở ca đã có cờ `OfflineQueued`.
- Shell `d:\MFE-CORE\Linm.Web.Root`: `public/sw.js` cố ý không chặn fetch, không cache. `src/index.ejs` xoá toàn bộ Cache Storage khi service worker kích hoạt hoặc đổi build, và tự tải lại trang khi gặp lỗi "Failed to fetch" chưa bắt.
- Bản đồ (`VnClipMap` trong `RouteCaptureControl`) tải thư viện từ CDN; `RouteCaptureControl` không nhận `onError`, nên lỗi là màn trắng im lặng.

## 4. Các cách đã cân nhắc

1. **Sửa ngay trên form và hàng chờ đang có.** Ít việc, chỉ đụng repo mobile và BE. Điểm yếu: trình duyệt tự tải lại tab giữa hầm thì app trắng màn.
2. **Cách 1 cộng lưu mã nguồn app trên máy ở shell.** Chịu được tải lại trang offline. Đổi lại phải sửa cơ chế cập nhật bản mới của shell, và người dùng có thể chạy bản cũ một thời gian.
3. **Màn check-in offline riêng, tối giản.** Dễ kiểm soát nhưng thành hai form song song, trái luật cấm nhân bản màn (GAP-WEB-MOB-EDIT-03).

**Đã chọn: cách 2.** Chủ sản phẩm chấp nhận rủi ro chạy bản cũ, với điều kiện có sóng thì tự đồng bộ và tự lấy bản mới, và cache dùng được offline tối thiểu 24 giờ.

## 5. Thiết kế

### 5.1 Nhận biết mất sóng

Một module dùng chung trong repo mobile (thay cho các đoạn `navigator.onLine` rải rác), cho biết ba trạng thái: `online`, `offline`, và người dùng đọc được qua một hook.

- Chuyển sang `offline` khi `navigator.onLine` là false, hoặc một request lỗi kết nối, hoặc quá thời hạn.
- Lỗi kết nối gồm: `ApiConnectionError`, `TypeError` kiểu "Failed to fetch" / "Load failed" / "NetworkError", và request bị huỷ do quá hạn.
- Thời hạn cho request lưu: 10 giây. Các GET nạp form: 6 giây; quá hạn thì form chạy theo nhánh offline thay vì chờ.
- Trở lại `online` khi có sự kiện `online` của trình duyệt hoặc một lần dò `/health` thành công (dò lại mỗi 30 giây khi đang offline).
- `apiClient` thuộc gói common (chỉ lấy từ registry, luật Top 15 số 10). Thời hạn bọc ở phía repo mobile, không sửa gói common trong đợt này.

### 5.2 Dữ liệu nhớ trên máy cho form

Chỉ nhớ đủ để form mở và điền sẵn; không cache chính sách, điểm kế hoạch, danh sách cột Km, quyền.

| Dữ liệu | Ghi lúc nào | Dùng cho |
|---|---|---|
| Tuyến, Km và nhãn lý trình của lượt check-in gần nhất, theo từng loại tuần | Sau mỗi lần lưu (kể cả lưu vào hàng chờ) | Điền sẵn tuyến; gợi ý Km |
| Danh sách tuyến đã dùng gần đây (tối đa 10) cộng đoạn tuyến được giao | Sau mỗi lần lưu; khi tải hồ sơ thành công | Ô chọn tuyến lúc offline |
| Ca đang mở: id, tuyến, loại tuần | Khi tải ca thành công, khi mở ca | Biết có ca để gắn; không có vẫn cho lưu |
| Người tuần: `userName`, `assigneeCode`, tên | Khi `GET /patrol/actors` thành công | Mở ca lúc đồng bộ; người phụ trách của sự cố |
| Loại tài sản và checklist theo loại (form sự cố) | Khi tải thành công | Màn chọn tài sản và checklist lúc offline |

- Lưu bằng `setSecureItem` như hàng chờ hiện tại, khoá riêng, gắn theo người dùng (id trong token).
- Không hết hạn theo giờ: giữ đến khi có bản mới ghi đè, tức luôn dùng được ít nhất 24 giờ sau lần có mạng cuối.
- Thông tin người dùng đọc từ token đang có. Token hết hạn lúc offline không chặn form.

### 5.3 Form khi offline

Áp dụng cho cả ba màn:

- Vào màn không bị chặn bởi quyền hay ca khi các API đó không gọi được. Có token là được vào.
- Khối bản đồ thay bằng dòng "Offline – not available". Khi online mà bản đồ tải lỗi cũng hiện dòng này thay cho màn trắng (`RouteCaptureControl` cần nhận lỗi từ `VnClipMap`).
- GPS vẫn lấy từ máy. Không có GPS vẫn cho lưu check-in (toạ độ 0,0 = không có vị trí, server đã chấp nhận).
- Ảnh chụp vào hàng chờ ảnh; ảnh còn chờ **không** khoá nút Lưu khi offline.
- Chỉ giữ các kiểm tra không cần mạng và tránh chắc chắn bị server từ chối: ô bắt buộc còn trống (tuyến, Km, thời tiết, có/không sự cố; với sự cố: mô tả và ít nhất một ảnh). Mọi kiểm tra khác bỏ qua. *Quyết định của người viết: chủ sản phẩm nói "không cần validate", người viết hiểu là các kiểm tra cần server.*
- Lưu → vào hàng chờ kèm giờ thực tế → màn "Đã lưu, chờ đồng bộ".
- Khi online mà lưu lỗi kết nối hoặc quá hạn, cũng vào hàng chờ như trên.

Riêng từng màn:

- **Check-in tuần đường:** tuyến điền sẵn theo lượt gần nhất, đổi được trong danh sách tuyến đã nhớ. Km nhập tay. Không gọi mở ca lúc lưu; việc đó dời sang lúc đồng bộ.
- **Check-in tuần kiểm:** như tuần đường. Bỏ chặn "Mở ca trước khi vào màn này" khi offline, và nút check-in ở `InspectHubPage` không bị tắt khi offline và chưa có ca. Cần một route check-in không có `sessionId` cho tuần kiểm, tương tự route nháp của tuần đường.
- **Ghi sự cố:** bỏ chặn "Mất sóng" và bỏ yêu cầu có ca ở phía client. Thay bản nháp chỉ-để-xem hiện nay bằng một mục gửi lại được. Các ô khi offline (*quyết định của người viết*):
  - Vẫn bắt buộc, nhập tay: tuyến và cột Km (Km cuối nếu là sự cố trên đoạn), mô tả, ít nhất một ảnh, kết quả xử lý nếu đã xử lý tại chỗ.
  - Không bắt buộc: GPS (không có thì gửi `hasGps: false`, không gửi toạ độ), checklist.
  - Loại tài sản: chọn từ danh sách đã nhớ hoặc "Chưa xác định".
  - Người phụ trách: lấy từ dữ liệu đã nhớ; chưa từng nhớ thì vẫn cho lưu, bộ đồng bộ tải `GET /patrol/actors` rồi điền trước khi gửi.

Phác thảo màn check-in khi offline:

```
┌──────────────────────────────────┐
│ ← Điểm tuần          ● Offline   │
├──────────────────────────────────┤
│ Bản đồ                           │
│   Offline – not available        │
│                                  │
│ Tuyến      [ QL1A            ▾ ] │  ← theo lượt gần nhất
│ Cột KM     [ 123 ] + [ 400 ] m   │  ← nhập tay
│ Thời tiết  (Nắng) (Mưa) (Không)  │
│ Sự cố      (Có) (Không)          │
│ Nội dung   [                   ] │
│ Ảnh        [▣ chờ] [▣ chờ] [+]   │
├──────────────────────────────────┤
│        [ Lưu (chờ đồng bộ) ]     │
└──────────────────────────────────┘
```

### 5.4 Hàng chờ (phiên bản 2)

Giữ kho hiện tại (localStorage qua `setSecureItem`), nâng cấu trúc và khoá mới; hàng chờ gắn theo người dùng.

Mỗi mục có:

- `clientId`: UUID sinh trên máy, dùng làm mã chống trùng khi gửi.
- `kind`: `checkIn` hoặc `incident`.
- `capturedAt`: giờ thực tế lúc lưu (ISO, kèm múi giờ).
- `patrolType` và `sessionId` (có thể trống khi chưa mở ca).
- `body`: **toàn bộ** nội dung gửi, gồm cả `chainageKm`, `chainageLabel`. Lưu nguyên body thay vì chép từng trường, để không sót trường như hiện nay.
- Ảnh: danh sách id ảnh còn chờ trên máy và danh sách `attachmentId` đã có.
- `status`: `pending` · `syncing` · `failed`.
- `lastError`: mã HTTP, thông báo của server, thời điểm; `attempts`.

Chuyển đổi dữ liệu cũ: mục `checkIn` của v1 thiếu Km chuyển sang `failed` với lý do "Thiếu cột Km — mở để bổ sung". Mục `incident` chỉ-để-xem của v1 giữ lại dưới dạng nháp cũ, chỉ cho xoá.

Hàng chờ ảnh phải **lưu bền** ánh xạ "id ảnh trên máy → `attachmentId`" sau khi tải xong, để bộ đồng bộ đọc được cả khi form đã đóng hoặc trang đã tải lại.

### 5.5 Đồng bộ

**Khi nào chạy:** có sự kiện online, trạng thái mạng trở lại `online`, lúc shell mount, ngay sau khi thêm mục lúc đang online, và khi bấm nút "Đồng bộ". Chỉ một lượt chạy tại một thời điểm.

**Thứ tự:** mục cũ trước. Với mỗi mục:

1. Tải các ảnh còn chờ của mục, lấy `attachmentId`, ghi vào body.
2. Check-in: xác định ca.
   - Mục có `sessionId` → dùng ca đó.
   - Không có → tìm ca đang mở của người dùng, cùng tuyến, cùng loại tuần; có thì gắn.
   - Vẫn không có → **tự mở ca** với cờ `offlineQueued: true`, giờ bắt đầu là `capturedAt` của mục sớm nhất cùng tuyến:
     - Tuần đường: như `ensureRoadPatrolSession` hiện nay.
     - Tuần kiểm: từ Km và đến Km là Km nhỏ nhất và lớn nhất của các mục đang chờ cùng tuyến; khung giờ là ca mặc định chứa `capturedAt`; ghi chú đánh dấu "mở tự động khi đồng bộ offline". *Quyết định của người viết dựa trên câu "tuần đường / tuần kiểm xử lý tương tự nhau"; chủ sản phẩm cần xác nhận.*
   - Ca vừa xác định được ghi lại vào các mục còn chờ cùng tuyến và loại.
3. Gửi: `POST /patrol/sessions/{id}/check-ins` hoặc `POST /incident/incidents`, kèm `clientRequestId` và giờ thực tế. Sự cố gửi xong thì gửi tiếp `image-marks` như hiện nay.

**Kết quả từng mục:**

| Kết quả | Xử lý |
|---|---|
| 2xx | Xoá khỏi hàng chờ |
| Lỗi kết nối / quá hạn | Dừng lượt chạy, mục giữ `pending`, thử lại ở lần kích hoạt sau |
| 401 | Dừng lượt chạy, giữ `pending`, báo cần đăng nhập lại |
| 4xx khác, 5xx | Mục thành `failed`, ghi thông báo của server; chạy tiếp mục sau |

Mục `failed` không tự gửi lại; chỉ gửi lại khi người dùng sửa hoặc bấm gửi lại.

Sau mỗi lượt tự chạy có thay đổi, hiện một toast: "Đã đồng bộ 3 · 1 lỗi". Phiếu nhận `POST integration/sync/offline-batch` giữ như cũ.

### 5.6 Màn hàng chờ và báo lỗi

`OfflineQueuePage` chia hai nhóm, nhóm lỗi ở trên:

```
┌──────────────────────────────────┐
│ ← Chờ đồng bộ         [Đồng bộ]  │
├──────────────────────────────────┤
│ CẦN XỬ LÝ (1)                    │
│ ┌──────────────────────────────┐ │
│ │ ⚠ Điểm tuần · QL1A Km123+400 │ │
│ │ 09:42 hôm nay                │ │
│ │ Lỗi: Ca đã ký                │ │
│ │ [Sửa và gửi lại]   [Xoá]     │ │
│ └──────────────────────────────┘ │
│ ĐANG CHỜ (2)                     │
│ │ Điểm tuần · QL1A Km125+000   │ │
│ │ Sự cố · QL1A Km124 · 2 ảnh   │ │
└──────────────────────────────────┘
```

- "Sửa và gửi lại" mở lại đúng form, điền sẵn từ mục; lưu thì thay mục cũ (giữ `clientId` và `capturedAt`).
- "Gửi vào ca khác" hiện với lượt check-in bị từ chối vì lý do thuộc về ca chứ không thuộc form (ca đã ký, ca không còn hoặc không ghi được). Nó xoá `sessionId` của mục rồi gửi lại, để bộ đồng bộ tìm hoặc mở ca khác theo 5.5. *Quyết định của người viết.*
- "Xoá" phải qua xác nhận. Đây là cách duy nhất một mục rời hàng chờ mà chưa lên server.
- Huy hiệu ở `PatrolHubPage`, `InspectHubPage`, `MeTabPage`, `FieldHubPage`: số đang chờ, và một dấu đỏ riêng khi có mục lỗi.
- Nhãn mới lấy qua `useFormOptions` / lookup, không viết cứng tiếng Việt (luật Top 15 số 9). Lớp phủ và toast tuân `phone-desktop-site.md`.

### 5.7 Thay đổi BE (`Linm.RMMS.WebService`)

Mobile BFF chuyển tiếp nguyên trạng nên chỉ sửa RMMS API.

- **Check-in** (`CreatePatrolCheckInRequest`): thêm `ClientRequestId` (Guid, tuỳ chọn) và `CapturedAt` (UTC, tuỳ chọn).
  - Trùng `ClientRequestId` trong cùng công ty → trả lại bản ghi đã tạo, không tạo mới, không tăng `CheckInCount`.
  - `CapturedAt` lưu cột riêng; `CreatedAt` vẫn là giờ server. Nơi hiển thị giờ check-in dùng `CapturedAt` nếu có.
  - Luật về `CapturedAt` xem mục 10.3.
- **Sự cố** (`CreateIncidentRequest`): thêm `ClientRequestId`, chống trùng như trên. `RequestedAt` đã nhận giờ từ client.
- **Mở ca** (`POST /patrol/sessions`): thêm `ClientRequestId`, chống trùng như trên. Khi `OfflineQueued = true`, `PatrolShiftRules.ValidateForCreate` không từ chối khung giờ ca đã hết.
- Đổi entity → migration `Schema_*` đủ cặp `.cs` + `.Designer.cs` (luật số 6); thời gian lưu UTC (luật số 3).
- Không đổi luật nghiệp vụ nào khác. Lượt vi phạm (ca đã ký, sai tuyến, thiếu ảnh…) vẫn bị 422 và hiện ở màn hàng chờ.

### 5.8 Lưu mã nguồn app trên máy (shell `d:\MFE-CORE\Linm.Web.Root`)

Mục tiêu: trang bị tải lại lúc offline vẫn lên được và mở được ba form trên.

- `public/sw.js` bắt đầu chặn GET:
  - Điều hướng trang: lấy mạng trước, quá 4 giây hoặc lỗi thì trả bản đã lưu.
  - File tĩnh có hash (bundle của shell và các MFE): lấy bản đã lưu trước, chưa có thì lấy mạng rồi lưu.
  - Manifest MFE / import map: lấy mạng trước, lỗi thì trả bản đã lưu.
  - Không chặn API, không chặn POST, không chặn tile bản đồ và CDN bản đồ.
  - Khi mạng lỗi mà không có bản lưu, trả nguyên lỗi thật, không tự chế phản hồi. Đây là điều kiện để không lặp lại sự cố "Failed to fetch" lúc deploy đã ghi trong chú thích của `sw.js`.
- **Nạp trước:** khi shell mobile mount lúc online, tải sẵn các chunk của ba form và màn hàng chờ để chúng nằm trong cache trước khi vào hầm.
- **Phạm vi bật:** shell dùng chung cho nhiều sản phẩm, nên việc cache bật theo cấu hình (danh sách tiền tố đường dẫn do app khai báo, ví dụ `/m`), không viết tên sản phẩm vào shell (luật số 14).
- **Sửa hai cơ chế trong `src/index.ejs`:**
  - Không tự tải lại trang vì lỗi "Failed to fetch" khi đang offline.
  - Không xoá toàn bộ Cache Storage khi service worker kích hoạt. Chỉ xoá cache của bản cũ sau khi bản mới đã lưu đủ, và không xoá gì khi offline.
- **Cập nhật bản mới:** có sóng thì kiểm tra và tải bản mới ngầm. Bản mới áp dụng ở lần mở app kế tiếp hoặc khi người dùng về màn hub; không tự tải lại khi đang ở form.
- **Thời hạn:** không xoá cache theo giờ; bản đã lưu dùng được cho đến khi bản mới thay, tức ít nhất 24 giờ sau lần có mạng cuối.

## 6. Ràng buộc

- Luật Top 15 của workspace: số 3, 6, 9, 10, 14 đã nêu ở trên; số 8 (`useEffect` + `setTimeout(fn,0)` + `clearTimeout`) cho các effect mới; số 15 (không tự tách nhánh, worktree; commit đúng phạm vi).
- Sửa màn có sẵn theo `/edit-web-mobile`: không nhân bản form, cập nhật ghi chú trong `specs/web-rmms-offline/`.
- Gói `@linm-soft-org/linm-web-common-components` không sửa trong đợt này.
- Hàng chờ và dữ liệu nhớ nằm trên máy người dùng: không lưu token, không lưu dữ liệu ngoài những gì form đã có.

## 7. Thứ tự làm đề xuất

1. BE: mã chống trùng, giờ thực tế, nới luật mở ca offline.
2. Mobile: nhận biết mất sóng, hàng chờ v2, bộ đồng bộ, màn hàng chờ.
3. Mobile: nhánh offline của ba form, dữ liệu nhớ cho form, dòng thay bản đồ.
4. Shell: lưu mã nguồn app, sửa cơ chế tải lại và xoá cache.

Bước 1–3 đã đủ để dùng được khi tab không bị tải lại; bước 4 hoàn tất yêu cầu.

## 8. Kiểm chứng

Kịch bản phải chạy được trên app thật (dùng `/web-ai-debug`, Playwright bật/tắt mạng):

1. Đang có ca, tắt mạng, check-in tuần đường có ảnh → vào hàng chờ; bật mạng → tự lên server, đúng Km, giờ là giờ lúc lưu.
2. Chưa có ca, tắt mạng, check-in tuần đường và tuần kiểm → bật mạng → ca được tự mở, các lượt gắn đúng ca.
3. Tắt mạng, ghi sự cố có ảnh → bật mạng → sự cố được tạo kèm ảnh.
4. Mạng "treo" (request không trả về) → sau 10 giây lượt vào hàng chờ, không báo lỗi.
5. Gửi lại một mục hai lần (giả lập mất phản hồi) → server chỉ có một bản ghi.
6. Mục bị server từ chối → nằm ở "Cần xử lý" với đúng thông báo của server; sửa và gửi lại thành công.
7. Tắt mạng, tải lại trang ở màn check-in → app lên, form mở, lượt đã lưu còn nguyên.
8. Deploy bản mới khi người dùng đang ở form → không bị tải lại; lần mở sau chạy bản mới.
9. Hàng chờ v1 có sẵn mục thiếu Km → sau nâng cấp hiện ở "Cần xử lý".

Kèm unit test cho hàng chờ v2, chuyển đổi v1, và bảng kết quả của bộ đồng bộ.

## 9. Để người làm quyết định

- Cấu trúc file và tên module trong repo mobile; có tách `CheckInSheet.tsx` (1330 dòng) khi thêm nhánh offline hay không.
- Cách bọc thời hạn request và cách dò `/health`.
- Tên khoá lưu trữ, tên cột, tên migration, kiểu index chống trùng.
- Cách khai báo danh sách tiền tố bật cache ở shell và cách đặt tên cache theo phiên bản.
- Cách chọn "ca mặc định chứa `capturedAt`" cho tuần kiểm, theo nguồn khung giờ mà `OpenInspectPage` đang dùng.
- Câu chữ cụ thể của các nhãn và toast, trong khuôn khổ các luật nhãn.

## 10. Ba quyết định bổ sung

Chủ sản phẩm đã được trình ba phương án cho mỗi mục và ra lệnh bắt đầu làm mà không chọn khác; dưới đây là phương án người viết đề xuất, coi như đã nhận.

### 10.1 Hết hạn đăng nhập khi sóng chập chờn

Bộ chặn fetch của shell (`Linm.Web.Root/src/libs/auth/authFetchInterceptor.ts`, `authTokenRefresh.ts`, là bản sao của gói common) hiện bắt mọi 401: làm mới token lỗi vì bất kỳ lý do gì, kể cả lỗi mạng, là xoá token và chuyển sang trang đăng nhập.

- Sửa ở **gói common** rồi cập nhật shell: lỗi mạng hoặc quá hạn khi làm mới token không bị coi là hết hạn đăng nhập, không xoá token, không chuyển trang. Chỉ khi server thật sự từ chối làm mới mới chuyển trang đăng nhập như hiện nay.
- Việc này thêm một bản phát hành gói common vào phạm vi, làm trước bước shell. Tuân luật số 10: sửa common xong hỏi commit, đợi bản trên registry, không chép tay sang shell hay MFE.
- Hàng chờ gắn theo người dùng nên đăng nhập lại không làm mất mục nào.

### 10.2 Ca tự mở lúc đồng bộ

- Ngày kế hoạch, khung giờ và ngày sổ của ca tự mở (`OfflineQueued = true`) tính theo ngày của `capturedAt`, không theo giờ server lúc đồng bộ.
- Một lượt chỉ gắn vào ca có cùng ngày với `capturedAt` của nó. Không có thì mở ca riêng cho ngày đó.
- Ca tự mở cho ngày đã qua được **server tạo ra ở trạng thái "Hoàn thành" luôn** và không bật tự kết ca; các lượt check-in gửi sau vẫn gắn vào được. App không phải tự đóng ca này. *Sửa khi làm BE (2026-11-28): bản đầu để app đóng ca sau lượt cuối, nhưng ca ngày cũ còn mở sẽ làm bản đồ nhảy sang tuyến hôm qua, chặn mở ca mới cùng tuyến, và bị job tự kết ca đóng kèm ghi chú sai.*
- Ca tự mở cho hôm nay để mở; người dùng đi tiếp và tự kết thúc như thường.
- Với ca mở offline, server tự tính ngày kế hoạch từ giờ bắt đầu thực tế và bỏ qua ngày app gửi, để ngày, khung giờ và ngày sổ không lệch nhau.
- Luật "một ca đang mở cho mỗi người, tuyến, loại tuần" giữ nguyên với ca của hôm nay; ca tự mở cho ngày đã qua không vi phạm vì không bao giờ ở trạng thái đang tuần.

### 10.3 Chống tạo check-in giả qua đường đồng bộ

Không chặn tuyệt đối được trên web; mục tiêu là bản ghi giả bị giới hạn, bị đánh dấu và người quản lý thấy được. Bản ghi nghi vấn **vẫn được nhận và mang nhãn**, không bị từ chối, trừ hai luật cứng về giờ dưới đây.

- Không có API riêng cho offline: cùng endpoint, token, quyền và phạm vi như check-in thường.
- Lưu cờ "ghi offline", giờ máy khai (`CapturedAt`) và giờ server nhận (`CreatedAt`).
- Luật cứng về giờ (thay quyết định ở 5.7): `CapturedAt` ở tương lai thì ghi bằng giờ server; `CapturedAt` trước giờ bắt đầu ca thì trả 422.
- Đánh dấu nghi vấn kèm lý do khi:
  - độ trễ giữa giờ khai và giờ nhận quá 24 giờ;
  - tốc độ suy ra từ lượt trước (khoảng cách chia thời gian) vô lý;
  - toạ độ lệch xa tuyến đã khai (dùng khoảng cách server đã tính);
  - giờ chụp ảnh lệch xa giờ khai, hoặc ảnh trùng với ảnh đã dùng.
- Lượt offline bắt buộc có ít nhất một ảnh chụp trong app. Toạ độ không bắt buộc (trong hầm không có GPS).
- Giới hạn số lượt offline mỗi ca và mỗi lần đồng bộ; vượt thì trả 422.
- Màn của người quản lý hiện nhãn "offline" và "nghi vấn", lọc được. Màn cụ thể và các ngưỡng (tốc độ, khoảng lệch, số lượt) để người làm đề xuất, đặt trong cấu hình.

## 11. Điều cần kiểm tra khi bắt đầu

- Shell `Linm.Web.Root` có đúng là nơi phục vụ `/m` trên môi trường thật, và các bundle MFE cùng origin hay khác origin với shell.
- Cấu hình đang chạy của `RequirePlanPointMatch` và `RequireRouteMatch`: nếu bật, nhiều lượt offline sẽ bị từ chối lúc đồng bộ.
- `GET /patrol/sessions?status=active` trong form sự cố có trả cả ca tuần kiểm hay không.
- Dịch vụ file phía web-bff có giới hạn thời gian giữa `init` và `commit` ảnh hay không.
