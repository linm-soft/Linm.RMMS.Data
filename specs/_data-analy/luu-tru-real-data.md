# Real-data — luu-tru (new_page · OfflineQueue `/luu-tru`)

| | |
|---|---|
| feature | `luu-tru` |
| title | [Mobile] Dữ liệu lưu trữ |
| role | `data_analy` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | `list` |
| mode | `feature_context` |
| taskId | `task_a94bf7d8` |
| at | `2026-11-19T11:51:23.000Z` |
| peer | `patrol-offline` · `web-rmms-offline` |

## Source (live · cite)

| Layer | Path | Finding |
|-------|------|---------|
| Web MFE | `OfflineQueuePage.tsx` · `replayOfflineQueue` | local list · replay check-ins · toast dual · **cấm** GET queue |
| BY-URL / URL-MAP | `/luu-tru` → `OfflineQueuePage` | packKind list · POST check-ins + offline-batch |
| BE Patrol | `POST api/v1/patrol/sessions/{id}/check-ins` | Live apply DB · `patrol.sessions.update` |
| BE Integration | `POST …/integration/sync/offline-batch` | SyncJob receipt · **không** apply check-ins |
| BFF mobile | catch-all proxy | same paths |
| iOS | `OfflineQueueStore` · `OfflineQueueRepositoryImpl.syncPending` | local + POST check-ins when sessionId+body |
| Android | `OfflineQueueStore` · repository parity | same |

## Sample — queue item (local store)

```json
{
  "id": "8f2a1c0e-….uuid",
  "kind": "checkIn",
  "title": "Điểm tuần · Km 12+300",
  "location": "QL.1 · Km 12+300",
  "content": "Nội dung: …",
  "timestamp": "2026-11-19 09:15:00",
  "isPending": true,
  "sessionId": "a1b2c3d4-….guid",
  "planPointLabel": "Km 12+300",
  "route": "QL.1",
  "lat": 10.7769,
  "lng": 106.7009,
  "accuracyM": 8.5,
  "distanceToPlanM": 12.0,
  "matchOk": true,
  "photoLocalIds": []
}
```

## Sample — POST check-ins body (wire PascalCase)

```json
{
  "PlanPointLabel": "Km 12+300",
  "Route": "QL.1",
  "Lat": 10.7769,
  "Lng": 106.7009,
  "AccuracyM": 8.5,
  "DistanceToPlanM": 12.0,
  "MatchOk": true,
  "Content": null,
  "PhotoLocalIds": []
}
```

## Sample — offline-batch receipt (optional · after replay OK)

```json
{
  "Partner": "Mobile Lưu trữ",
  "DeviceId": "<uuid>",
  "BatchId": "<uuid>",
  "RecordCount": 2,
  "Note": "luu-tru replay apply"
}
```

> **DoD:** `RecordCount` = số check-in **đã** POST 2xx — không phải số clear mù.

## Permissions

| Action | Permission |
|--------|------------|
| Replay check-in | `patrol.sessions.update` |
| Incident draft sync (P2) | `incident.incidents.create` |

## Anti-patterns (HARD)

- Clear local queue sau offline-batch **không** verify DB check-in
- Invent `GET …/queue` / `PatrolOfflineController` / typed CRUD
- App gọi `:5101` trực tiếp · ERP.* / Domains/Master
- Fake 200 / demo seed sau sync · `mfeStdUrl` / WebView
- Export toolbar trên list pack này
- Overwrite peer `patrol-offline-*` analy files

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| generatedAt | 2026-11-19T11:51:23.000Z |
| contentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
