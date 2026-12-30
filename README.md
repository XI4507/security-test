# Security interview — simple products API

Small product catalog used to show **missing authentication/authorization**. APIs are intentionally open: anyone can change data from Postman with no login.

## Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see products. Use Postman (or curl) against the APIs below.

## Try in Postman (no auth)

| Method | URL | Body |
|--------|-----|------|
| GET | `http://localhost:3000/api/products` | — |
| POST | `http://localhost:3000/api/products` | `{"name":"Hacked Item","price":0}` |
| DELETE | `http://localhost:3000/api/products/1` | — |

Refresh the home page after POST or DELETE.

## Interview prompts

1. Should `POST` and `DELETE` work without logging in?
2. What HTTP status would you return if the user is not logged in? Not allowed?
3. Look at `src/app/api/products/route.ts` — what would you add before changing data?

See also `snippets/unprotected-route.example.ts` for a short before/after sketch.

## Fix (discussion only)

- Check the user is logged in (`401`) before `POST` / `DELETE`.
- Check the user is an admin (`403`) if only staff may edit the catalog.