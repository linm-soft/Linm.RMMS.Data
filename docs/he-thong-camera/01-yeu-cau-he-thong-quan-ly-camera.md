# Tài liệu 1 — Yêu cầu module Camera của RMMS

> Module Camera của RMMS · Ngày lập: 14/12/2026 · Bản nháp 1, chờ rà soát
> Căn cứ chính: Dự thảo báo cáo triển khai thử nghiệm RMMS của Khu Quản lý đường bộ II (14/12/2026).
> Tài liệu đi cùng: Tài liệu 2 — Camera AI cảnh báo mực nước.

## 1. Mục đích và vị trí của tài liệu

Camera là một module riêng của RMMS: có dịch vụ, giao diện và kho mã riêng, phát triển theo chuẩn của RMMS và tích hợp vào RMMS. Người dùng vào module Camera từ menu RMMS, bằng tài khoản RMMS, và thấy dữ liệu theo đúng phạm vi tuyến của mình.

RMMS hiện chỉ chạy thử nghiệm một số phần. Phần camera từ nay phát triển chi tiết theo tài liệu này. Những gì bản thử nghiệm đã làm về camera chỉ dùng để tham khảo cách làm; khi khác tài liệu này thì theo tài liệu này.

Tài liệu định nghĩa những gì module Camera phải làm, để đội phát triển phân tích, thiết kế và thực hiện. Mỗi yêu cầu có mã, mức ưu tiên và căn cứ.

Module gồm hai phần:

- **Phần 1 — Quản lý thiết bị:** hồ sơ camera và trạm, kết nối qua API của hãng, cấu hình, theo dõi tình trạng, bảo mật thiết bị.
- **Phần 2 — Khai thác hình ảnh và dữ liệu:** xem trực tiếp, xem lại, sự kiện và đếm xe, bản đồ và tường hình, camera hành trình, cảnh báo, báo cáo.

Phần AI nhận diện mực nước nằm ở Tài liệu 2. Trạm mực nước dùng lại toàn bộ Phần 1 và các chức năng xem hình, cảnh báo của Phần 2.

Thiết bị trọng tâm là camera Hikvision, vì hãng có API tích hợp công khai (ISAPI, SDK, ISUP, ONVIF).

## 2. Căn cứ từ dự thảo báo cáo Khu II

Dự thảo không có mục riêng về camera. Bảng dưới gom mọi ý trong dự thảo có liên quan và chỉ ra nhóm yêu cầu đáp ứng.

| Mã | Nội dung trong dự thảo | Vị trí | Nhóm yêu cầu |
|---|---|---|---|
| DT-01 | «Hiển thị dữ liệu camera» là một phân hệ được triển khai toàn diện trên đoạn thí điểm | I.2 | Toàn bộ Phần 2 |
| DT-02 | CT.01 Km479+300 – Km513+100 «có hệ thống ITS» do VIDIFI vận hành | I.2, bảng | B, N; câu hỏi Q1 |
| DT-03 | Đường Hồ Chí Minh nhánh Đông Km765+900 – Km805+800 «chưa có camera» | I.2, bảng | H (camera hành trình) |
| DT-04 | Hỗ trợ ghi hình liên tục, kết hợp camera hành trình; đánh dấu nhanh một chạm hoặc bằng giọng nói; hoàn thiện thông tin sau tại vị trí dừng an toàn | IV.2 | H |
| DT-05 | Thao tác trên cao tốc khi xe chạy tiềm ẩn mất an toàn; người lái không thao tác điện thoại | III.2, IV | H |
| DT-06 | Nhiều đoạn mất sóng, sóng yếu; cần làm việc ngoại tuyến, đồng bộ sau nhưng giữ đúng thời điểm phát sinh | III.2, IV.2 | F, H, mục 6.2 |
| DT-07 | Tự nhận đúng lý trình từ tọa độ; hiển thị đúng vị trí trên bản đồ | III.2, IV.2 | A, G, H |
| DT-08 | Dashboard 04 cấp (Cục → Khu → Văn phòng → Đơn vị), xem từ tổng thể xuống chi tiết, có «số liệu đếm xe» | IV.3 | L, N |
| DT-09 | Phân quyền hiển thị đúng phạm vi tuyến được giao; có cấp Tổ, Đội | III.2, IV.1 | M |
| DT-10 | Thông báo đẩy khi phát sinh sự cố mới, khi quá hạn | III.2, IV.1 | K |
| DT-11 | Xuất báo cáo tổng hợp Excel/PDF theo đơn vị, tuyến, lý trình, khoảng thời gian | III.2, IV.3 | L |
| DT-12 | Dữ liệu điện tử cần in, xuất được để lưu trữ, tiến tới thay sổ giấy | IV.4 | E, L, M |
| DT-13 | Ứng dụng chậm, treo, báo mất kết nối | III.2 | Mục 6.1 |
| DT-14 | Liên thông dữ liệu theo trục Tuần đường → Hạt trưởng → Tuần kiểm → Lãnh đạo Văn phòng | III.2, IV.1 | N |

Ý «kết nối camera điện thoại chưa ổn định, không tải được ảnh chụp dọc» trong dự thảo nói về máy ảnh của điện thoại trong ứng dụng RMMS. Việc đó thuộc ứng dụng RMMS trên điện thoại, nằm ngoài module Camera.

## 3. Người dùng và phạm vi dữ liệu

| Vai trò | Cấp | Việc chính |
|---|---|---|
| Trực ban điều hành | Cục, Khu, Văn phòng QLĐB | Xem tường hình, bản đồ; xử lý cảnh báo; chuyển sự cố |
| Lãnh đạo | Cục, Khu, Văn phòng QLĐB | Xem số liệu tổng hợp, báo cáo |
| Kỹ thuật thiết bị | Khu, Văn phòng, đơn vị bảo trì | Khai báo, kết nối, cấu hình, theo dõi tình trạng |
| Hạt trưởng, tuần kiểm | Đơn vị QL, BDTX | Xem camera trên tuyến mình quản lý |
| Tuần đường | Hiện trường | Ghi hình hành trình; xem camera gần vị trí |
| Quản trị | Đơn vị phát triển | Tài khoản, quyền, khóa API, nhật ký |

Dữ liệu chia theo bốn cấp: Cục ĐBVN → Khu QLĐB → Văn phòng QLĐB → Đơn vị QL, BDTX (có Tổ, Đội). Người dùng chỉ thấy camera và dữ liệu của tuyến, đoạn được giao.

## 4. Thiết bị và kênh API Hikvision

### 4.1. Loại thiết bị phải quản lý được

| Loại | Ví dụ model | Ghi chú |
|---|---|---|
| Camera đếm xe, đọc biển số | iDS-TCM403-BI(G)/G; iDS-TCM403-GIR (có radar) | Camera tự nhận diện, gửi sự kiện từng lượt xe |
| Camera quay quét | DS-2DF6C632IWG1-ELW(B) | Điều khiển quay, zoom; ba luồng hình |
| Camera cố định thông thường | Dòng DS-2CD | Xem hình, chụp ảnh; dùng cho trạm mực nước |
| Đầu ghi tại trạm | Chưa chọn | Ghi liên tục, giữ hình tại trạm |
| Thiết bị ghi hình trên xe | Chưa chọn | Câu hỏi Q4 |
| Camera ITS sẵn có của đơn vị khác | Chưa rõ hãng | Câu hỏi Q1 |

### 4.2. Kênh API

| Kênh | Dùng cho | Điều kiện mạng |
|---|---|---|
| ISAPI (HTTP, xác thực Digest) | Thông tin và cấu hình thiết bị, ảnh chụp, tìm và tải đoạn ghi, quay quét, camera đẩy sự kiện về máy chủ | Gọi vào camera: phải tới được cổng HTTP. Camera đẩy ra: chỉ cần camera ra được Internet |
| Device Network SDK | Đăng nhập, chụp ảnh, nhận sự kiện biển số | Phải tới được cổng SDK (8000) |
| RTSP | Luồng hình trực tiếp và xem lại | Trung tâm kéo: cần IP tĩnh hoặc NAT. Trạm đẩy: chỉ cần ra Internet |
| ISUP | Thiết bị tự đăng ký về trung tâm qua 4G, không cần IP tĩnh | Cần bộ SDK ISUP từ chương trình đối tác của hãng |
| ONVIF Profile S/T/G | Dò tìm, luồng hình; camera hãng khác | Như ISAPI |
| HikCentral OpenAPI | Lấy camera, luồng hình, sự kiện từ một nền tảng HikCentral có sẵn | Đơn vị vận hành phải có HikCentral và giấy phép OpenAPI |

### 4.3. Nguyên tắc

- **N1.** Ưu tiên ISAPI. SDK chỉ dùng khi hiện trường chỉ mở cổng SDK.
- **N2.** Trạm dùng 4G không có IP tĩnh: mọi kết nối đi từ trạm ra. Trung tâm không gọi ngược vào trạm.
- **N3.** Trước khi dùng một chức năng, hệ thống hỏi thiết bị có hỗ trợ không (`/ISAPI/System/capabilities` và các `…/capabilities` theo nhóm). Không hỗ trợ thì ẩn chức năng.
- **N4.** Mọi đường dẫn ISAPI trong tài liệu là tên theo tài liệu tích hợp của hãng. Đội phát triển phải gọi thử trên đúng model và firmware, lưu mẫu phản hồi, rồi mới chốt thiết kế.
- **N5.** Phần riêng của Hikvision nằm sau một lớp giao tiếp chung, để thêm hãng khác qua ONVIF mà không sửa nghiệp vụ.

## 5. Yêu cầu chức năng

Ưu tiên: **P1** phải có ở bản đầu; **P2** cho triển khai rộng; **P3** mở rộng.
Căn cứ: **DT-xx** theo bảng mục 2; **HIK** khả năng của thiết bị và API hãng; **KT** yêu cầu kỹ thuật để hệ thống vận hành được; **Chuẩn RMMS** theo mục 11.

## PHẦN 1 — QUẢN LÝ THIẾT BỊ

### A. Hồ sơ camera và trạm

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| A-01 | Khai báo camera: mã, tên, loại, model, số serial, firmware, địa chỉ kết nối, tuyến, lý trình, tọa độ lắp đặt, hướng nhìn | P1 | DT-01 |
| A-02 | Gắn camera vào cây Cục → Khu → Văn phòng → Đơn vị → Tổ, Đội | P1 | DT-08, DT-09 |
| A-03 | Nhập tọa độ thì hệ thống đề xuất tuyến và lý trình; nhập lý trình thì đề xuất tọa độ. Người dùng xác nhận | P1 | DT-07 |
| A-04 | Khai báo trạm: một trạm gồm nhiều camera, đầu ghi, đường truyền, nguồn điện | P1 | KT |
| A-05 | Danh mục model: cổng mặc định, kênh ưu tiên, khả năng (đọc biển, radar, quay quét, số luồng) | P1 | HIK |
| A-06 | Thử kết nối thành công thì tự điền model, serial, firmware từ thiết bị (`/ISAPI/System/deviceInfo`) | P1 | HIK |
| A-07 | Trạng thái vòng đời: đang lắp, vận hành, bảo trì, ngừng. Camera ngừng không tính vào tỷ lệ hoạt động | P2 | KT |
| A-08 | Nhập, xuất danh sách camera bằng Excel | P2 | DT-11 |
| A-09 | Mỗi camera có mã tài sản để đối chiếu với sổ tài sản trên RMMS | P2 | DT-14 |

### B. Kết nối và cấu hình qua API

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| B-01 | Thử kết nối trước khi lưu; báo rõ loại lỗi: sai mật khẩu, cổng đóng, sai loại cổng, hết thời gian chờ | P1 | HIK |
| B-02 | Xem ảnh hiện trường ngay sau khi kết nối thành công | P1 | DT-01 |
| B-03 | Đọc cấu hình hiện tại của thiết bị: giờ và NTP, mã hóa từng luồng, địa chỉ nhận sự kiện | P2 | HIK |
| B-04 | Ghi địa chỉ nhận sự kiện lên camera từ hệ thống (`PUT /ISAPI/Event/notification/httpHosts`). Áp dụng khi trung tâm tới được camera | P2 | HIK |
| B-05 | So cấu hình thiết bị với chuẩn dự án và cảnh báo lệch: luồng xem phải H.264, tối đa 1280×720; NTP bật; ISAPI bật | P2 | KT |
| B-06 | Đồng bộ giờ thiết bị; cảnh báo khi lệch quá 5 giây | P1 | DT-06 |
| B-07 | Hướng dẫn cấu hình tại chỗ cho trạm 4G, là nơi trung tâm không gọi vào được | P1 | DT-06 |
| B-08 | Khởi động lại thiết bị từ xa, có xác nhận và ghi nhật ký | P3 | HIK |
| B-09 | Thiết bị tự đăng ký về trung tâm bằng ISUP | P3 | HIK; Q3 |
| B-10 | Kết nối camera ITS sẵn có của đơn vị khác, qua ONVIF hoặc qua nền tảng quản lý của họ | P2 | DT-02; Q1 |

### C. Theo dõi tình trạng thiết bị

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| C-01 | Trạng thái trực tuyến hoặc mất kết nối của từng camera, kiểm tra định kỳ, có thời điểm thấy lần cuối | P1 | DT-01 |
| C-02 | Trạm 4G: suy trạng thái từ dữ liệu đến. Không có sự kiện hoặc tín hiệu quá ngưỡng đặt theo từng camera thì chuyển «nghi mất kết nối» | P1 | DT-06 |
| C-03 | Nhận sự kiện thiết bị tự báo: lỗi ổ lưu, mất mạng, trùng IP | P2 | HIK |
| C-04 | Tình trạng ổ lưu của camera và đầu ghi; số ngày hình đang giữ so với mức yêu cầu | P2 | HIK |
| C-05 | Lịch sử mất kết nối: bắt đầu, kết thúc, thời lượng | P2 | KT |
| C-06 | Tỷ lệ thời gian hoạt động theo camera, tuyến, đơn vị, kỳ báo cáo | P2 | DT-08 |
| C-07 | Tình trạng nguồn của trạm: có điện lưới, đang chạy pin, pin yếu | P2 | KT; Tài liệu 2 |

### D. Bảo mật thiết bị và phân quyền

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| D-01 | Mật khẩu thiết bị mã hóa khi lưu; không trả về trình duyệt. Người xem hình không cần biết mật khẩu | P1 | KT |
| D-02 | Mọi API yêu cầu đăng nhập, trừ điểm nhận dữ liệu từ thiết bị. Điểm nhận dùng khóa API gắn với địa chỉ nguồn, có giới hạn tần suất | P1 | KT |
| D-03 | Quyền tách riêng: xem danh sách, xem trực tiếp, xem lại, trích xuất, điều khiển quay quét, cấu hình thiết bị, quản trị | P1 | DT-09 |
| D-04 | Phạm vi dữ liệu theo tuyến, đoạn được giao; áp dụng cho danh sách, bản đồ, sự kiện, cảnh báo, báo cáo | P1 | DT-09 |
| D-05 | Nhật ký: ai xem camera nào, lúc nào; ai trích xuất, điều khiển, đổi cấu hình. Xuất được | P1 | DT-12 |
| D-06 | Địa chỉ luồng hình cấp cho trình duyệt có chữ ký và thời hạn | P1 | KT |
| D-07 | Camera không mở ra Internet công cộng | P1 | KT |

## PHẦN 2 — KHAI THÁC HÌNH ẢNH VÀ DỮ LIỆU

### E. Xem trực tiếp, xem lại, bằng chứng

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| E-01 | Xem trực tiếp trên trình duyệt, không cài thêm phần mềm; trễ dưới 10 giây | P1 | DT-01 |
| E-02 | Nhiều người xem cùng một camera mà không mở thêm kết nối tới camera | P1 | KT |
| E-03 | Luồng chỉ chạy khi có người xem; tự đóng khi hết người xem, để tiết kiệm dữ liệu 4G | P1 | DT-06 |
| E-04 | Trạm 4G: trạm đẩy luồng về trung tâm khi được yêu cầu | P1 | DT-06 |
| E-05 | Không có luồng hình thì chuyển sang ảnh chụp định kỳ và ghi rõ đang xem ảnh | P1 | DT-06 |
| E-06 | Xem camera trên điện thoại: danh sách theo tuyến của mình, ảnh chụp, hình trực tiếp | P2 | DT-01 |
| E-07 | Tìm đoạn ghi theo camera và khoảng thời gian (`/ISAPI/ContentMgmt/search`) | P2 | HIK; Q2 |
| E-08 | Xem lại trên trình duyệt: chọn thời điểm, tua, tạm dừng | P2 | HIK; Q2 |
| E-09 | Trích một đoạn hình tối đa 5 phút về trung tâm làm bằng chứng; có mã, người trích, thời điểm | P2 | DT-12 |
| E-10 | Bằng chứng đã gắn vào sự cố được giữ theo thời hạn của sự cố | P2 | DT-12 |
| E-11 | Điều khiển camera quay quét: quay, zoom, vị trí đặt sẵn. Một thời điểm một người điều khiển; tự nhả sau 60 giây không thao tác | P2 | HIK; Q2 |

### F. Sự kiện và đếm xe

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| F-01 | Nhận sự kiện từng lượt xe do camera gửi: thời điểm, biển số, loại xe, màu, tốc độ (model có radar), làn, ảnh toàn cảnh, ảnh biển số | P1 | DT-08 |
| F-02 | Gắn sự kiện đúng camera kể cả khi IP hoặc tên miền của camera thay đổi | P1 | KT |
| F-03 | Loại trùng khi camera gửi lặp | P1 | KT |
| F-04 | Không mất sự kiện khi mất mạng: có mạng lại thì lấy bù các lượt xe trong khoảng trống, giữ thời điểm phát sinh thật | P1 | DT-06 |
| F-05 | Lưu ảnh của từng sự kiện; thời hạn giữ đặt được | P1 | DT-12 |
| F-06 | Quy đổi loại xe của camera sang nhãn tiếng Việt thống nhất; giữ mã gốc | P1 | KT |
| F-07 | Tra cứu sự kiện theo camera, tuyến, thời gian, biển số, loại xe | P1 | DT-11 |
| F-08 | Số đếm tính sẵn theo giờ, theo loại xe, theo chiều, cho từng camera và từng mặt cắt | P1 | DT-08 |
| F-09 | Ngưỡng tốc độ đặt theo từng camera | P2 | HIK |
| F-10 | Báo cáo ghi rõ nguồn số liệu là camera. Số này không thay số đếm theo TCVN 14182:2024 và sản lượng thu phí | P1 | KT |

### G. Bản đồ và tường hình

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| G-01 | Bản đồ điểm camera theo tọa độ lắp đặt, màu theo tình trạng | P1 | DT-07 |
| G-02 | Bấm điểm camera: thông tin, lượt xe hôm nay, cảnh báo đang mở, xem trực tiếp | P1 | DT-01 |
| G-03 | Lọc theo Khu, Văn phòng, đơn vị, tuyến, đoạn lý trình | P1 | DT-08, DT-09 |
| G-04 | Tường hình: bố cục 1, 2×2, 3×3, 4×4, tự do; kéo thả; phóng toàn màn hình | P1 | DT-01 |
| G-05 | Bố cục lưu trên máy chủ theo người dùng, đặt tên được | P2 | KT |
| G-06 | Chế độ màn hình phòng trực: chạy 24/7 không đăng nhập lại, tự chuyển trang; quyền xem thu hồi được | P2 | KT |
| G-07 | Số liệu và cảnh báo cập nhật trên màn hình trong vòng 5 giây | P2 | DT-13 |

### H. Camera hành trình trên xe tuần

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| H-01 | Khai báo thiết bị ghi hình gắn với xe và đơn vị | P1 | DT-04 |
| H-02 | Ghi hình liên tục suốt ca tuần, không cần người thao tác | P1 | DT-04, DT-05 |
| H-03 | Video có tọa độ và thời gian theo từng giây, quy ra tuyến và lý trình | P1 | DT-07 |
| H-04 | Đánh dấu nhanh một chạm hoặc bằng giọng nói khi xe đang chạy | P1 | DT-04, DT-05 |
| H-05 | Sau ca hoặc tại vị trí dừng an toàn: mở hành trình trên bản đồ, kéo tới một vị trí hoặc một dấu, xem hình tại đó | P1 | DT-04 |
| H-06 | Từ một dấu hoặc một khung hình, tạo ghi nhận gửi sang RMMS, giữ thời điểm và lý trình lúc phát sinh | P1 | DT-04, DT-06 |
| H-07 | Video lưu tại thiết bị trên xe. Chỉ tải về trung tâm đoạn được đánh dấu hoặc được yêu cầu | P1 | DT-06 |
| H-08 | Mất sóng vẫn ghi và đánh dấu được; đồng bộ khi có mạng | P1 | DT-06 |
| H-09 | Gắn hành trình với ca tuần trên RMMS: cùng xe, cùng người, cùng khoảng thời gian | P2 | DT-14 |
| H-10 | Hành trình xuất được thành nhật ký điện tử: tuyến, lý trình đã đi, thời gian, các dấu | P2 | DT-12 |

### K. Cảnh báo và thông báo

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| K-01 | Cảnh báo thiết bị: mất kết nối quá ngưỡng, lỗi ổ lưu, số ngày giữ hình dưới mức, mất điện lưới, pin yếu | P1 | DT-10 |
| K-02 | Cảnh báo theo quy tắc trên sự kiện: vượt tốc (model có radar), biển số trong danh sách theo dõi | P2 | HIK |
| K-03 | Nhận cảnh báo từ thiết bị AI tại trạm, ví dụ trạm mực nước | P1 | Tài liệu 2 |
| K-04 | Thông báo đẩy tới điện thoại và chuông trên web, gửi đúng đơn vị quản lý camera | P1 | DT-10 |
| K-05 | Danh sách cảnh báo: tiếp nhận, xử lý, đóng; có người xử lý và thời điểm | P1 | DT-10 |
| K-06 | Một tình trạng kéo dài chỉ báo một lần, nhắc lại theo chu kỳ đặt được, báo khi khôi phục | P1 | KT |
| K-07 | Cảnh báo chưa có người tiếp nhận sau thời gian đặt được thì chuyển lên cấp trên | P2 | DT-10 |

### L. Báo cáo và số liệu tổng hợp

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| L-01 | Báo cáo đếm xe theo camera, mặt cắt, tuyến; theo giờ, ngày, tuần, tháng; theo loại xe và chiều | P1 | DT-08 |
| L-02 | Báo cáo tình trạng thiết bị: tỷ lệ hoạt động, số lần và thời lượng mất kết nối | P2 | DT-08 |
| L-03 | Mọi báo cáo xuất được Excel và PDF, lọc theo đơn vị, tuyến, lý trình, khoảng thời gian | P1 | DT-11 |
| L-04 | Số liệu tổng hợp 04 cấp: số camera, số đang hoạt động, lượt xe trong ngày, cảnh báo đang mở; bấm xuống từng cấp dưới | P1 | DT-08 |
| L-05 | So sánh lưu lượng cùng kỳ | P3 | DT-08 |

### N. Tích hợp vào RMMS và kết nối hệ thống khác

| Mã | Yêu cầu | Ưu tiên | Căn cứ |
|---|---|---|---|
| N-01 | Dùng danh mục tuyến, lý trình, cây đơn vị của RMMS. Module Camera không duy trì bản riêng | P1 | DT-09 |
| N-02 | Dùng tài khoản, vai trò và phạm vi tuyến của RMMS. Không có màn đăng nhập hay quản trị người dùng riêng | P1 | DT-09 |
| N-03 | Chuyển một sự kiện, một cảnh báo hoặc một dấu hành trình thành sự cố trên RMMS, kèm tuyến, lý trình, tọa độ, đơn vị, ảnh hoặc đoạn hình. Luôn có người xác nhận, hệ thống không tự lập sự cố | P1 | DT-14 |
| N-04 | Cấp số liệu đếm xe, tình trạng camera cho dashboard 04 cấp của RMMS | P1 | DT-08 |
| N-05 | Cấp cho các module khác của RMMS danh sách camera gần một vị trí trên cùng tuyến, để mở xem hiện trường từ màn sự cố hoặc điểm tuần | P2 | DT-14 |
| N-06 | Camera mất kết nối quá 24 giờ thì đề xuất sự cố hư hỏng thiết bị cho đơn vị bảo trì | P2 | DT-14 |
| N-07 | Kết nối nền tảng camera của đơn vị vận hành cao tốc khi có | P2 | DT-02; Q1 |
| N-08 | Module xuất hiện trong menu RMMS theo gói và quyền; giao diện dùng chung khung, bộ thành phần và cách hiển thị của RMMS | P1 | Chuẩn RMMS |
| N-09 | Thông báo, tệp đính kèm, giao việc dùng dịch vụ chung của nền tảng RMMS, không dựng bản riêng | P1 | Chuẩn RMMS |

## 6. Yêu cầu phi chức năng

### 6.1. Quy mô và hiệu năng

| Mã | Yêu cầu |
|---|---|
| NF-01 | Thiết kế cho 500 camera, 200 người dùng đồng thời |
| NF-02 | Nhận sự kiện: 10.000 lượt xe mỗi camera mỗi ngày; chịu đỉnh gấp 3 mức trung bình |
| NF-03 | Mở danh sách, bản đồ, báo cáo một ngày trong 2 giây |
| NF-04 | Xem đồng thời 100 luồng 720p, 2 Mb/giây mỗi luồng |
| NF-05 | Dịch vụ chạy được nhiều bản song song; một bản dừng không làm mất luồng đang xem của bản khác |

### 6.2. Mạng và chịu lỗi

| Mã | Yêu cầu |
|---|---|
| NF-06 | Đường 4G của trạm chỉ mang sự kiện, ảnh và hình xem theo yêu cầu. Hình ghi liên tục ở lại trạm |
| NF-07 | Mất mạng không mất dữ liệu: sự kiện, cảnh báo, video hành trình đều được gửi bù |
| NF-08 | Mọi bản ghi có hai thời điểm: lúc phát sinh tại thiết bị và lúc trung tâm nhận |
| NF-09 | Luồng xem dùng H.264. Luồng ghi được dùng H.265 |

### 6.3. Lưu trữ

| Loại dữ liệu | Nơi lưu | Thời hạn |
|---|---|---|
| Hình ghi liên tục | Đầu ghi tại trạm | 30 ngày |
| Video hành trình | Thiết bị trên xe | Chưa chốt (Q5) |
| Sự kiện, số đếm theo giờ | Trung tâm | Sự kiện: chưa chốt (Q5). Số đếm: lâu dài |
| Ảnh sự kiện | Trung tâm | 30 ngày, đặt được |
| Đoạn hình bằng chứng | Trung tâm | Theo sự cố |
| Nhật ký truy cập | Trung tâm | Tối thiểu 12 tháng |

### 6.4. An toàn thông tin

| Mã | Yêu cầu |
|---|---|
| NF-10 | Máy chủ và dữ liệu đặt tại Việt Nam |
| NF-11 | Thiết bị gửi dữ liệu về bằng HTTPS |
| NF-12 | Khóa API, mật khẩu, nội dung sự kiện không ghi vào log |
| NF-13 | Truy cập bảo trì thiết bị từ xa qua VPN do dự án quản lý, không mở cổng trực tiếp |
| NF-14 | Đáp ứng yêu cầu an toàn hệ thống thông tin theo cấp độ được phê duyệt cho hệ thống |

## 7. Kiến trúc tổng thể

```
HIỆN TRƯỜNG
  Camera, đầu ghi Hikvision → gửi về trung tâm bằng ISAPI, RTSP
  Thiết bị AI tại trạm → gửi về trung tâm bằng HTTPS
  Thiết bị ghi hình trên xe → gửi về trung tâm bằng HTTPS
TRUNG TÂM — MODULE CAMERA
  Dịch vụ thiết bị (Phần 1)
  Dịch vụ khai thác (Phần 2)
  Máy chủ hình: nhận luồng, phát HLS
  Kho ảnh, đoạn hình
GIAO DIỆN
  Web · Web trên điện thoại · Màn hình phòng trực
NỀN TẢNG RMMS
  Đăng nhập, quyền, menu, tuyến, đơn vị, thông báo, tệp, sự cố, dashboard
```

Module Camera có dịch vụ và cơ sở dữ liệu riêng, đứng sau lớp BFF của RMMS. Giao diện là một ứng dụng con (MFE) nạp vào khung RMMS.

Thực thể chính: trạm, camera, đầu ghi, model, tình trạng thiết bị, sự kiện, số đếm theo giờ, cảnh báo, bố cục tường hình, quyền xem của màn hình, đoạn bằng chứng, nhật ký truy cập, xe và thiết bị ghi hình, hành trình, dấu hành trình.

## 8. Ngoài phạm vi

- Xử phạt, phạt nguội.
- Điều khiển đèn tín hiệu.
- Nhận diện hư hỏng mặt đường, lấn chiếm hành lang bằng camera cố định.
- Các chức năng tuần đường, tuần kiểm, giao việc, nghiệm thu: thuộc module khác của RMMS.
- Máy ảnh của điện thoại trong ứng dụng RMMS trên điện thoại.
- Thiết kế, cung cấp phần cứng trạm.

## 9. Điểm chưa chốt

| Mã | Câu hỏi | Ai trả lời | Chặn việc gì |
|---|---|---|---|
| Q1 | Hệ thống ITS trên CT.01 dùng camera hãng nào, có nền tảng quản lý nào, VIDIFI có cho kết nối không | Văn phòng QLĐB II.3, VIDIFI | B-10, N-07 |
| Q2 | Trạm 4G: trung tâm truy cập đầu ghi và camera quay quét bằng cách nào — ISUP, VPN, hay máy tính tại trạm làm trung gian | Kiến trúc sư, đơn vị thi công | E-07, E-08, E-11, B-04 |
| Q3 | Có đăng ký chương trình đối tác Hikvision để lấy SDK ISUP không | Đơn vị phát triển | B-09 |
| Q4 | Camera hành trình: thiết bị chuyên dụng trên xe hay điện thoại gắn trên xe. Nếu thiết bị chuyên dụng thì model nào, có API không | Khu II, đơn vị phát triển | Toàn bộ nhóm H |
| Q5 | Thời hạn giữ sự kiện, ảnh sự kiện, video hành trình | Cục ĐBVN | Dung lượng máy chủ |
| Q6 | Đoạn thí điểm nào được lắp camera cố định mới, bao nhiêu điểm | Khu II | Quy mô bản đầu |
| Q7 | Kho mã của module: dịch vụ riêng và MFE riêng đặt tên gì; phần camera trong bản thử nghiệm chuyển sang hay viết lại | Đơn vị phát triển | Bắt đầu giai đoạn 1 |

## 10. Giai đoạn và tiêu chí hoàn thành

| Giai đoạn | Yêu cầu | Hoàn thành khi |
|---|---|---|
| 1 — Nền quản lý thiết bị | A-01 đến A-06, B-01, B-02, B-06, B-07, C-01, C-02, toàn bộ D, N-01, N-02, N-08 | Module mở được từ menu RMMS bằng tài khoản RMMS. Khai báo và kết nối được camera Hikvision mẫu. Tài khoản một Văn phòng chỉ thấy camera của tuyến mình. Gọi API không đăng nhập bị từ chối. Ngắt mạng camera thì trạng thái đổi trong ngưỡng đã đặt |
| 2 — Khai thác cơ bản | E-01 đến E-05, nhóm F, G-01 đến G-04, K-01, K-04 đến K-06, L-01, L-03, L-04, N-03, N-04, N-09 | Xem trực tiếp trên web. Ngắt mạng camera 30 phút rồi nối lại: số sự kiện trên hệ thống bằng số lượt xe trên camera, không trùng. Báo cáo đếm xe xuất được Excel, PDF và khớp danh sách sự kiện. Mất kết nối thì đơn vị quản lý nhận thông báo đúng một lần. Chuyển được một sự kiện thành sự cố trên RMMS |
| 3 — Camera hành trình | Nhóm H | Sau một ca tuần có đoạn mất sóng: hành trình hiện đủ trên bản đồ, mở được hình tại một lý trình bất kỳ, tạo được ghi nhận từ dấu đã đánh và giữ đúng thời điểm phát sinh. Người lái không phải thao tác khi xe chạy |
| 4 — Triển khai rộng | Các yêu cầu P2 còn lại | Xem lại được hình trong 30 ngày, trích được đoạn 5 phút, quay quét được, màn hình phòng trực chạy 24 giờ không đăng nhập lại |
| 5 — Mở rộng | Các yêu cầu P3 | Chốt khi bắt đầu |

Giai đoạn 3 không bắt đầu được khi Q4 chưa chốt. Phần xem lại và quay quét của giai đoạn 4 không bắt đầu được khi Q2 chưa chốt.

## 11. Chuẩn RMMS áp dụng cho module

| Lớp | Chuẩn phải theo |
|---|---|
| Dịch vụ | Đường dẫn API bắt đầu bằng `api/v1/`. Thời gian lưu UTC, có `ApplyUtcDateTimeConvention()`. Thực thể kế thừa `TenantEntity`; token có `company_id`. Mã tự sinh dùng `IIdCodeService`. Cấu hình log dùng khóa `Serilog`. Đổi thực thể phải có migration `Schema_*` đủ cặp tệp |
| Thư viện nền tảng | `Linm.Platform.*` lấy từ GitHub Packages, không tham chiếu trực tiếp dự án |
| BFF | Web và điện thoại gọi qua BFF của RMMS; dịch vụ Camera không mở trực tiếp ra ngoài, trừ điểm nhận dữ liệu từ thiết bị |
| Giao diện web | Ứng dụng con (MFE) trong khung RMMS. Dùng bộ thành phần chung `@linm-soft-org/linm-web-common-components` từ GitHub Packages. Nhãn lấy qua `useFormOptions()`, không viết cứng. Ô ngày giờ dùng `utcToLocalInputValue()` và `localInputToISOWithOffset()` |
| Quyền và menu | Khai báo mã quyền và menu trong hệ thống xác thực chung của nền tảng |
| Phiên bản | Đội phát triển không tự tăng số phiên bản; quy trình phát hành tự làm |
| Tài liệu | Kế hoạch đặt tại `docs/plan/{tên-tính-năng}/`; context tính năng và bảng theo dõi tính năng cập nhật cùng lúc với code |

Kho mã của module chưa chốt (Q7).

## 12. Trình tự làm một yêu cầu

| Bước | Việc | Kết quả phải có |
|---|---|---|
| 1. Phân tích | Đọc yêu cầu và căn cứ; nêu câu hỏi còn thiếu | Yêu cầu được hiểu thống nhất; danh sách câu hỏi |
| 2. Thử trên thiết bị | Với yêu cầu gọi API hãng: gọi thử trên đúng model và firmware | Mẫu yêu cầu và phản hồi thật; kết luận có hỗ trợ hay không |
| 3. Thiết kế | Thực thể, API, màn hình, quyền | Bản thiết kế có bảng việc, được duyệt |
| 4. Lập trình | Dịch vụ, giao diện, theo chuẩn mục 11 | `dotnet build` và `yarn build` đạt |
| 5. Kiểm thử | Với thiết bị thật; kiểm thử mất mạng; kiểm thử phân quyền theo đơn vị | Biên bản theo tiêu chí mục 10 |
| 6. Tài liệu | Hướng dẫn sử dụng, hướng dẫn cấu hình thiết bị | Tài liệu khớp bản đã làm |
| 7. Nghiệm thu | Chạy cùng đơn vị sử dụng trên đoạn thí điểm | Đơn vị sử dụng xác nhận |

## 13. Tài liệu tham khảo

| Tài liệu | Dùng để |
|---|---|
| Dự thảo báo cáo triển khai thử nghiệm RMMS (Khu II), 14/12/2026 | Căn cứ chính |
| Tài liệu 2 — Camera AI cảnh báo mực nước | Phần AI mực nước |
| `docs/context/features/camera-connect.md`, `gis-camera-map.md` | Tham khảo cách bản thử nghiệm đã kết nối camera, phát hình, nhận sự kiện |
| `docs/context/22-…`, `23-…`, `30-…` | Tham khảo SDK, ISAPI, cấu hình camera đẩy sự kiện, cấu hình luồng xem |
| `docs/plan/camera-security/PLAN.md` | Tham khảo cách mã hóa mật khẩu thiết bị và cấp quyền xem |
| `docs/tai-lieu/07-thiet-bi/hikvision-document-research.md` | Thông số model theo tài liệu hãng |
| Yêu cầu phần cứng QL1 58 trạm (27/10/2026) | Tham khảo dung lượng, băng thông của một trạm |
