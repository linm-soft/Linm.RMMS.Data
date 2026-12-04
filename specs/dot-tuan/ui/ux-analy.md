# UX analy — dot-tuan (mobile hub)

| | |
|--|--|
| feature | `dot-tuan` |
| role | `/mobile-ui-ux-analy` · design hub |
| packKind | `hub` |
| peer | `tuan-duong` · `web-rmms-mobile-d` cite · **cấm** overwrite |
| taskId | `task_210366c2` |
| status | done |
| updatedAt | `2026-11-20T10:10:00.000Z` |

## §1 Goal

Hub đợt D «Kết ca»: resolve ca tuần đường đang active của user, hiện card RO, điều hướng kết ca / sổ kiến nghị / tuần kiểm — **không** CRUD hay PUT/POST trên hub.

## §2 Users / jobs

| Actor | Job |
|-------|-----|
| Field road patrol | Xem ca đang tuần · vào kết ca / bàn giao / tạm dừng |
| Field | Mở sổ kiến nghị hoặc tuần kiểm từ hub |
| Any | Back về tuần đường khi chưa có ca |

## §3 IA / zones

```
#sc-dot-tuan (D-00)
├── pageTitle Kết ca · Back → tuan-duong
├── loading | error | empty
├── card.* (code · status · route · chainage)
├── btnClose → tuan-duong-ket-ca
├── btnPetitions → kien-nghi
└── btnInspect → tuan-kiem
```

**Không** FilterBar · export · typed form · segment · map.

## §4 Flows

| Flow | Steps |
|------|-------|
| Boot live | Appear GET · pick road · show card + CTAs |
| Empty | GET empty / no road · empty copy · hint mở ca ở tuan-duong |
| Paused | Chip Tạm dừng · primary vẫn → ket-ca |
| Kết ca | Tap btnClose → `tuan-duong-ket-ca` (sibling owns PUT) |
| Sổ KN | Tap btnPetitions → `kien-nghi` |
| Tuần kiểm | Tap btnInspect → `tuan-kiem` |
| Back | → `tuan-duong` |
| Load fail | Toast «Không tải ca» · Banner · session=null · hub mở |

## §5 Feedback

| Event | UI | Cấm |
|-------|-----|-----|
| loadFail | `LinmToast` + Banner | alert / fake session |
| empty | EmptyState + hint | sample card / mock 200 |
| blank meta | `—` (route) · ẩn chainage | placeholder mẫu |

## §6 Accessibility / device

| | |
|--|--|
| iOS | sim 6.9" · NavTitle · 44pt CTA |
| Android | emulator · Material · 48dp |
| Dual | cùng zone ids · cùng VN copy |
| Empty | không placeholder mẫu |

## §7 Risks

| Risk | Mitigation |
|------|------------|
| Gộp form ket-ca vào hub | Sibling `tuan-duong-ket-ca` owns PUT |
| Invent DotTuan API | Reuse Patrol GET only |
| Mock khi empty | EmptyState · cấm fake card |
| Gộp Activity | ≠ cuc/hoat-dong |
| Re-scan demo | hash skip · GAP-DES-DEMO-RESCAN-01 |

## §8 Gaps design PASS

| GAP | Design |
|-----|--------|
| GAP-MOB-DT-HUB-01 | Native route + `#sc-dot-tuan` |
| GAP-MOB-DT-HUB-02 | GET sessions · filter road · no invent ctrl |
| GAP-MOB-DT-HUB-03 | CTA → ket-ca / kien-nghi / tuan-kiem |
| GAP-MOB-DT-HUB-04 | Không FilterBar/CRUD |
| GAP-MOB-DT-HUB-05 | CTX WaveDHub cite |
| GAP-MOB-DT-PEER-01 | Reuse Patrol · không overwrite siblings |

## §9 Handoff

- Prototypes dual · `html-to-native-map.md` · SA giữ Patrol proxy  
- e2e = QA only · Step 4b N/A · design_confirm approve  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T10:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| status | done |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
