# Sổ ký tuần đường

UI: `/toi/chu-ky`, sheet nhận xét trên giám sát, `/giam-sat/so-da-ky`.
BE: `api/v1/patrol/sign-book`. Migration `20261117151804_Schema_PatrolSignBook`.
Verify: `yarn typecheck` mobile, `node --test src/print/official/checkInOfficialPrint.test.ts`, `dotnet test --filter PatrolSignPinTests`.
Chưa mở trình duyệt đã đăng nhập để bấm ký một ca thật.

Notes: `/toi/chu-ky` Chọn ảnh mặc định bỏ nền. Icon crop mở cắt khung, lúc cắt có Hủy và Xác nhận. Icon nền bấm để bỏ hoặc giữ. `PUT api/v1/patrol/sign-book/signature` vẫn nhận `imageData` PNG. Verify: `yarn typecheck`, `node --test src/pages/WebRmmsMe/signatureImage.test.ts`.
