# Multi-Source Intelligence Fusion Dashboard

A production-ready MERN stack application for ingesting and visualizing OSINT, HUMINT, and IMINT geospatial records on an interactive map.

## Folder Structure

```text
multi-source-intelligence-fusion-dashboard/
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── api/
│       │   └── dataApi.js
│       ├── components/
│       │   ├── Header.jsx
│       │   ├── IntelligenceMap.jsx
│       │   ├── Sidebar.jsx
│       │   ├── StatCard.jsx
│       │   └── UploadPanel.jsx
│       ├── styles/
│       │   └── index.css
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── .env.example
│   ├── package.json
│   ├── uploads/
│   │   └── .gitkeep
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       │   ├── db.js
│       │   └── multer.js
│       ├── constants/
│       │   └── intelligenceTypes.js
│       ├── controllers/
│       │   ├── intelligenceController.js
│       │   └── uploadController.js
│       ├── data/
│       │   └── sampleIntelligenceData.js
│       ├── middlewares/
│       │   ├── asyncHandler.js
│       │   ├── errorHandler.js
│       │   └── notFound.js
│       ├── models/
│       │   └── IntelligencePoint.js
│       ├── routes/
│       │   ├── intelligenceRoutes.js
│       │   └── uploadRoutes.js
│       ├── services/
│       │   ├── fileParserService.js
│       │   └── intelligenceService.js
│       └── utils/
│           └── ApiError.js
├── sample-data/
│   ├── intelligence-sample.csv
│   └── intelligence-sample.json
└── README.md
```

## Backend Highlights

- Express + MongoDB backend with clean MVC-style separation.
- `GET /api/data` returns all records and accepts an optional `type` query.
- `POST /api/upload` accepts CSV, JSON, and image uploads.
- CSV/JSON files are parsed into MongoDB-ready intelligence points.
- Image uploads are saved locally in `server/uploads/` and exposed through `/uploads/...`.
- Dummy records auto-seed when the database is empty.

## Frontend Highlights

- React + Vite frontend with a responsive intelligence dashboard.
- Leaflet map renders live markers using `lat` and `lng`.
- Marker popups display image, description, and source type.
- Analysts can filter the operational picture by `OSINT`, `HUMINT`, or `IMINT`.
- Upload panel supports CSV, JSON, and direct image ingestion.

## API Contract

### `GET /api/data`

Optional query:

- `type=OSINT|HUMINT|IMINT`

Success response:

```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "661111111111111111111111",
      "type": "OSINT",
      "lat": 28.6139,
      "lng": 77.209,
      "description": "Open-source chatter indicates an unusual logistics buildup.",
      "imageUrl": "https://placehold.co/600x400/11243a/f7f7f2?text=OSINT+Signal"
    }
  ]
}
```

### `POST /api/upload`

Form-data:

- `file`: required
- For image uploads only: `type`, `lat`, `lng`, `description`

CSV/JSON rows should follow:

```json
{
  "type": "OSINT",
  "lat": 28.6139,
  "lng": 77.209,
  "description": "Open-source report",
  "imageUrl": "https://example.com/image.jpg"
}
```

## Setup Instructions

### 1. Backend

```bash
cd /Users/akashyadav/Documents/Java_Project/Attendence_Management_System_OOPS/multi-source-intelligence-fusion-dashboard/server
cp .env.example .env
npm install
npm run dev
```

Default backend URL: `http://localhost:5001`

### 2. Frontend

```bash
cd /Users/akashyadav/Documents/Java_Project/Attendence_Management_System_OOPS/multi-source-intelligence-fusion-dashboard/client
cp .env.example .env
npm install
npm run dev
```

Default frontend URL: `http://localhost:5173`

### 3. MongoDB

Make sure MongoDB is running locally and that `MONGODB_URI` in `server/.env` points to your database.

## Sample Upload Files

```csv
type,lat,lng,description,imageUrl
OSINT,19.076,72.8777,Port chatter suggests late-night movements,https://placehold.co/600x400/11243a/f7f7f2?text=OSINT
HUMINT,40.7128,-74.006,Source report indicates fresh courier traffic,https://placehold.co/600x400/193549/f7f7f2?text=HUMINT
IMINT,35.6762,139.6503,Imagery identifies new rooftop equipment,https://placehold.co/600x400/7b1e24/f7f7f2?text=IMINT
```

Ready-to-upload samples are included in:

- `/Users/akashyadav/Documents/Java_Project/Attendence_Management_System_OOPS/multi-source-intelligence-fusion-dashboard/sample-data/intelligence-sample.csv`
- `/Users/akashyadav/Documents/Java_Project/Attendence_Management_System_OOPS/multi-source-intelligence-fusion-dashboard/sample-data/intelligence-sample.json`

## Environment Variables

### `server/.env`

- `PORT`
- `MONGODB_URI`
- `CLIENT_URL`
- `MAX_FILE_SIZE_MB`

### `client/.env`

- `VITE_API_BASE_URL`

## Deployment Guide

### Recommended Hosting

- Frontend: Vercel
- Backend: Render Web Service
- Database: MongoDB Atlas

This split is the cleanest fit for the current codebase.

### Why Not Deploy This Backend on Vercel Right Now?

The backend currently stores uploaded images in `server/uploads/`.

- Vercel Functions use a read-only filesystem with only temporary `/tmp` scratch space.
- That means local uploaded files will not persist the way this app currently expects.

For production, switch image storage to Cloudinary, Amazon S3, or Vercel Blob before moving the backend to Vercel.

### Backend Note for Render

Render services use an ephemeral filesystem by default.

- If you keep local file uploads, uploaded files can disappear on restart or redeploy.
- For production, use cloud object storage or a paid Render persistent disk.

### GitHub to Vercel + Render Flow

#### 1. Push this project to GitHub

From the project root:

```bash
cd /Users/akashyadav/Documents/Java_Project/Attendence_Management_System_OOPS/multi-source-intelligence-fusion-dashboard
git init
git add .
git commit -m "Initial deployment-ready MSIF dashboard"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

#### 2. Deploy the backend on Render

Option A: Dashboard

1. Create a new Web Service in Render
2. Connect your GitHub repository
3. Set `Root Directory` to `server`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `MONGODB_URI`
   - `CLIENT_URL`
   - `MAX_FILE_SIZE_MB=10`

Option B: Blueprint

This repo already includes [render.yaml](/Users/akashyadav/Documents/Java_Project/Attendence_Management_System_OOPS/multi-source-intelligence-fusion-dashboard/render.yaml:1), so you can import it as a Render Blueprint and then fill in the secret env vars in the Render dashboard.

#### 3. Deploy the frontend on Vercel

1. Import the same GitHub repository into Vercel
2. Set the project `Root Directory` to `client`
3. Framework preset: `Vite`
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add environment variable:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com/api`

#### 4. Update backend CORS

In Render, set:

```bash
CLIENT_URL=https://<your-vercel-project>.vercel.app
```

If you later add a custom domain, update `CLIENT_URL` to that final domain.

#### 5. MongoDB Atlas

Make sure Atlas allows your deployed backend to connect, and use your Atlas connection string in:

```bash
MONGODB_URI=mongodb+srv://...
```

#### 6. Redeploy frontend after backend URL is ready

Once Render gives you the backend URL, update `VITE_API_BASE_URL` in Vercel and redeploy the frontend.

### Production Recommendation

Before going fully live, I recommend one more backend improvement:

- replace local image uploads with Cloudinary, Amazon S3, or Vercel Blob

That will make uploads reliable across redeploys and restarts.

# project-
