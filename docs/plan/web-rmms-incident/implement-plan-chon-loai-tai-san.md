# Chọn loại tài sản theo nhóm + «Dùng nhiều nhất» — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Màn chọn loại tài sản (`IncidentCreatePage` bước `pick`) chia 45 loại thành 7 nhóm gập, có mục «Dùng nhiều nhất» gồm top 3 loại mà người dùng đã tạo sự cố nhiều nhất, đếm từ DB.

**Architecture:**
- BE (`Linm.RMMS.WebService`):
  - thêm cột `rmms_incidents.AssetTypeCode`, điền mã cho sự cố cũ bằng cách khớp tên;
  - gán lại `GroupCode` của `rmms_asset_types`;
  - thêm API `GET api/v1/incident/incidents/asset-type-top` và route chuyển tiếp ở BFF.
- FE (`Linm.Web.RMMS.Mobile`):
  - một module thuần `assetTypeGroups.ts` lo việc gom nhóm, lọc và top 3;
  - `IncidentCreatePage` dựng giao diện theo khung C và gửi `assetTypeCode` khi tạo sự cố.

**Tech Stack:** .NET 8 · EF Core (PostgreSQL) · xUnit với InMemory DB · React 18 + TypeScript · `node --test` · CSS modules.

**Spec:** `Linm.RMMS.Data/docs/plan/web-rmms-incident/ux-design-chon-loai-tai-san.md` · Prototype https://claude.ai/artifact/AFdWy8xogtLDskAtA4JLHG (khung **C** + Spec).

## Global Constraints

- Thứ tự nhóm (dùng cho `GroupOptions` và FE): `MAT_DUONG, CAU_HAM, THOAT_NUOC, BIEN_BAO, AN_TOAN, NHA_TRAM, HANH_LANG, KHAC`.
- Tên nhóm: Mặt đường & lề · Cầu – hầm – kè · Thoát nước · Biển báo & tín hiệu · Hộ lan & phân cách · Nhà – trạm – bến · Hành lang & cây xanh · Khác.
- Gán 45 mã vào nhóm: lấy đúng bảng §4.2 của spec.
- Server **không** tự điền `AssetTypeCode` khi client không gửi. Chỉ có backfill một lần cho sự cố cũ.
- Top 3 đếm theo `ReporterUserId` = người đang đăng nhập, trong cùng `CompanyCode`, chỉ tính loại có `IsActive`. Sắp `count` giảm dần, hòa thì sự cố mới nhất trước. `take` mặc định 3, tối đa 10.
- Nhãn trên màn: lookup + fallback `labelOf` (Top 17 #9), không hardcode trong JSX.
- Migration: Schema dùng `dotnet ef migrations add Schema_*` (cặp `.cs` + `.Designer.cs`). Seed là migration riêng. Thêm index phải sửa ở cả `AppDbContext.cs` **và** `RmmsTenantDbContext.Model.cs`.
- Lệnh EF: `dotnet ef migrations add <Name> --project api/shared/RMMS.Service.Migrations --startup-project api/shared/RMMS.Service.Migrations --context AppDbContext`, chạy từ `Linm.RMMS.WebService/`.
- Không đổi nhánh, không tạo worktree (Top 17 #15). Nhánh hiện tại: WebService `dev`, Mobile `fix-cuc-12`.
- Commit chỉ khi user yêu cầu. Mỗi task chỉ stage đúng các file của task đó.
- Không bump version (Top 17 #17).

## Review Focus

1. **Gõ tìm kiếm khi đang mở một nhóm:** kết quả phải lấy từ cả 45 loại. Nhóm nào có kết quả thì mở, nhóm không có thì ẩn, mục «Dùng nhiều nhất» ẩn. → test `groupAssetTypes search spans all groups` (Task 5).
2. **Loại có `groupCode` lạ hoặc rỗng** (admin mới thêm, hoặc seed offline cũ không có `groupCode`): phải vào nhóm «Khác», không được mất. → test `unknown or missing group falls into KHAC` (Task 5).
3. **Top 3 trả về mã không còn trong danh sách loại** (loại bị tắt, hoặc danh sách offline cũ): ô đó bị bỏ, không vẽ ô trống. → test `topUsedRows drops codes not in the list` (Task 5).
4. **Sự cố «Chưa xác định» hoặc tạo offline:** «Chưa xác định» không gửi `assetTypeCode`. Nháp offline gửi lại cùng body nên vẫn mang `assetTypeCode`. → test `create stores AssetTypeCode upper-trimmed, empty → null` (Task 2) và test payload ở Task 6.
5. **Người dùng khác hoặc công ty khác** không được lẫn vào top 3 của mình. → test `top counts only caller in caller company` (Task 3).

---

### Task 1: Gán lại nhóm loại tài sản

**Files:**
- Modify: `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Integration/Services/AssetTypeService.cs:17-24` (`GroupOptions`)
- Modify: `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Asset/Import/RoadAssetCatalogHandler.cs` (danh sách cứng trong `EnsureTypesAsync`)
- Modify: `Linm.RMMS.AssetService/api/src/RMMS.Asset.Api/Domains/Asset/Import/RoadAssetCatalogHandler.cs` (cùng danh sách)
- Create: `Linm.RMMS.WebService/api/shared/RMMS.Service.Migrations/Migrations/*_Seed_AssetTypeGroups.cs` (+ `.Designer.cs`)
- Test: `Linm.RMMS.WebService/api/tests/RMMS.Service.Api.Tests/AssetTypeGroupTests.cs`

**Interfaces:**
- Produces: `AssetTypeService.GroupOptions` gồm 8 phần tử theo thứ tự Global Constraints. `public static class AssetTypeGroupMap { public static readonly IReadOnlyDictionary<string,string> ByCode; }` (mã loại → nhóm, 45 mục, so khớp không phân biệt hoa/thường) đặt trong `Domains/Integration/Services/AssetTypeGroupMap.cs`. Cả `RoadAssetCatalogHandler` (WebService) lẫn test đều dùng map này.

- [ ] **Step 1: Viết test hỏng**

```csharp
[Fact] public async Task InitData_lists_eight_groups_in_order() {
  var groups = (await Svc().GetInitDataAsync()).GroupCodes.Select(g => g.Value).ToArray();
  Assert.Equal(new[]{"MAT_DUONG","CAU_HAM","THOAT_NUOC","BIEN_BAO","AN_TOAN","NHA_TRAM","HANH_LANG","KHAC"}, groups);
}
[Fact] public void Map_covers_45_codes_and_only_new_groups() {
  Assert.Equal(45, AssetTypeGroupMap.ByCode.Count);
  Assert.Equal("MAT_DUONG", AssetTypeGroupMap.ByCode["ROAD_STUD"]);
  Assert.Equal("CAU_HAM", AssetTypeGroupMap.ByCode["RETAINING"]);
  Assert.Equal("BIEN_BAO", AssetTypeGroupMap.ByCode["ITS_CAMERA"]);
  Assert.Equal("NHA_TRAM", AssetTypeGroupMap.ByCode["PARKING"]);
  Assert.All(AssetTypeGroupMap.ByCode.Values, g => Assert.NotEqual("KHAC", g));
}
[Fact] public async Task Update_accepts_new_group_rejects_old() { /* UpdateAsync GroupCode "BIEN_BAO" ok; "ATGT" → ArgumentException */ }
```

- [ ] **Step 2: Chạy test, xác nhận hỏng**
  `dotnet test api/tests/RMMS.Service.Api.Tests --filter AssetTypeGroupTests` → lỗi biên dịch: `AssetTypeGroupMap` chưa có.

- [ ] **Step 3: Code**
  - Viết `AssetTypeGroupMap.ByCode` theo bảng §4.2.
  - `GroupOptions` = 8 cặp mã / tên (tên lấy từ Global Constraints).
  - Hai file `RoadAssetCatalogHandler` lấy nhóm từ map. Bên AssetService không tham chiếu được WebService, nên chép giá trị và ghi comment nguồn.

- [ ] **Step 4: Tạo migration Seed**
  `dotnet ef migrations add Seed_AssetTypeGroups …` (lệnh đầy đủ ở Global Constraints). `Up` chạy hai câu `migrationBuilder.Sql`:
  1. `UPDATE rmms_asset_types SET "GroupCode" = v.grp FROM (VALUES …45 dòng…) v(code, grp) WHERE "Code" = v.code;`
  2. `UPDATE rmms_asset_types SET "GroupCode" = 'KHAC' WHERE "GroupCode" NOT IN (…8 mã…);`

  `Down` để trống, kèm comment. Kiểm tra file `.Designer.cs` đã được sinh ra.

- [ ] **Step 5: Chạy test, xác nhận qua**
  Lệnh như Step 2 → PASS. Chạy thêm `dotnet build` ở `Linm.RMMS.WebService` và `Linm.RMMS.AssetService` → 0 lỗi.

- [ ] **Step 6: Commit** (chỉ khi user yêu cầu): `feat(asset-type): 7 nhóm mới cho loại tài sản`

- [ ] **Step 7: Seed bên AssetService** (user chốt 2026-12-22). AssetService có bảng `rmms_asset_types` riêng (`Schema_AssetSplit`) và không phải git repo. Thêm migration `Seed_AssetTypeGroups` vào `Linm.RMMS.AssetService/api/shared/RMMS.Asset.Migrations` với hai câu SQL giống Step 4. Dùng lệnh `dotnet ef migrations add` của repo đó (xem migration có sẵn để lấy `--context` / `--startup-project`). Sau đó `dotnet build` → 0 lỗi.

### Task 2: Cột `AssetTypeCode` trên sự cố + backfill

**Files:**
- Modify: `Linm.RMMS.WebService/api/shared/RMMS.Service.Persistence/Entities/IncidentEntity.cs` (thêm `public string? AssetTypeCode { get; set; }` sau `AssetLabel`, `[MaxLength(64)]`)
- Modify: `…/Persistence/AppDbContext.cs:1632+` và `…/Persistence/RmmsTenantDbContext.Model.cs` (index `{ CompanyCode, ReporterUserId, AssetTypeCode }`)
- Modify: `Linm.RMMS.WebService/api/domains/incident/LINM.RMMS.Incident.Models/DTOs/IncidentDtos.cs` (`CreateIncidentRequest` và `UpdateIncidentRequest` thêm `public string? AssetTypeCode { get; set; }`)
- Modify: `…/Domains/Incident/Services/IncidentRecordService.cs` (`CreateAsync` dòng ~640, `UpdateAsync` dòng ~1075)
- Create: migration `Schema_IncidentAssetTypeCode` và migration `Seed_IncidentAssetTypeCodeBackfill`
- Test: `…/tests/RMMS.Service.Api.Tests/IncidentAssetTypeTopTests.cs` (dựng service giống `IncidentCloseReopenTests.Svc`)

**Interfaces:**
- Produces: `IncidentEntity.AssetTypeCode` (null hoặc chữ in hoa) và `CreateIncidentRequest.AssetTypeCode`.

- [ ] **Step 1: Viết test hỏng**
  Test `create stores AssetTypeCode upper-trimmed, empty → null`: tạo sự cố với `AssetTypeCode = " pavement "` → entity có `"PAVEMENT"`; với `"  "` → `null`; không gửi mà chỉ có `AssetLabel = "Mặt đường"` → `null` (server không tự điền). Thêm một test cho `UpdateAsync`: gửi `AssetTypeCode = "bridge"` → `"BRIDGE"`.
- [ ] **Step 2: Chạy test, xác nhận hỏng** (`--filter IncidentAssetTypeTopTests`): lỗi biên dịch do chưa có `AssetTypeCode`.
- [ ] **Step 3: Code**
  - Viết helper `static string? NormalizeAssetTypeCode(string? raw)`: trim, trả null nếu rỗng, còn lại đổi `ToUpperInvariant()`.
  - Dùng helper này trong `CreateAsync` (khởi tạo entity) và `UpdateAsync`. Riêng `UpdateAsync`: chỉ gán khi request có gửi giá trị (`not null`).
- [ ] **Step 4: Chạy test, xác nhận qua**
- [ ] **Step 5: Tạo migration**
  - `dotnet ef migrations add Schema_IncidentAssetTypeCode …`. `Up` phải gồm đúng 1 AddColumn và 1 CreateIndex. Nếu có thao tác khác thì dừng lại và báo.
  - `dotnet ef migrations add Seed_IncidentAssetTypeCodeBackfill …`. `Up`:
    ```sql
    UPDATE rmms_incidents i SET "AssetTypeCode" = t."Code"
    FROM rmms_asset_types t
    WHERE i."AssetTypeCode" IS NULL AND i."AssetLabel" IS NOT NULL
      AND lower(btrim(i."AssetLabel")) = lower(btrim(t."Name"));
    ```
  - Mỗi tên chỉ được khớp đúng một mã. Nếu `rmms_asset_types` có tên trùng nhau thì thêm `AND (SELECT count(*) FROM rmms_asset_types t2 WHERE lower(btrim(t2."Name")) = lower(btrim(t."Name"))) = 1`.
- [ ] **Step 6: Đếm kết quả backfill**
  Chạy hai câu SQL dưới đây trên DB local và ghi số liệu vào báo cáo cuối (không chạy trên production). Đặt chúng trong `local-script/backfill-asset-type-code-check.sql` (Top 17 #13).
  ```sql
  SELECT count(*) FILTER (WHERE "AssetTypeCode" IS NOT NULL) AS khop,
         count(*) FILTER (WHERE "AssetTypeCode" IS NULL AND "AssetLabel" IS NOT NULL) AS khong_khop
  FROM rmms_incidents;
  ```
- [ ] **Step 7: Commit** (chỉ khi user yêu cầu): `feat(incident): lưu AssetTypeCode + backfill theo tên`

### Task 3: API top loại tài sản theo người dùng

**Files:**
- Modify: `IncidentDtos.cs` (thêm `public sealed class AssetTypeTopDto { string Code; string Name; string GroupCode; int Count; }`)
- Modify: `…/Domains/Incident/Services/IIncidentRecordService.cs` và `IncidentRecordService.cs`
- Modify: `…/Domains/Incident/Controllers/IncidentsController.cs` (đặt cạnh `init-data`, cùng `[RequirePermission(...)]` như action `GetById`)
- Modify: `Linm.RMMS.WebService/bff/domains/incident/LINM.RMMS.Incident.Bff/Controllers/IncidentsBffController.cs`
- Test: `IncidentAssetTypeTopTests.cs`

**Interfaces:**
- Consumes: `IncidentEntity.AssetTypeCode` (Task 2) và nhóm mới (Task 1).
- Produces:
  - `Task<IReadOnlyList<AssetTypeTopDto>> GetAssetTypeTopAsync(int take = 3, CancellationToken ct = default)`;
  - `GET api/v1/incident/incidents/asset-type-top?take=3` → `ApiResponse<IReadOnlyList<AssetTypeTopDto>>`;
  - BFF `GET web-bff/api/v1/incident/incidents/asset-type-top`, chuyển tiếp cả query string.

- [ ] **Step 1: Viết test hỏng**
  - `top counts only caller in caller company`: caller có 3×PAVEMENT, 2×BRIDGE, 1×DITCH, 1×GUARDRAIL. Người khác có 5×TUNNEL. Công ty `OTHER` có 4×BRIDGE của chính caller. → kết quả `[PAVEMENT 3, BRIDGE 2, X 1]`, trong đó X là loại có sự cố mới hơn giữa DITCH và GUARDRAIL.
  - `top skips inactive types and null codes`.
  - `top clamps take to 1..10`: `take = 50` → tối đa 10; `take = 0` → 3.
  - `top returns empty when caller has none`.
  - Dữ liệu `AssetTypes` seed thẳng vào InMemory DB. Caller lấy từ `StubScope` qua `access.CallerUserId`.
- [ ] **Step 2: Chạy test, xác nhận hỏng**
- [ ] **Step 3: Code**
  - Caller = `(await _scope.ResolveAsync(ct)).CallerUserId`. Nếu là `Guid.Empty` → trả `[]`.
  - Query: lọc `Incidents` theo `CompanyCode` = công ty hiện tại, `ReporterUserId == caller`, `AssetTypeCode != null`, `IsActive`. Nhóm theo `AssetTypeCode`, lấy `Count` và `Max(CreatedAt)`. Join `AssetTypes` theo `Code` với `IsActive`. Sắp `Count` giảm dần rồi `MaxCreatedAt` giảm dần, lấy `take`.
  - Controller: `[HttpGet("asset-type-top")]` với `[FromQuery] int take = 3`.
- [ ] **Step 4: Chạy test, xác nhận qua.** Sau đó `dotnet build` toàn `Linm.RMMS.WebService` (gồm cả BFF) → 0 lỗi.
- [ ] **Step 5: Commit** (chỉ khi user yêu cầu): `feat(incident): API asset-type-top theo người dùng`

### Task 4: FE dịch vụ — `groupCode`, top 3, `assetTypeCode` khi tạo

**Files:**
- Modify: `MFE-Source/Linm.Web.RMMS.Mobile/src/services/incident/types.ts:208` và `src/services/fieldReflect/types.ts:1` (`AssetTypeOption` thêm `groupCode?: string`)
- Modify: `src/services/fieldReflect/endpoint.ts:29+` (`AssetTypeRow` thêm `groupCode?`; map `groupCode: x.groupCode?.trim().toUpperCase() || undefined`)
- Modify: `src/services/incident/endpoint.ts` (thêm `fetchAssetTypeTop`)
- Modify: `src/services/camPatrol/types.ts:71` (`CreateIncidentRequest` thêm `assetTypeCode?: string`)
- Modify: `src/services/offlineQueue/formSeedModel.ts:40` (`FormSeed` thêm `assetTypeTop?: unknown[]`)

**Interfaces:**
- Produces:
  - `type AssetTypeTopRow = { code: string; name: string; groupCode: string; count: number }` trong `services/incident/types.ts`;
  - `incidentEndpoint.fetchAssetTypeTop(take?: number): Promise<AssetTypeTopRow[]>` gọi `${INCIDENTS}/asset-type-top?take=3`;
  - `FormSeed.assetTypeTop`.

- [ ] **Step 1:** Sửa các file theo danh sách trên.
- [ ] **Step 2:** `yarn typecheck` (trong `Linm.Web.RMMS.Mobile`) → 0 lỗi.
- [ ] **Step 3: Commit** (chỉ khi user yêu cầu): `feat(incident): groupCode + asset-type-top client`

### Task 5: Module gom nhóm (logic thuần)

**Files:**
- Create: `src/pages/WebRmmsIncident/assetTypeGroups.ts`
- Test: `src/pages/WebRmmsIncident/assetTypeGroups.test.ts`

**Interfaces:**
- Consumes: `AssetTypeOption` (đã có `groupCode`), `AssetTypeTopRow`, `matchesSearch` từ `shared/search/searchText`.
- Produces:
  - `export const ASSET_GROUP_ORDER = ['MAT_DUONG','CAU_HAM','THOAT_NUOC','BIEN_BAO','AN_TOAN','NHA_TRAM','HANH_LANG','KHAC'] as const`
  - `export type AssetGroupView = { code: string; rows: AssetTypeOption[] }`
  - `export function groupAssetTypes(rows: AssetTypeOption[], search: string): AssetGroupView[]` — theo thứ tự `ASSET_GROUP_ORDER`, bỏ nhóm rỗng. `groupCode` lạ hoặc thiếu → `KHAC`. Lọc bằng `matchesSearch(search, row.label, row.name)`.
  - `export function topUsedRows(top: AssetTypeTopRow[], rows: AssetTypeOption[], max = 3): AssetTypeOption[]` — giữ thứ tự của `top`, bỏ mã không có trong `rows`.
  - `export function openGroupsFor(groups: AssetGroupView[], search: string, open: string | null): Set<string>` — có chữ tìm → mở mọi nhóm; không có → chỉ mở nhóm `open`.

- [ ] **Step 1: Viết test hỏng** (`node:test` giống `assetTypeCard.test.ts`)
  - `groups follow ASSET_GROUP_ORDER and skip empty`
  - `unknown or missing group falls into KHAC`: `{groupCode:'ATGT'}` và `{}` → nhóm `KHAC`
  - `groupAssetTypes search spans all groups`: tìm `"cau"` → cả nhóm `CAU_HAM` (Cầu) lẫn `BIEN_BAO` (Gương cầu); tìm `"zzz"` → `[]`
  - `topUsedRows drops codes not in the list` và `topUsedRows caps at 3 keeping order`
  - `openGroupsFor opens all on search, one otherwise`
- [ ] **Step 2: Chạy test, xác nhận hỏng**
  `node --experimental-strip-types --test src/pages/WebRmmsIncident/assetTypeGroups.test.ts` → FAIL (chưa có module).
- [ ] **Step 3: Viết module**
- [ ] **Step 4: Chạy test, xác nhận qua**
- [ ] **Step 5: Commit** (chỉ khi user yêu cầu): `feat(incident): gom nhóm loại tài sản`

### Task 6: Màn chọn theo khung C + gửi `assetTypeCode`

**Files:**
- Modify: `src/pages/WebRmmsIncident/IncidentCreatePage.tsx`
  - JSX bước `pick`: dòng 1491–1613
  - `loadTypes`: dòng 720–754
  - payload tạo sự cố: dòng ~1265
- Modify: `src/pages/WebRmmsIncident/styles.module.css` (sau `.assetCard :global(.name)`, dòng ~306)
- Modify: `src/pages/WebRmmsIncident/lookupStatic.ts:80-88`
- Modify: `src/pages/WebRmmsIncident/assetTypeCard.test.ts` (thêm test CSS)

**Interfaces:**
- Consumes: Task 4 và Task 5.

- [ ] **Step 1: Viết test hỏng**
  Trong `assetTypeCard.test.ts`, dùng `ruleBody` đã có:
  - `.assetGrid3` có `grid-template-columns: repeat(3, 1fr)`;
  - `.assetCardSm` có `min-height: 86px`;
  - `.assetCardSm :global(.name)` có `font-size: 14px`;
  - `lookupStatic.ts` chứa `incident.pick.topUsed` và 8 key `incident.pick.group.{CODE}`.
- [ ] **Step 2: Chạy test, xác nhận hỏng**
- [ ] **Step 3: CSS + lookup**
  - CSS mới:
    - `.assetGrid3`: 3 cột, `gap: 8px`
    - `.assetCardSm`: `min-height: 86px`, `padding: 8px 4px 10px`, `border-radius: var(--rmms-fr-radius-control)`, tên chữ 14px, `line-height: 1.2`
    - `.assetGroup`: nền `--rmms-fr-card`, bo `--rmms-fr-radius-card`, `overflow: hidden`
    - `.assetGroupHead`: nút full width, `min-height: 56px`, dàn flex gồm icon, tên 16px/600, số đếm 13px muted, chevron
    - `.assetGroupHeadOpen` (xoay chevron 90°)
  - Lookup mới: `incident.pick.topUsed` «Dùng nhiều nhất»; `incident.pick.group.MAT_DUONG` … `KHAC` theo tên ở Global Constraints.
- [ ] **Step 4: JSX bước `pick`**, map 1-1 với khung Spec. Giữ nguyên `data-field`.
  1. Thêm state `openGroup` (mặc định `'MAT_DUONG'`) và state `topTypes`.
  2. `loadTypes` gọi thêm `incidentEndpoint.fetchAssetTypeTop()`:
     - thành công → `rememberSeed` vào `assetTypeTop`;
     - lỗi mạng → lấy `readSeed()?.assetTypeTop`;
     - lỗi khác → `[]`, không chặn danh sách loại.
  3. Khi `!search.trim()` và `topUsedRows(...)` có phần tử: hiện `.sectionLabel` + `.assetGrid3`.
  4. Mỗi nhóm trong `groupAssetTypes(assetTypes, search)`:
     - `div.assetGroup` chứa `button.assetGroupHead` với `aria-expanded` và `data-field="assetGroup-{CODE}"`;
     - đầu nhóm có 3 icon `ak32TypeIconSvg` (mỗi icon 18×22), `labelOf(L, 'incident.pick.group.'+code, code)`, số loại;
     - khi nhóm mở: `.assetGrid3` chứa các `.assetCard.assetCardSm`.
  5. Mỗi ô loại có `data-testid={`asset-type-${row.value}`}` và gọi `pickAsset(row)`.
  6. Chỉ một nhóm mở một lúc. Bấm vào nhóm đang mở thì gập lại.
- [ ] **Step 5: Payload**
  - Thêm `assetTypeCode: identify === 'known' ? asset.value : undefined` cạnh `assetLabel` (dòng ~1265).
  - Kiểm tra đường lưu nháp offline có dùng cùng `body` không. Nếu dùng body khác thì thêm trường vào đó.
- [ ] **Step 6: Chạy kiểm tra**
  - `node --experimental-strip-types --test src/pages/WebRmmsIncident/assetTypeCard.test.ts src/pages/WebRmmsIncident/assetTypeGroups.test.ts` → PASS.
  - `yarn typecheck` → 0 lỗi.
- [ ] **Step 7: Commit** (chỉ khi user yêu cầu): `feat(incident): màn chọn loại tài sản theo nhóm + dùng nhiều nhất`

### Task 7: Verify + ghi chú

- [ ] **Step 1:** `dotnet build` WebService và AssetService. Toàn bộ `dotnet test api/tests/RMMS.Service.Api.Tests` → PASS.
- [ ] **Step 2:** `yarn typecheck` và `yarn build` (Mobile) → 0 lỗi.
- [ ] **Step 3: Đối chiếu với khung C** (đồng thời là test thủ công các mục Review Focus):
  - mục «Dùng nhiều nhất» hiện / ẩn đúng;
  - gõ «cau» → mở 2 nhóm;
  - nhóm «Khác» chỉ hiện khi có loại;
  - «Chưa xác định» → nút «Tiếp tục».

  Không lệch thì ghi «lệch 0». Có lệch thì liệt kê kèm lý do (**UX-DESIGN-04**).
- [ ] **Step 4:** Ghi một dòng vào `Linm.RMMS.Data/specs/{feat}/ui/design.md` (nếu có thư mục specs của tính năng) và cập nhật trạng thái trong spec `ux-design-chon-loai-tai-san.md` thành «Đã code».
- [ ] **Step 5:** In dòng báo cáo: `UX design Chọn loại tài sản · phương án C · /van-de/moi + /phan-anh · lệch {n}`. Kèm danh sách migration (Top 17 #6) và số khớp / không khớp của backfill.
