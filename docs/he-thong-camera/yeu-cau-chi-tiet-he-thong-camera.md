# Yêu cầu chi tiết — Hệ thống camera trên RMMS (trọng tâm Hikvision)

> Ngày lập: 14/12/2026 · Trạng thái: bản nháp 1, chờ rà soát
> Phạm vi: phần mềm quản lý camera trên RMMS, ưu tiên thiết bị Hikvision có API tích hợp.
> Cột «Hiện trạng» lấy theo tài liệu context của dự án (mục 13), chưa đối chiếu lại từng dòng với code.

## 1. Mục đích

Tài liệu này gom yêu cầu cho hệ thống camera của RMMS vào một chỗ, để nhóm phân tích, thiết kế và lập trình dùng chung. Mỗi yêu cầu có mã, mức ưu tiên, hiện trạng và nguồn.

Hệ thống phải làm được ba việc:

1. Quản lý camera như một tài sản trên tuyến: hồ sơ, vị trí, đơn vị quản lý, tình trạng hoạt động.
2. Khai thác camera: xem trực tiếp, xem lại, nhận sự kiện, đếm xe, trích bằng chứng.
3. Đưa dữ liệu camera vào nghiệp vụ RMMS: sự cố, tuần đường, tuần kiểm, báo cáo các cấp.

## 2. Căn cứ

### 2.1. Báo cáo thử nghiệm của Khu Quản lý đường bộ II (dự thảo 14/12/2026)

Báo cáo không có mục riêng về camera, nhưng có năm điểm liên quan trực tiếp:

| Nội dung trong báo cáo | Hệ quả cho hệ thống camera |
|---|---|
| «Hiển thị dữ liệu camera» là một phân hệ được thí điểm toàn diện | Camera thuộc phạm vi nghiệm thu thử nghiệm, không phải phần mở rộng |
| CT.01 Km479+300 – Km513+100 «có hệ thống ITS» (VIDIFI) | Phải kết nối được camera ITS đã có sẵn trên cao tốc. Hãng và model chưa rõ (mục 9, Q1) |
| Đường Hồ Chí Minh nhánh Đông Km765+900 – Km805+800 «chưa có camera» | Đoạn không có camera cố định cần nguồn hình khác: camera hành trình trên xe tuần |
| Kiến nghị «ghi hình liên tục (kết hợp camera hành trình)» để hoàn thiện thông tin tại vị trí dừng an toàn | Yêu cầu nhóm K (camera hành trình) |
| Kiến nghị dashboard 04 cấp có «số liệu đếm xe»; thông báo đẩy khi có sự cố; phân quyền đúng phạm vi tuyến; xuất Excel/PDF | Yêu cầu nhóm L, I, M |

Báo cáo cũng nêu sóng yếu, mất sóng trên các đoạn miền núi. Mọi luồng dữ liệu từ hiện trường phải chịu được mất kết nối (mục 6.2).

### 2.2. Tài liệu RMMS đã có

| Tài liệu | Nội dung dùng lại |
|---|---|
| Thuyết minh chức năng phần mềm camera (10 hạng mục) | Phạm vi chức năng đã cam kết với khách |
| Trả lời yêu cầu QL.5 (07/10/2026) | Ranh giới việc AI trên camera làm và việc người làm; 04 camera mỗi nút; sự kiện truyền qua 4G |
| Yêu cầu phần cứng QL1 58 trạm (27/10/2026) | Mô hình trạm: 1 camera đếm + 1 camera quay quét; giữ hình 30 ngày tại trạm; dung lượng, băng thông |
| Context `camera-connect`, `gis-camera-map`, plan `camera-security` | Phần đã làm xong và các gap còn mở |

### 2.3. Thiết bị Hikvision trong phạm vi

| Vai trò | Model | Khả năng theo tài liệu hãng |
|---|---|---|
| Camera đếm, đọc biển số (đã chọn cho QL1, QL.5) | iDS-TCM403-BI(G)/G | Sự kiện ANPR: biển số, 9 loại xe, màu ban ngày, ảnh. Tới 3 làn, 5–120 km/h. Bản /G có LTE và GPS. Không radar. Không có sự kiện hướng, đổi làn, ngược chiều, vượt tốc, ùn, dừng |
| Camera đọc biển có radar (đang chạy lab) | iDS-TCM403-GIR | Như trên, thêm radar 77 GHz đo tốc độ tới 120 km/h, sai số ±2 km/h |
| Camera quay quét (QL1) | DS-2DF6C632IWG1-ELW(B) | 6 MP, điều khiển quay/zoom, ba luồng hình |
| Camera phát hiện quay đầu (chưa chốt) | Dòng checkpoint iDS-TCV…-HI / HER | Sự kiện U-Turn chỉ ở chế độ E-Police |
| Đầu ghi tại trạm | Chưa chọn model | Ghi liên tục 30 ngày, ổ 8 TB mỗi trạm |
| Camera hành trình xe tuần | Chưa chọn model | Mục 9, Q4 |

Cả hai model TCM403 hỗ trợ ISAPI, SDK, ISUP và ONVIF Profile S/G/T/M.

## 3. Người dùng

| Vai trò | Cấp | Việc chính với camera |
|---|---|---|
| Trực ban điều hành | Cục, Khu, Văn phòng QLĐB | Xem tường hình, bản đồ, xử lý cảnh báo, lập sự cố |
| Lãnh đạo | Cục, Khu, Văn phòng QLĐB | Xem dashboard, báo cáo đếm xe, tỷ lệ camera hoạt động |
| Kỹ thuật ITS | Khu, Văn phòng, đơn vị bảo trì | Khai báo, thử kết nối, cấu hình thiết bị, theo dõi sức khỏe |
| Hạt trưởng, tuần kiểm | Đơn vị QL, BDTX | Xem camera trên tuyến mình quản lý, nhận việc từ sự cố camera |
| Tuần đường | Hiện trường | Xem camera gần vị trí; ghi hình hành trình |
| Quản trị hệ thống | Đơn vị phát triển | API key, phân quyền, nhật ký |

Dữ liệu hiển thị theo bốn cấp: Cục ĐBVN → Khu QLĐB → Văn phòng QLĐB → Đơn vị QL, BDTX. Người dùng chỉ thấy camera thuộc tuyến, đoạn được giao.

## 4. Các kênh API Hikvision và nguyên tắc dùng

| Kênh | Dùng cho | Điều kiện mạng | Hiện trạng trên RMMS |
|---|---|---|---|
| ISAPI (HTTP, xác thực Digest) | Thông tin thiết bị, cấu hình, ảnh chụp, tìm và tải đoạn ghi, quay quét, đẩy sự kiện (HTTP Listening) | Gọi tới camera: cần tới được cổng HTTP. Camera đẩy sự kiện: chỉ cần camera ra được Internet | Đã dùng: `deviceInfo`, ảnh chụp, nhận sự kiện đẩy |
| Device Network SDK (HCNetSDK) | Đăng nhập, chụp ảnh, nhận sự kiện biển số qua callback | Cần tới được cổng SDK (8000) | Đã dùng: đăng nhập, chụp JPEG. Chưa nhận sự kiện qua SDK |
| RTSP | Luồng hình trực tiếp và xem lại | Trung tâm kéo: cần IP tĩnh hoặc NAT. Trạm đẩy: chỉ cần ra Internet | Đã dùng cả kéo và đẩy, phát lại bằng HLS |
| ISUP | Camera, đầu ghi tự đăng ký về trung tâm qua NAT, 4G | Chỉ cần thiết bị ra Internet. Cần bộ SDK ISUP từ chương trình đối tác TPP | Chưa làm |
| ONVIF Profile S/T/G | Dò tìm thiết bị, luồng hình, camera hãng khác | Như ISAPI | Chưa có client |
| HikCentral Professional OpenAPI | Lấy danh sách camera, luồng xem, sự kiện từ một nền tảng HikCentral có sẵn | Cần đơn vị vận hành có HikCentral và giấy phép OpenAPI | Chưa làm, chỉ cần khi Q1 trả lời là có |

Nguyên tắc:

- **N1.** Ưu tiên ISAPI cho quản lý và sự kiện. SDK chỉ dùng khi hiện trường chỉ mở cổng SDK.
- **N2.** Trạm dùng 4G không có IP tĩnh: mọi kết nối đi từ trạm ra. Sự kiện đẩy bằng ISAPI HTTP Listening, hình đẩy bằng RTSP publish. Trung tâm không gọi ngược vào trạm.
- **N3.** Trước khi dùng một chức năng ISAPI, hệ thống đọc khả năng của thiết bị (`/ISAPI/System/capabilities` và các `…/capabilities` theo nhóm). Thiết bị không hỗ trợ thì ẩn chức năng, không báo lỗi.
- **N4.** Đường dẫn ISAPI ghi trong tài liệu này là tên theo tài liệu tích hợp của hãng. Các đường dẫn chưa dùng trên RMMS phải thử trên đúng firmware trước khi chốt thiết kế.
- **N5.** Chức năng riêng của Hikvision nằm sau một lớp giao tiếp chung, để sau này thêm hãng khác qua ONVIF mà không sửa nghiệp vụ.

## 5. Yêu cầu chức năng

Ưu tiên: **P1** cần cho giai đoạn thử nghiệm; **P2** cần cho triển khai rộng; **P3** mở rộng.
Hiện trạng: **Có** / **Một phần** / **Chưa**.

### A. Danh mục và hồ sơ camera

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| A-01 | Khai báo camera: mã, tên, model, số serial, firmware, địa chỉ kết nối, tuyến, lý trình, tọa độ lắp đặt, hướng nhìn (chiều đi/về, làn chính/lối mở) | P1 | Một phần: chưa có serial, firmware, hướng nhìn |
| A-02 | Gắn camera vào cây tổ chức Khu → Văn phòng → Đơn vị, dùng để lọc và phân quyền | P1 | Chưa: mới có tuyến và lý trình |
| A-03 | Khai báo trạm (tủ): một trạm gồm nhiều camera, một đầu ghi, một đường truyền. Camera, đầu ghi thuộc trạm | P2 | Chưa |
| A-04 | Mỗi camera vận hành ứng với đúng một bản ghi tài sản loại ITS trên sổ tài sản; sự kiện thừa kế tuyến, lý trình, đơn vị từ bản ghi này | P2 | Chưa liên kết |
| A-05 | Danh mục model: cổng mặc định, kênh ưu tiên, danh sách khả năng (ANPR, radar, quay quét, số luồng) | P1 | Một phần: có 2 model TCM403, chưa có camera quay quét, đầu ghi, dòng TCV |
| A-06 | Nhập, xuất danh sách camera bằng Excel | P2 | Chưa |
| A-07 | Tự điền model, serial, firmware từ thiết bị khi thử kết nối thành công (`/ISAPI/System/deviceInfo`) | P1 | Chưa: đã gọi được nhưng chưa lưu |
| A-08 | Trạng thái vòng đời: đang lắp, vận hành, bảo trì, ngừng. Camera ngừng không tính vào tỷ lệ hoạt động | P2 | Chưa |

### B. Kết nối và cấu hình thiết bị qua API

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| B-01 | Thử kết nối trước khi lưu, tự chọn SDK hoặc ISAPI theo model; báo rõ lỗi: sai mật khẩu, cổng đóng, sai loại cổng | P1 | Có |
| B-02 | Xem ảnh hiện trường ngay sau khi lưu | P1 | Có |
| B-03 | Đọc và hiển thị cấu hình hiện tại của thiết bị: giờ và NTP, mã hóa từng luồng, địa chỉ nhận sự kiện | P2 | Chưa |
| B-04 | Ghi địa chỉ nhận sự kiện lên camera từ RMMS (`PUT /ISAPI/Event/notification/httpHosts`), thay cho việc kỹ thuật chép tay vào giao diện camera. Chỉ áp dụng khi trung tâm tới được cổng HTTP của camera | P2 | Chưa: đang chép tay |
| B-05 | Kiểm tra cấu hình theo chuẩn dự án và cảnh báo lệch: luồng phụ phải H.264, tối đa 1280×720; NTP đã bật; ISAPI đã bật | P2 | Chưa |
| B-06 | Đồng bộ giờ thiết bị với máy chủ; cảnh báo khi lệch quá 5 giây | P2 | Chưa |
| B-07 | Khởi động lại thiết bị từ xa, có xác nhận và ghi nhật ký | P3 | Chưa |
| B-08 | Hướng dẫn cấu hình tại chỗ cho trường hợp trung tâm không gọi được vào camera (trạm 4G) | P1 | Có |
| B-09 | Thiết bị tự đăng ký về trung tâm bằng ISUP, không cần IP tĩnh, không cần máy nhúng trung gian | P3 | Chưa, phụ thuộc Q3 |

### C. Giám sát tình trạng thiết bị

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| C-01 | Trạng thái trực tuyến/mất kết nối của từng camera, cập nhật định kỳ, có thời điểm thấy lần cuối | P1 | Một phần: có cờ trực tuyến, chưa có kiểm tra định kỳ độc lập |
| C-02 | Với trạm 4G, suy ra trạng thái từ dữ liệu đến: sự kiện gần nhất và luồng đẩy gần nhất. Không có sự kiện quá ngưỡng đặt theo từng camera thì chuyển «nghi mất kết nối» | P1 | Chưa |
| C-03 | Nhận và hiển thị sự kiện cơ bản thiết bị tự báo: lỗi ổ lưu, mất mạng, trùng IP, lỗi bộ phát hiện xe | P2 | Chưa |
| C-04 | Tình trạng ổ lưu của camera và đầu ghi: dung lượng, còn trống, lỗi; số ngày hình đang giữ so với mức 30 ngày | P2 | Chưa |
| C-05 | Lịch sử mất kết nối theo camera: bắt đầu, kết thúc, thời lượng | P2 | Chưa |
| C-06 | Tỷ lệ thời gian hoạt động theo camera, tuyến, đơn vị, kỳ báo cáo | P2 | Chưa |
| C-07 | Chỉ số tín hiệu của luồng hình: tốc độ bit, thời điểm nhận khung gần nhất | P3 | Chưa: giao diện đang dùng số giả lập |

### D. Xem trực tiếp

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| D-01 | Xem trực tiếp trên trình duyệt không cài thêm phần mềm; trễ dưới 10 giây | P1 | Có (HLS) |
| D-02 | Nhiều người xem cùng một camera mà không mở thêm kết nối tới camera | P1 | Có |
| D-03 | Luồng tự đóng khi không còn người xem, để tiết kiệm dữ liệu 4G | P1 | Có |
| D-04 | Trạm 4G không IP tĩnh: trạm đẩy luồng về trung tâm | P1 | Có ở mức lab |
| D-05 | Luồng chỉ đẩy khi có người bấm xem: trung tâm ra lệnh, trạm bắt đầu đẩy. Hiện tại trạm đẩy liên tục | P2 | Chưa |
| D-06 | Không có luồng hình thì tự chuyển sang ảnh chụp định kỳ, có ghi rõ đang xem ảnh | P1 | Có |
| D-07 | Camera quay quét dùng luồng thứ ba cho xem trực tiếp vì luồng phụ chỉ tới 704×576 | P2 | Chưa |
| D-08 | Xem camera trên điện thoại (web mobile): danh sách camera theo tuyến của mình, ảnh chụp, sự kiện gần nhất | P2 | Chưa: màn «Xem camera giám sát» chưa mở |
| D-09 | Địa chỉ luồng cấp cho trình duyệt có chữ ký và thời hạn; không chứa mật khẩu camera | P1 | Chưa |

### E. Ghi hình, xem lại, trích bằng chứng

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| E-01 | Hình ghi liên tục 24 giờ, giữ 30 ngày tại đầu ghi của trạm | P1 | Thuộc phần cứng; phần mềm chưa có chức năng nào |
| E-02 | Tìm đoạn ghi theo camera và khoảng thời gian (ISAPI `ContentMgmt/search`) | P2 | Chưa |
| E-03 | Xem lại trên trình duyệt: chọn thời điểm, tua, tạm dừng | P2 | Chưa |
| E-04 | Từ một sự kiện, mở xem lại đúng thời điểm đó, lùi 10 giây | P2 | Chưa |
| E-05 | Trích một đoạn hình tối đa 5 phút về trung tâm làm bằng chứng, gắn vào sự cố; lưu trên dịch vụ tệp của RMMS | P2 | Chưa |
| E-06 | Lưu ảnh của từng sự kiện: ảnh toàn cảnh và ảnh cắt biển số. Thời hạn giữ đặt được, mặc định 30 ngày | P1 | Chưa: sự kiện đã lưu nhưng ảnh chưa lưu |
| E-07 | Bằng chứng đã gắn vào sự cố được giữ theo thời hạn của sự cố, không bị xóa theo thời hạn chung | P2 | Chưa |
| E-08 | Khi mất mạng, camera ghi vào thẻ nhớ và bù đoạn thiếu lên đầu ghi khi có mạng lại | P2 | Cấu hình thiết bị, cần kiểm tra khi nghiệm thu trạm |

Trạm 4G không cho trung tâm gọi vào, nên E-02 đến E-05 cần chốt cách truy cập đầu ghi (Q2).

### F. Sự kiện và đếm xe

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| F-01 | Nhận sự kiện ANPR do camera đẩy về: thời điểm, biển số, loại xe, màu, tốc độ (model có radar), làn, ảnh | P1 | Có, trừ ảnh và làn |
| F-02 | Xác thực nguồn gửi bằng khóa API và địa chỉ nguồn; giới hạn tần suất | P1 | Có |
| F-03 | Gắn sự kiện đúng camera kể cả khi IP hoặc tên miền của camera thay đổi | P1 | Có |
| F-04 | Loại trùng khi camera gửi lặp một sự kiện | P1 | Chưa: đã có kế hoạch |
| F-05 | Không mất sự kiện khi mất mạng: sau khi có mạng lại, lấy bù các lượt xe trong khoảng trống (`/ISAPI/Traffic/channels/{n}/vehicleDetect/plates` hoặc cơ chế gửi bù của camera). Sự kiện bù giữ thời điểm phát sinh thật | P1 | Chưa |
| F-06 | Quy đổi 9 loại xe của camera sang nhãn tiếng Việt thống nhất; giữ nguyên mã gốc của camera | P1 | Có |
| F-07 | Tra cứu sự kiện theo camera, tuyến, khoảng thời gian, biển số, loại xe; phân trang | P1 | Một phần: chưa tìm theo biển số và tuyến |
| F-08 | Tổng hợp lượt xe theo giờ, ngày, loại xe, chiều, cho từng camera và từng mặt cắt. Tính sẵn theo giờ để báo cáo không phải quét bảng sự kiện | P1 | Chưa: đang đếm trực tiếp trên bảng sự kiện |
| F-09 | Đếm mặt cắt làn chính và đếm lối mở là hai số riêng, không cộng lẫn | P2 | Chưa |
| F-10 | Ngưỡng tốc độ đặt theo từng camera, thay cho mức cố định 60 km/h | P2 | Chưa |
| F-11 | Nhận sự kiện biển số qua SDK cho hiện trường chỉ mở cổng SDK | P3 | Chưa |
| F-12 | Nhận sự kiện quay đầu của dòng camera checkpoint | P3 | Chưa, phụ thuộc việc chốt model |
| F-13 | Số liệu camera không thay số đếm theo TCVN 14182:2024 và không thay sản lượng trạm thu phí. Báo cáo ghi rõ nguồn là camera | P1 | Quy định trình bày |

### G. Bản đồ và giám sát tập trung

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| G-01 | Bản đồ điểm camera theo tọa độ lắp đặt, màu theo tình trạng | P1 | Có |
| G-02 | Bấm điểm camera: thông tin, lượt xe hôm nay, xe vượt tốc, xem trực tiếp | P1 | Có |
| G-03 | Tường hình: bố cục 1, 2×2, 3×2, tự do; kéo thả; phóng toàn màn hình | P1 | Có |
| G-04 | Bố cục tường hình lưu trên máy chủ theo người dùng, đặt tên được, dùng được trên máy khác | P2 | Chưa: đang lưu trên trình duyệt |
| G-05 | Bố cục 3×3 và 4×4; tự chuyển trang theo chu kỳ cho màn hình phòng trực | P2 | Chưa |
| G-06 | Lọc camera theo Khu, Văn phòng, đơn vị, tuyến, đoạn lý trình | P1 | Chưa |
| G-07 | Chế độ màn hình phòng trực chạy 24/7 không cần đăng nhập lại; quyền xem thu hồi được | P2 | Chưa: đã có thiết kế |
| G-08 | Lượt xe và cảnh báo cập nhật trên màn hình trong vòng 5 giây, không cần tải lại | P2 | Chưa: đang hỏi lại mỗi 15 giây |
| G-09 | Hiển thị camera trên bản đồ tuần đường và bản đồ tài sản dưới dạng một lớp bật tắt được | P2 | Chưa |

### H. Điều khiển camera quay quét

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| H-01 | Quay, nghiêng, zoom từ giao diện xem trực tiếp (ISAPI `PTZCtrl`) | P2 | Chưa |
| H-02 | Gọi vị trí đặt sẵn; lưu vị trí đặt sẵn với tên theo hướng nhìn | P2 | Chưa |
| H-03 | Một thời điểm chỉ một người điều khiển; người khác thấy ai đang giữ quyền; tự nhả sau 60 giây không thao tác | P2 | Chưa |
| H-04 | Quyền điều khiển tách khỏi quyền xem | P2 | Chưa |
| H-05 | Ghi nhật ký mọi lệnh điều khiển | P2 | Chưa |

Trạm 4G không cho trung tâm gọi vào, nên nhóm H phụ thuộc Q2.

### I. Cảnh báo và thông báo

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| I-01 | Cảnh báo khi camera mất kết nối quá ngưỡng, khi ổ lưu lỗi, khi số ngày giữ hình dưới 30 | P1 | Chưa |
| I-02 | Cảnh báo theo quy tắc trên sự kiện: vượt tốc (model có radar), biển số trong danh sách theo dõi | P2 | Chưa |
| I-03 | Thông báo đẩy tới điện thoại và chuông trên web cho đúng đơn vị quản lý camera, dùng dịch vụ thông báo chung của nền tảng | P1 | Chưa |
| I-04 | Danh sách cảnh báo: tiếp nhận, xử lý, đóng; có người xử lý và thời điểm | P2 | Chưa |
| I-05 | Không gửi lặp: một tình trạng kéo dài chỉ báo một lần, báo lại khi khôi phục | P1 | Chưa |

### J. Liên thông nghiệp vụ RMMS

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| J-01 | Từ một sự kiện hoặc một khung hình, trực ban lập sự cố: tự điền tuyến, lý trình, tọa độ, đơn vị từ camera; đính ảnh hoặc đoạn hình | P1 | Chưa |
| J-02 | Sự cố lập từ camera đi theo luồng giao việc hiện có, tới đúng Hạt, Tổ, Đội | P1 | Chưa |
| J-03 | Hệ thống không tự lập sự cố. Mọi sự cố từ camera phải có người xác nhận | P1 | Nguyên tắc đã chốt |
| J-04 | Tại màn chi tiết sự cố hoặc điểm tuần, hiện camera gần nhất trên cùng tuyến trong phạm vi đặt được (mặc định 2 km) để xem hiện trường | P2 | Chưa |
| J-05 | Camera mất kết nối quá 24 giờ thì đề xuất lập sự cố hư hỏng thiết bị cho đơn vị bảo trì | P2 | Chưa |
| J-06 | Đối chiếu biển số với dữ liệu đăng kiểm; đề xuất lỗi vượt tốc, quá tải; người vận hành xác nhận | P3 | Chưa, cần nguồn dữ liệu đăng kiểm |
| J-07 | Hệ thống không phục vụ xử phạt. Đầu ra là cảnh báo và bằng chứng cho vận hành | — | Đã chốt với khách |

### K. Camera hành trình trên xe tuần

Nhóm này đáp ứng kiến nghị của Khu II: ghi hình liên tục khi xe chạy, hoàn thiện thông tin sau tại vị trí dừng an toàn.

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| K-01 | Khai báo camera hành trình gắn với xe và đơn vị; gắn với ca tuần đang mở | P2 | Chưa |
| K-02 | Video hành trình có tọa độ và thời gian theo từng giây, quy ra lý trình | P2 | Chưa |
| K-03 | Sau ca tuần, người dùng mở lại hành trình trên bản đồ, kéo tới một vị trí và xem hình tại đó | P2 | Chưa |
| K-04 | Đánh dấu nhanh một chạm khi xe đang chạy; sau đó mở dấu, xem hình và lập điểm tuần hoặc sự cố, giữ thời điểm phát sinh thật | P2 | Chưa |
| K-05 | Video ghi tại thiết bị trên xe; chỉ tải về trung tâm đoạn được đánh dấu hoặc được yêu cầu | P2 | Chưa |
| K-06 | Hoạt động khi mất sóng: ghi tại chỗ, đồng bộ khi có mạng | P2 | Chưa |
| K-07 | Đoạn hình đã tải về có thể gửi sang chức năng nhận diện hư hỏng mặt đường, biển báo | P3 | Một phần: đã có nhận diện từ ảnh, video chọn tay trên điện thoại |

### L. Báo cáo và dashboard

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| L-01 | Báo cáo đếm xe theo camera, mặt cắt, tuyến; theo giờ, ngày, tuần, tháng; theo loại xe và chiều | P1 | Một phần |
| L-02 | Báo cáo tình trạng thiết bị: tỷ lệ hoạt động, số lần và thời lượng mất kết nối, camera không có sự kiện | P2 | Chưa |
| L-03 | Xuất Excel và PDF cho mọi báo cáo, theo đơn vị, tuyến, lý trình, khoảng thời gian | P1 | Chưa |
| L-04 | Thẻ số liệu camera trên dashboard 04 cấp: số camera, số đang hoạt động, lượt xe trong ngày; bấm xuống từng cấp dưới | P1 | Chưa |
| L-05 | So sánh lưu lượng cùng kỳ: ngày với ngày, tuần với tuần | P3 | Chưa |

### M. Phân quyền và nhật ký

| Mã | Yêu cầu | Ưu tiên | Hiện trạng |
|---|---|---|---|
| M-01 | Mọi API camera yêu cầu đăng nhập, trừ điểm nhận sự kiện từ camera (dùng khóa API) | P1 | Chưa đủ: bộ điều khiển camera còn thiếu kiểm tra đăng nhập |
| M-02 | Quyền tách riêng: xem danh sách, xem trực tiếp, xem lại, trích xuất, điều khiển quay quét, cấu hình thiết bị, quản trị | P1 | Một phần: mới có nhóm quyền xem |
| M-03 | Phạm vi dữ liệu theo tuyến, đoạn được giao cho đơn vị; áp dụng cho danh sách, bản đồ, sự kiện, báo cáo | P1 | Chưa |
| M-04 | Nhật ký: ai xem camera nào, lúc nào; ai trích xuất, điều khiển, đổi cấu hình | P2 | Chưa |
| M-05 | Mật khẩu thiết bị mã hóa khi lưu; không trả về trình duyệt; người xem không cần biết mật khẩu | P1 | Có (đợt S1) |

## 6. Yêu cầu phi chức năng

### 6.1. Quy mô và hiệu năng

| Mã | Yêu cầu |
|---|---|
| NF-01 | Quy mô thiết kế: 116 camera QL1 (58 trạm), 14 nút QL.5 (tới 56 camera), cộng camera ITS sẵn có trên cao tốc. Thiết kế cho 500 camera |
| NF-02 | Nhận sự kiện: một camera đếm khoảng 10.000 lượt xe mỗi ngày; 58 trạm khoảng 580.000 sự kiện mỗi ngày. Chịu được đỉnh 3 lần mức trung bình |
| NF-03 | Giới hạn tần suất nhận sự kiện hiện là 120 lượt/phút cho một khóa API. Cấp khóa riêng theo trạm hoặc nâng mức, để một khóa dùng chung không chặn sự kiện giờ cao điểm |
| NF-04 | Bảng sự kiện chia theo tháng; truy vấn danh sách một ngày của một camera trả về dưới 2 giây |
| NF-05 | Xem trực tiếp đồng thời: 116 luồng 720p, 2 Mb/giây mỗi luồng, tổng khoảng 232 Mb/giây tại máy chủ hình |
| NF-06 | Dịch vụ hiện chỉ chạy đúng một bản vì số người xem lưu trong bộ nhớ. Triển khai rộng phải chạy được nhiều bản |

### 6.2. Mạng và chịu lỗi

| Mã | Yêu cầu |
|---|---|
| NF-07 | Đường 4G của trạm (10–30 Mb/giây) chỉ mang sự kiện và hình xem theo yêu cầu. Hình ghi liên tục ở lại trạm |
| NF-08 | Mất mạng không mất dữ liệu: sự kiện được bù (F-05), hình ghi được bù (E-08), video hành trình đồng bộ sau (K-06) |
| NF-09 | Mọi bản ghi giữ thời điểm phát sinh tại thiết bị, tách khỏi thời điểm trung tâm nhận. Thiết bị bắt buộc bật NTP |
| NF-10 | Luồng xem trực tiếp dùng H.264 để trình duyệt phát được. Luồng ghi được dùng H.265 |

### 6.3. Lưu trữ

| Loại dữ liệu | Nơi lưu | Thời hạn | Ước lượng |
|---|---|---|---|
| Hình ghi liên tục | Đầu ghi tại trạm | 30 ngày | 3,9 TB mỗi trạm; ổ 8 TB |
| Sự kiện (chữ) | Cơ sở dữ liệu trung tâm | Chưa chốt (Q5) | Nhỏ |
| Ảnh sự kiện | Dịch vụ tệp trung tâm | 30 ngày, đặt được | Khoảng 400 KB mỗi ảnh; khoảng 7 TB cho 58 camera |
| Đoạn hình bằng chứng | Dịch vụ tệp trung tâm | Theo sự cố | Theo số lần trích |
| Số tổng hợp theo giờ | Cơ sở dữ liệu trung tâm | Lâu dài | Nhỏ |

### 6.4. An toàn thông tin

| Mã | Yêu cầu |
|---|---|
| NF-11 | Camera không mở ra Internet công cộng. Đường đi: mạng nội bộ tủ → máy nhúng hoặc đầu ghi → 4G → trung tâm |
| NF-12 | Sự kiện gửi về bằng HTTPS ở môi trường chính thức |
| NF-13 | Khóa API nhận sự kiện gắn với địa chỉ nguồn; tắt, bật được. Khóa và nội dung sự kiện không ghi vào log |
| NF-14 | Tài khoản đẩy luồng hình của trạm phải khác tài khoản lab và đổi trước khi mở cổng nhận luồng ra Internet |
| NF-15 | Máy chủ và dữ liệu đặt tại Việt Nam |
| NF-16 | Đáp ứng an toàn hệ thống thông tin cấp độ 2 cho phần lưu mật khẩu thiết bị và nhật ký truy cập |

## 7. Kiến trúc và dữ liệu

```
Camera / đầu ghi Hikvision (trạm)
   │  ISAPI đẩy sự kiện (HTTPS)        │  RTSP đẩy hình (TCP)
   ▼                                   ▼
Dịch vụ Camera RMMS  ◄──────────►  Máy chủ hình (MediaMTX → HLS)
   │  kho mật khẩu, bộ nối Hikvision, sự kiện, cảnh báo
   ▼
BFF  ──►  Web: danh sách camera · bản đồ camera · tường hình · báo cáo
     ──►  Web mobile: xem camera · camera hành trình
   │
   ▼
Nghiệp vụ RMMS: sự cố · giao việc · sổ tài sản · thông báo · dịch vụ tệp
```

Thực thể đã có: `CameraDevice`, `CameraEvent`.
Thực thể cần thêm: trạm, đầu ghi, tình trạng thiết bị theo thời gian, số đếm theo giờ, cảnh báo, bố cục tường hình, quyền xem cấp cho màn hình, đoạn hình bằng chứng, nhật ký truy cập, vị trí đặt sẵn của camera quay quét, hành trình video của xe tuần.

Dịch vụ Camera tách khỏi dịch vụ RMMS chính (đợt S3 của kế hoạch bảo mật). Đường dẫn API phía web giữ nguyên `api/v1/cameras`.

## 8. Ngoài phạm vi

- Xử phạt, phạt nguội, tích hợp hệ thống xử phạt.
- Điều khiển đèn tín hiệu (hệ Anco, quản lý riêng).
- Nhận diện hư hỏng mặt đường, lấn chiếm hành lang, vật rơi bằng camera cố định: model đã chọn không hỗ trợ.
- Kiểm định camera như thiết bị đo tốc độ pháp lý.
- Thay số đếm theo TCVN 14182:2024 và sản lượng thu phí.
- Thiết kế, cung cấp phần cứng trạm: đã có tài liệu riêng.

## 9. Điểm chưa chốt

| Mã | Câu hỏi | Ai trả lời | Ảnh hưởng |
|---|---|---|---|
| Q1 | Hệ thống ITS trên CT.01 Km479+300 – Km513+100 dùng camera hãng nào, có nền tảng quản lý nào (HikCentral hay khác), VIDIFI có cho kết nối không | Văn phòng QLĐB II.3, VIDIFI | Quyết định có làm bộ nối HikCentral OpenAPI hoặc ONVIF. Đây là đoạn thí điểm duy nhất có camera sẵn |
| Q2 | Trạm 4G: trung tâm truy cập đầu ghi để xem lại và điều khiển quay quét bằng cách nào — ISUP, VPN về trung tâm, hay máy nhúng tại trạm làm trung gian | Kiến trúc sư, đơn vị thi công trạm | Chặn nhóm E (xem lại), nhóm H (quay quét), B-04 |
| Q3 | Có đăng ký chương trình đối tác Hikvision để lấy bộ SDK ISUP không | Đơn vị phát triển | B-09 và một phương án của Q2 |
| Q4 | Camera hành trình: dùng thiết bị chuyên dụng trên xe (model nào, có API không) hay dùng điện thoại gắn trên xe | Khu II, đơn vị phát triển | Toàn bộ nhóm K. Tài liệu dự án chưa có model camera hành trình Hikvision nào được khảo sát |
| Q5 | Thời hạn giữ sự kiện chữ và ảnh sự kiện tại trung tâm | Cục ĐBVN | Dung lượng máy chủ, chia bảng |
| Q6 | Camera phát hiện quay đầu tại lối mở QL.5: giữ TCM403, thêm camera checkpoint, hay tự huấn luyện | Chủ đầu tư QL.5 | F-12 |
| Q7 | Nguồn dữ liệu đăng kiểm để đối chiếu biển số | Cục ĐBVN | J-06 |
| Q8 | Model đầu ghi tại trạm | Đơn vị thi công trạm | C-04, nhóm E |

## 10. Đề xuất chia giai đoạn

| Giai đoạn | Mục tiêu | Yêu cầu chính |
|---|---|---|
| 1 — Hoàn thiện cho thử nghiệm | Camera hiện có dùng được đúng phân quyền, số liệu tin được | M-01, M-02, M-03, A-02, A-07, C-01, C-02, E-06, F-04, F-05, F-08, G-06, D-09, I-01, I-03, I-05, J-01, J-02, L-01, L-03, L-04 |
| 2 — Triển khai trạm QL1 | Quản lý trạm, xem lại, quay quét, cảnh báo đầy đủ | A-03, A-04, A-05, nhóm B, C-03 đến C-06, D-05, D-07, D-08, nhóm E, nhóm H, G-04, G-05, G-07, G-08, I-02, I-04, J-04, J-05, M-04, L-02 |
| 3 — Camera hành trình | Đáp ứng kiến nghị ghi hình liên tục của Khu II | Nhóm K |
| 4 — Mở rộng | Thiết bị tự đăng ký, hãng khác, đăng kiểm | B-09, F-11, F-12, J-06, L-05 |

Giai đoạn 2 không bắt đầu được phần xem lại và quay quét khi Q2 chưa chốt. Giai đoạn 3 không bắt đầu được khi Q4 chưa chốt.

## 11. Kho mã và phân lớp

| Lớp | Kho mã | Việc thuộc lớp này |
|---|---|---|
| Dịch vụ nghiệp vụ (BE) | `Linm.RMMS.WebService`, domain `Camera` | Danh mục camera, sự kiện, đếm xe, cảnh báo, bộ nối Hikvision (ISAPI, SDK). Sau đợt S3 chuyển sang `Linm.RMMS.Camera` |
| BFF | `web-bff`, `mobile-bff` trong `Linm.RMMS.WebService` | Chuyển tiếp có đăng nhập; giữ đường dẫn `api/v1/cameras` |
| Web quản lý camera | `Linm.Web.RMMS.Camera` (`/camera`) | Danh sách, phiếu kết nối, cấu hình thiết bị, sự kiện, báo cáo |
| Web bản đồ, tường hình | `Linm.Web.RMMS.Gis` (`/gis/camera`) | Bản đồ camera, tường hình, màn hình phòng trực |
| Web mobile | `Linm.Web.RMMS.Mobile` | Xem camera giám sát, camera hành trình |
| Xác thực, quản trị | `Linm.Platform.Authentication`, `Linm.Web.Admin` | Khóa API nhận sự kiện, quyền, menu |
| Máy chủ hình | MediaMTX; `Linm.Camera.Server` (dự kiến) | Nhận luồng đẩy, phát HLS, ghi đoạn hình |
| Dịch vụ dùng chung | Dịch vụ tệp, thông báo, giao việc của nền tảng | Ảnh sự kiện, đoạn bằng chứng, thông báo đẩy, sự cố |

Quy tắc bắt buộc của dự án áp dụng cho mọi việc: đường dẫn API bắt đầu bằng `api/v1/`; thời gian lưu UTC; thực thể kế thừa `TenantEntity`; đổi thực thể phải có migration `Schema_*`; nhãn giao diện lấy qua `useFormOptions()`; mã tự sinh dùng `IIdCodeService`.

## 12. Trình tự thực hiện và tiêu chí hoàn thành

### 12.1. Trình tự cho một yêu cầu

| Bước | Việc | Kết quả phải có |
|---|---|---|
| 1. Phân tích | Đọc yêu cầu và nguồn dẫn ở mục 13; đối chiếu hiện trạng với code; nêu câu hỏi còn thiếu | Cột «Hiện trạng» được xác nhận hoặc sửa; danh sách câu hỏi |
| 2. Thử trên thiết bị | Với yêu cầu gọi API Hikvision: gọi thử trên camera lab đúng firmware, lưu lại yêu cầu và phản hồi mẫu | Mẫu phản hồi thật; kết luận thiết bị có hỗ trợ hay không (nguyên tắc N3, N4) |
| 3. Thiết kế | Thực thể, API, màn hình, quyền; kế hoạch tại `docs/plan/{tên-tính-năng}/` | Kế hoạch có bảng việc đánh số, được duyệt |
| 4. Lập trình BE | Thực thể, migration, API, bộ nối thiết bị | `dotnet build` đạt; migration đủ cặp tệp |
| 5. Lập trình giao diện | Màn hình web, web mobile | `yarn build` đạt; đúng quyền và phạm vi dữ liệu |
| 6. Kiểm thử | Kiểm thử với camera lab; kiểm thử mất mạng; kiểm thử phân quyền theo đơn vị | Biên bản kiểm thử theo tiêu chí mục 12.2 |
| 7. Tài liệu | Cập nhật context tính năng, bảng theo dõi tính năng, hướng dẫn sử dụng | Tài liệu khớp với bản đã làm |
| 8. Nghiệm thu | Chạy trên một trạm thật hoặc camera lab cùng đơn vị sử dụng | Đơn vị sử dụng xác nhận |

### 12.2. Tiêu chí hoàn thành theo giai đoạn

| Giai đoạn | Hoàn thành khi |
|---|---|
| 1 — Hoàn thiện cho thử nghiệm | Gọi API camera không đăng nhập bị từ chối. Tài khoản một Văn phòng QLĐB chỉ thấy camera, sự kiện, báo cáo của tuyến mình. Ngắt mạng camera lab 30 phút rồi nối lại: số sự kiện trên RMMS bằng số lượt xe trên camera, không trùng. Mỗi sự kiện mở được ảnh. Báo cáo đếm xe theo giờ xuất được Excel và PDF, khớp với danh sách sự kiện. Camera mất kết nối quá ngưỡng thì đơn vị quản lý nhận thông báo đúng một lần. Trực ban lập được sự cố từ một sự kiện và việc tới đúng đơn vị |
| 2 — Triển khai trạm QL1 | Khai báo được một trạm gồm camera đếm, camera quay quét, đầu ghi. Xem lại được hình của một thời điểm bất kỳ trong 30 ngày. Trích được đoạn 5 phút và gắn vào sự cố. Quay quét được, hai người cùng lúc không tranh quyền. Màn hình phòng trực chạy 24 giờ không phải đăng nhập lại. Mở đồng thời 116 luồng xem không rớt |
| 3 — Camera hành trình | Sau một ca tuần có mất sóng giữa chừng: hành trình hiện đủ trên bản đồ, mở được hình tại một lý trình bất kỳ, lập được sự cố từ dấu đã đánh và giữ đúng thời điểm phát sinh |
| 4 — Mở rộng | Theo từng yêu cầu, chốt khi bắt đầu giai đoạn |

### 12.3. Thứ tự việc trong giai đoạn 1

| Thứ tự | Việc | Yêu cầu | Lý do xếp trước |
|---|---|---|---|
| 1 | Kiểm tra đăng nhập và quyền cho API camera | M-01, M-02 | Lỗ hổng đang mở |
| 2 | Gắn camera vào cây tổ chức; lọc dữ liệu theo phạm vi | A-02, M-03, G-06 | Mọi màn hình và báo cáo sau đó phụ thuộc |
| 3 | Loại trùng và bù sự kiện khi mất mạng | F-04, F-05 | Số liệu đếm phải tin được trước khi làm báo cáo |
| 4 | Lưu ảnh sự kiện | E-06 | Cần cho lập sự cố và bằng chứng |
| 5 | Bảng số đếm theo giờ; báo cáo; xuất Excel, PDF | F-08, L-01, L-03 | Phụ thuộc việc 3 |
| 6 | Theo dõi tình trạng camera; cảnh báo; thông báo đẩy | C-01, C-02, I-01, I-03, I-05 | |
| 7 | Lập sự cố từ sự kiện camera | J-01, J-02 | Phụ thuộc việc 2 và 4 |
| 8 | Địa chỉ luồng có chữ ký và thời hạn | D-09 | |
| 9 | Thẻ camera trên dashboard 04 cấp | L-04 | Phụ thuộc việc 2 và 5 |
| 10 | Tự điền serial, firmware từ thiết bị | A-07 | Việc nhỏ, làm xen được |

## 13. Nguồn

| Nguồn | Đường dẫn |
|---|---|
| Dự thảo báo cáo thử nghiệm Khu II | `docs/he-thong-camera/26.12.14 Dự thảo báo cáo triển khai thử nghiệm RMMS (Khu II).docx` |
| Thuyết minh chức năng phần mềm camera | `docs/tinh-nang/03c-camera-connect/phan-mem-cam-ai-tren-rmms.md` |
| Trả lời yêu cầu QL.5 theo model Hikvision | `docs/tinh-nang/03c-camera-connect/camera-info/bc-thuyet-minh/tra-loi-yeu-cau-hikvision.md` |
| Camera có sự kiện quay đầu | `docs/tinh-nang/03c-camera-connect/camera-info/bc-thuyet-minh/camera-quay-dau-hikvision.md` |
| Yêu cầu phần cứng QL1 58 trạm | `archive_raw/tinh-nang/camera-dem-xe/Yeu-cau-phan-cung-RMMS-58-tu-camera.docx` |
| Đối chiếu tài liệu hãng Hikvision | `docs/tai-lieu/07-thiet-bi/hikvision-document-research.md` |
| Danh mục model | `docs/context/camera-model.md` |
| Kết nối camera (hiện trạng, API, gap) | `docs/context/features/camera-connect.md` |
| Bản đồ camera | `docs/context/features/gis-camera-map.md` |
| Nghiên cứu SDK, ISAPI | `docs/context/22-CAMERA-TCM403-SDK-RESEARCH.md` |
| Cấu hình camera đẩy sự kiện | `docs/context/23-CAMERA-HOST-NOTIFY-CONFIG.md` |
| Cấu hình xem trực tiếp | `docs/context/30-CAMERA-LIVE-STREAM-CONFIG.md` |
| Kế hoạch bảo mật camera | `docs/plan/camera-security/PLAN.md` |
| Thẻ tính năng «Xem camera giám sát», «Camera tuần đường» | `docs/harness/cards/web-rmms-cam-view.md` · `camera-tuan.md` |
| Chuẩn giao thức Hikvision, máy chủ camera 5G | `D:/AI-Cam-HT/Linm.RMMS.Camera.Data/docs/context/08-CAMERA-STANDARD-HIKVISION.md` · `docs/camera-server/` |
