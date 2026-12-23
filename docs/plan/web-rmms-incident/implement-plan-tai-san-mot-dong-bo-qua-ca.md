# Ghi nhận sự cố: tài sản một dòng + «Bỏ qua mở ca» — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:**
- Khối tài sản trong form tạo sự cố thu còn một dòng `{icon} Tên … Đổi ›`.
- Quản lý không có ca được tick «Bỏ qua mở ca, tạo sự cố» để lưu.

**Architecture:**
- Logic «hiện ô tick / ô tick có hiệu lực» tách thành hàm thuần trong `sessionSkip.ts`, có test node.
- `IncidentCreatePage.tsx` chỉ nối hàm đó vào JSX, validate và toast.
- Không đổi API.

**Tech Stack:**
- React 18 + TypeScript (`exactOptionalPropertyTypes`).
- Test: `node --experimental-strip-types --test`. Import trong file test ghi đuôi `.ts`.
- Kiểm tra kiểu: `node node_modules/typescript/bin/tsc --noEmit`.

**Spec:** `d:\AI-QLBD\Linm.RMMS.Data\docs\plan\web-rmms-incident\ux-design-tai-san-mot-dong-bo-qua-ca.md` (khung **CHỐT** trên prototype https://claude.ai/artifact/KQBdvki1tX87nhFXZcoSfg)

Repo: `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` (nhánh `fix-cuc-12`). Mọi đường dẫn dưới đây tính từ repo đó.

## Global Constraints

- Nhãn mới đi qua lookup + `labelOf` (Top 17 #9):
  - `incident.session.skip` «Bỏ qua mở ca, tạo sự cố»
  - `incident.session.skipped` «Không theo ca (kiểm tra đột xuất)»
- Chỉ quản lý (`profile.isManager`) thấy ô tick. Nhân viên tuần đường giữ nguyên bị chặn.
- Giữ `data-field="assetCard"`, `assetPick`, `sessionStamp`. Thêm mới `data-field="sessionSkip"`.
- Không commit khi user chưa yêu cầu. Không tạo nhánh hoặc worktree (Top 17 #15).
- Có một phiên khác đang sửa cùng checkout. Chỉ đụng các file liệt kê trong plan.

## Review Focus

1. **Ca tải lại được sau khi đã tick** (mạng chập chờn, ca vừa mở ở máy khác): ô tick phải ẩn và form quay về luồng có ca. Không được lưu kiểu «không theo ca» khi thực ra đã có ca. → test `skip has no effect once a session exists` (Task 1).
2. **Đang tải ca** (`loadingSession`): ô tick chưa được hiện, để quản lý không tick trước khi biết có ca hay không. → test `hidden while session is loading` (Task 1).
3. **Offline**: luồng offline vốn đã bỏ kiểm tra ca, nên ô tick không hiện. → test `hidden offline` (Task 1).
4. **Không phải quản lý**: không có ô tick và validate vẫn báo «Không có ca đang tuần», kể cả khi state tick bị kẹt `true`. → test `non-manager cannot skip` (Task 1).
5. **Quản lý bị lỗi tải ca không phải lỗi mạng**: không bắn toast thiếu ca. Người không phải quản lý vẫn bắn như cũ. → assert tĩnh `noSessionToast` (Task 2).

---

### Task 1: Hàm thuần `sessionSkip`

**Files:**
- Create: `src/pages/WebRmmsIncident/sessionSkip.ts`
- Test: `src/pages/WebRmmsIncident/sessionSkip.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type SessionSkipInput = { isManager: boolean; offline: boolean; loadingSession: boolean; hasSession: boolean };
  export function sessionSkipVisible(i: SessionSkipInput): boolean;              // isManager && !offline && !loadingSession && !hasSession
  export function sessionSkipActive(i: SessionSkipInput, ticked: boolean): boolean; // ticked && sessionSkipVisible(i)
  ```

- [ ] **Step 1: Viết test hỏng** trong `sessionSkip.test.ts`. Dùng `base = { isManager: true, offline: false, loadingSession: false, hasSession: false }`. Các test:
  - `visible for manager without session online`: `sessionSkipVisible(base) === true`.
  - `hidden while session is loading`: `{...base, loadingSession: true}` → `false`.
  - `hidden offline`: `{...base, offline: true}` → `false`.
  - `non-manager cannot skip`: `sessionSkipVisible({...base, isManager: false}) === false` và `sessionSkipActive({...base, isManager: false}, true) === false`.
  - `skip has no effect once a session exists`: `sessionSkipActive({...base, hasSession: true}, true) === false`.
  - `active only when ticked`: `sessionSkipActive(base, false) === false` và `sessionSkipActive(base, true) === true`.
- [ ] **Step 2: Chạy, xác nhận hỏng**
  - Run: `node --experimental-strip-types --test src/pages/WebRmmsIncident/sessionSkip.test.ts`
  - Expected: FAIL, không tìm thấy module `./sessionSkip.ts`.
- [ ] **Step 3: Viết `sessionSkip.ts`** theo đúng Interfaces ở trên.
- [ ] **Step 4: Chạy lại** cùng lệnh. Expected: 6 pass.

### Task 2: Form — dòng tài sản + hàng tick trong thẻ Ca

**Files:**
- Modify: `src/pages/WebRmmsIncident/IncidentCreatePage.tsx`:
  - khối `asset ? (<div className={styles.wallet} …` (dòng ~1792–1822);
  - thẻ `sessionStamp` (dòng ~2080–2110);
  - `createClientErrors` (dòng ~1016–1019);
  - toast trong `loadSession` (dòng ~854).
- Modify: `src/pages/WebRmmsIncident/styles.module.css` (thêm sau `.resolvedBox input`)
- Modify: `src/pages/WebRmmsIncident/lookupStatic.ts` (cạnh `incident.session.empty`, dòng ~255)
- Test (mới): `src/pages/WebRmmsIncident/incidentFormCompact.test.ts`. Chép helper `read` / `ruleBody` từ `assetTypeCard.test.ts`.

**Interfaces:**
- Consumes: `sessionSkipVisible`, `sessionSkipActive` từ Task 1.

- [ ] **Step 1: Viết test hỏng (tĩnh)** `asset row and manager session skip`, gồm các assert:
  - CSS `.assetRow` có `min-height: 52px`.
  - CSS `.sessionSkipRow` có `border-top: 1px solid var(--rmms-fr-border)`.
  - lookup có `'incident.session.skip', label: 'Bỏ qua mở ca, tạo sự cố'` và `'incident.session.skipped', label: 'Không theo ca (kiểm tra đột xuất)'`.
  - page có `className={styles.assetRow}`, `data-field="sessionSkip"`, `sessionSkipActive(`.
  - page **không** còn `className={styles.wallet} data-field="assetCard"`.
  - `noSessionToast`: đoạn toast `incident.toast.noSession` nằm sau một điều kiện `isManagerRef.current`. Assert bằng regex `/if \(!isManagerRef\.current\)[\s\S]{0,200}incident\.toast\.noSession/`.
- [ ] **Step 2: Chạy, xác nhận hỏng**
  - Run: `node --experimental-strip-types --test src/pages/WebRmmsIncident/incidentFormCompact.test.ts`
  - Expected: FAIL `missing rule .assetRow`.
- [ ] **Step 3: CSS + lookup**
  - `.assetRow`:
    - flex, `align-items: center`, `gap: 10px`, `min-height: 52px`, `padding: 8px 14px`;
    - `width: 100%`, `border: 0`, `background: var(--rmms-fr-card)`, `border-radius: var(--rmms-fr-radius-card)`;
    - `margin-bottom: 10px`, `font-family: inherit`, `text-align: left`, `color: var(--rmms-fr-on)`, `cursor: pointer`.
  - `.assetRowIco svg`: `display: block; width: 22px; height: 27px`.
  - `.assetRowName`: `flex: 1; font-size: var(--rmms-fr-field); font-weight: 600`.
  - `.assetRowAct`: `color: var(--rmms-fr-primary)`, `font-size: 15px`, `font-weight: 600`, `inline-flex`, `align-items: center`, `gap: 2px`.
  - `.sessionSkipRow`:
    - `display: flex; align-items: center; gap: 10px`;
    - `padding: 12px 14px; border-top: 1px solid var(--rmms-fr-border)`;
    - `font-size: var(--rmms-fr-field); font-weight: 600; cursor: pointer`.
  - `.sessionSkipRow input`: `width: 20px; height: 20px; flex: none; margin: 0`.
  - `.rowTitleMuted`: `color: var(--rmms-fr-muted)`.
  - Lookup: thêm 2 key ở Global Constraints, đặt sau `incident.session.empty`.
- [ ] **Step 4: Dòng tài sản**
  - Thay `div.wallet` bằng `<button type="button" className={styles.assetRow} data-field="assetCard" onClick={changeAsset}>`. Bên trong:
    - `<span className={styles.assetRowIco} aria-hidden dangerouslySetInnerHTML={{ __html: ak32TypeIconSvg(asset.value) }} />`;
    - `<span className={styles.assetRowName} data-field="assetPick">{asset.name}</span>`;
    - `<span className={styles.assetRowAct}>{labelOf(L, 'incident.asset.change', 'Đổi')}<DemoIcon name="chevron-right" size={18} /></span>`.
  - `changeAsset` là thân `onClick` cũ của nút «Đổi», tách thành hàm const trong component và giữ nguyên các lệnh.
- [ ] **Step 5: Hàng tick + hiệu lực**
  - State và ref:
    - `const [skipSession, setSkipSession] = useState(false);` (không lưu vào nháp);
    - `const isManagerRef = useRef(profile.isManager); isManagerRef.current = profile.isManager;`.
  - Giá trị dẫn xuất:
    - `const skipInput = { isManager: profile.isManager, offline, loadingSession, hasSession: !!session };`
    - `const showSkip = sessionSkipVisible(skipInput);`
    - `const skipActive = sessionSkipActive(skipInput, skipSession);`
  - Trong `.cardGroup[data-field=sessionStamp]`, sau `div.row`, khi `showSkip` thì thêm:
    `<label className={styles.sessionSkipRow} data-field="sessionSkip"><input type="checkbox" checked={skipSession} onChange={(e) => setSkipSession(e.target.checked)} /><span>{labelOf(L, 'incident.session.skip', 'Bỏ qua mở ca, tạo sự cố')}</span></label>`.
  - Khi `skipActive`:
    - `.rowTitle` thêm class `styles.rowTitleMuted` và hiện `labelOf(L, 'incident.session.skipped', 'Không theo ca (kiểm tra đột xuất)')`;
    - `.fieldError` dưới thẻ Ca không hiện.
  - `createClientErrors`: đổi `if (!session)` thành `if (!session && !skipActive)`, và thêm `skipActive` vào deps.
  - `loadSession`: bọc `dispatchAppToast(... incident.toast.noSession ...)` trong `if (!isManagerRef.current) { … }`. Dùng ref để không phải thêm `profile` vào deps, tránh tải lại ca mỗi lần profile đổi.
- [ ] **Step 6: Chạy kiểm tra**
  - `node --experimental-strip-types --test src/pages/WebRmmsIncident/incidentFormCompact.test.ts src/pages/WebRmmsIncident/sessionSkip.test.ts src/pages/WebRmmsIncident/assetTypeCard.test.ts` → toàn bộ PASS.
  - `node node_modules/typescript/bin/tsc --noEmit` → 0 lỗi.
- [ ] **Step 7: Commit** chỉ khi user yêu cầu: `feat(incident): tài sản một dòng + quản lý bỏ qua mở ca`.

### Task 3: Verify + ghi chú

- [ ] `yarn build` → `Done`.
- [ ] Đối chiếu khung CHỐT và khung Spec từng dòng; ghi số lệch (mục tiêu 0).
- [ ] Sửa trạng thái spec thành «Đã code {ngày} (chưa commit)».
- [ ] In dòng báo cáo: `UX design Ghi nhận sự cố · phương án A + ca theo B · /van-de/moi + /phan-anh + embed · lệch {n}`.
