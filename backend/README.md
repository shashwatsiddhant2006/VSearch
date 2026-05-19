# VSearch Backend (JavaScript)

This backend is intentionally isolated from the existing frontend so no frontend files need to be changed.

## Run

```bash
cd backend
npm install
npm run dev
```

Server default URL: `http://localhost:4000`

## API Routes

- `GET /api/health`
- `GET /api/search?q=react&type=all`
- `GET /api/projects`
- `GET /api/projects/:projectId`
- `POST /api/projects`
- `GET /api/profiles`
- `GET /api/profiles/:userId`
- `GET /api/notifications?userId=viewer`
- `PATCH /api/notifications/:id/read`
- `GET /api/community/posts?tab=latest`
- `POST /api/community/posts`

## Notes

- Data is stored in-memory and resets on server restart.
- This contract is designed to match the entities already present in the frontend: projects, profiles, search, notifications, and community posts.
