# Valentine Timeline Website

A complete full-stack romantic website with:

- Next.js App Router frontend (`frontend/`)
- Node.js + Express + Multer backend (`backend/`)
- CSS-only styling and animations

## Project flow

1. Landing page (`/`)
2. Timeline page (`/timeline`)
3. Valentine question page with moving `NO` and door animation (`/valentine`)
4. Scrollable love road + upload + gallery + music (`/journey`)
5. Final heart reveal (`/final`)

## Backend setup

```bash
cd backend
npm install
npm run dev
```

Runs at `http://localhost:5000`.

API endpoints:

- `POST /api/upload` (field name: `image`)
- `GET /api/images`
- static files: `/uploads/<filename>`

## Frontend setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Runs at `http://localhost:3000`.

`frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Song file

Place your mp3 in `frontend/public/song.mp3`.

## Upload rules

- Allowed: `png`, `jpg`, `jpeg`, `webp`
- Max size: `10MB`
- Saved to `backend/uploads`
# ValentineWebsite
