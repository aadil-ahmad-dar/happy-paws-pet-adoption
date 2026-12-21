# Backend API

- `GET /health` – server/database status
- `GET /api/pets` – list pets from MongoDB collection `pets`
- `POST /api/adoptions` – save an adoption to collection `adoptions`

Expected POST JSON:
```json
{
  "customer_name": "Customer Name",
  "pet_id": "MongoDB pet _id",
  "adoption_date": "2026-12-22",
  "total_fee": 700
}
```

The pet collection must contain documents with `name`, `type`, `age`, and `fee` fields.
