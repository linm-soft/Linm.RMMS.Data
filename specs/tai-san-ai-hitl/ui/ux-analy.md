# UX analy — tai-san-ai-hitl (mobile · HITL sheet)

| | |
|--|--|
| feature | `tai-san-ai-hitl` |
| role | `/agent-design-mobile` · `/mobile-ui-ux-analy` |
| packKind | sheet |
| status | **done** |
| taskId | `task_51c9a476` |
| prior | control-hint + real-data hash skip · po confirmed |
| updatedAt | `2026-11-20T00:40:00.000Z` |

## §1 Goal / persona

Tuần đường hiện trường: sau detect AI → mở sheet HITL → xem RO meta + score → chỉnh ghim (opt) → xác nhận vào sổ **hoặc** bỏ qua nhận diện sai. Một tay · ngoài trời · mạng kém · quyết định nhanh.

## §2 Jobs / flows

1. Parent `tai-san-ai` detect 200 → push `/tai-san/ai/hitl/:id` → `#sc-tai-san-ai-hitl`
2. GET Draft → bind AA-11 RO + seed pin AA-12 + optional ảnh
3. Confirm → POST confirm → toast → hub `tai-san` replace
4. Dismiss → POST dismiss → toast → hub replace
5. Fail / missing → toast/empty + retry · **cấm** fake ok
6. Guest → login gate · **cấm** GET
7. Dirty pin back → leave-modal

## §3 IA / zones

`AA-10`…`AA-14` · imgRo · pinHint · guestGate · emptyDraft · loading · toast · leave-modal · shell Tab home. **tabs/filter/export/toolbar: none.** SCORE **SHOW** pill · không gate.

## §4 Interaction pattern (HITL)

- CTA **chỉ** khóa khi `busy` (cả confirm + dismiss)
- Score / class / route / km **RO** · không Pattern B field-validate
- Pin drag optional · dirty → leave-guard · Note `pinLocal` khi confirm/dismiss nếu dirty
- Success → **replace** hub (không stack detect)
- **Cấm** auto-confirm · system alert · fake 200

## §5 Device / a11y

| Factor | Rule |
|--------|------|
| Map | MapKit iOS · GMaps Android · pin drag · seed GET · **cấm** invent map write |
| GPS device | soft / n/a P1 · không gate CTA |
| Offline | toast · giữ sheet · **cấm** fake 200 |
| Type | label **13** · value **≥16** · title **17** |
| Alert | in-app modal/toast · **cấm** system alert |
| Contrast | danger dismiss · score pill readable |
| Touch | CTA full-width · map card ≥ 160pt clip |

## §6 Risks / OUT

| Risk | Mitigation |
|------|------------|
| Score gate CTA | SCORE-01 SHOW only · no gate |
| Invent map API | MAP-01 local Note only |
| Confirm trên detect | sibling only · parent OUT |
| Fake Draft / 200 | empty/toast · cấm |
| Re-scan demo | GAP-DES-DEMO-RESCAN-01 hash skip |
| Excel / ERP / mfeStdUrl | OUT |

## §7 Dual parity

iOS 390×844 · Android 412×915 · copy VN đồng bộ · back iOS text / Android icon · cùng zone ids AA-10…14 · cùng `#i-*` motif · cùng score pill + map card.

## §8 States matrix

guest · loading · missing · default · dirty · busy · success→hub · fail · dirty leave

## §9 Handoff

→ SA `be/solution-discovery.md` · reuse AiVision GetById/confirm/dismiss · Step 4b N/A · **cấm** ERP.* · Dev dual map kit.

## Version meta

skillId=agent-design-mobile · skillVersion=2026.11.18.1 · generatedAt=2026-11-20T00:40:00.000Z · taskId=task_51c9a476
