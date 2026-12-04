# UX analy — cong-viec-nhat-ky (mobile list · WORK-G)

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| role | `/mobile-ui-ux-analy` · `/agent-design-mobile` |
| packKind | **list** |
| status | **done** |
| prior | PO confirmed · DA hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| peer cite | `mnt-log` · parent `cong-viec` |
| taskId | `task_39c55563` |
| skillVersion | `2026.11.18.1` |
| generatedAt | `2026-11-20T00:20:00.000Z` |

## §1 Persona / job

Tuần đường · Hạt · hiện trường: mở nhật ký từ card **Đã hoàn thành** → xem mốc xử lý readonly · không sửa tiến độ / không chat trên slug này.

## §2 Journey (1 surface)

1. `cong-viec` · act.log (done) → push `/cong-viec/nhat-ky?id=`
2. Loading → GET `{id}` → woHeader + derive timeline (newest-first)
3. Missing id → banner + empty · **không** GET
4. 0 derive / empty → «Chưa có nhật ký» + Về danh sách
5. Fail/offline → toast + empty + Thử lại · **cấm** fake rows
6. Back → `cong-viec`

## §3 IA / zones

| Zone id | Role |
|---------|------|
| `WORK-G` / `#sc-cv-nhat-ky` | screen owner |
| `#wo-header` | WO RO card |
| `#section-log` | «Nhật ký xử lý» |
| `#timeline` | derive rows |
| `#empty` | empty / missing / fail chrome |
| `#ro-hint` | caption RO |
| `#toast` | error / offline |
| Shell Tab 5 | work active · **giữ** |

filter / tabs in-page / toolbar export = **none**.

## §4 Visual hierarchy

1. TopBar title 17/20  
2. woHeader (title ≥16 · labels 13 · badge)  
3. Section 13  
4. Timeline body ≥16 · at 13  
5. roHint caption  
6. Empty CTA ghost (không Primary write)

## §5 Interaction

| Action | Behavior |
|--------|----------|
| back | pop → `cong-viec` |
| retry | reload GET `{id}` |
| emptyBack | → `cong-viec` |
| timeline row | display only · **không** tap mutate |
| Primary write | **none** |

## §6 States (§E real-data)

| State | UI |
|-------|-----|
| loading | «Đang tải…» · ẩn timeline |
| ok | header + timeline |
| emptyTimeline | empty copy |
| missingId | banner + empty |
| error / offline | toast + empty + retry · **cấm** fake |
| auth | JWT · entry từ parent done |

## §7 A11y / typography

- Labels 13 · fields ≥16 · title 17  
- Timeline listitem roles · toast role=status  
- Contrast badge ok/warn/info/gray  
- **Cấm** raw alert · **cấm** invent icon ngoài kit map

## §8 Parity dual

| Check | iOS | Android |
|-------|-----|---------|
| Copy VN | same | same |
| Zone ids | same | same |
| Frame | 390×844 | 412×915 |
| Back chrome | text + chevron | icon only |
| Radius | 12 | 16–28 |
| Shell tab | work | work |

## §9 Risks / OUT

| Risk | Mitigation |
|------|------------|
| Fake timeline on fail | toast + empty only |
| Gộp chat/progress | CMT-01 · siblings |
| Invent `…/logs` | HIST-01 DEFER · derive P1 |
| Overwrite peer mnt-log | cite only |
| mfeStdUrl / e2e ở Design | **cấm** |

Must open **0**.

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-design-list-20261120a |
| taskId | task_39c55563 |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
