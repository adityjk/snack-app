# snack-app

An Express API for a snack catalogue: products with image upload, backed by Postgres.

## What is here

```
server/           Express 5 API
  server.js       app wiring: helmet, cors, morgan, json body, /api/products, /api/upload
  routes/         product and upload routers
  controller/     product logic and queries
  db.js           pg Pool built from DB_USER / DB_HOST / DB_NAME / DB_PASS / DB_PORT
client/           empty — the frontend never landed
```

## Run it

```bash
cd server
npm install
cp .env.example .env    # DB_* plus Cloudinary credentials for uploads
npm run dev             # nodemon server.js
```

Endpoints: `GET /` (health text), `GET /test`, `GET/POST /api/products`, `POST /api/upload`.

## What changed

`node_modules/` had been committed — 2,300+ files of dependencies inside the repository. It is untracked now and ignored, which also makes the real diff of this project readable for the first time.

## Known limits

- **No tests.** `npm test` is still the default npm stub that exits 1.
- `client/` is an empty directory: the API has no consumer in this repo.
- Uploads depend on Cloudinary credentials; without them `/api/upload` fails at runtime.
- No authentication on any route.
- The database schema lives only in the queries in `controller/`; there is no migration file.

## License

ISC (as declared in `server/package.json`).
