# SkyGat Gateway Control Plane

Vue 3 + TypeScript + Vite + TailwindCSS + Pinia + Vue Router

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_USE_MOCK` | `true` | Whether to use mock data. Set `false` to connect to real backend API. |
| `VITE_API_BASE_URL` | `/api/v1` | Base URL for backend API endpoints. |

## Development

```bash
# Install dependencies
npm install

# Start dev server (default port 3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Switching to Real Backend

1. Set `VITE_USE_MOCK=false` in `.env`
2. Update `VITE_API_BASE_URL` to your backend URL
3. Restart dev server

The frontend uses a schema layer (`src/schema/`) with Zod validation and mapper functions (`src/schema/gateway.mapper.ts`) to transform API DTOs to domain models. When backend API is ready, only the mapper layer needs updates — pages and components remain unchanged.

## Project Structure

```
src/
  schema/          ← Zod schemas + mapper functions (domain contract)
  mock/            ← Mock data (delete when backend is ready)
  api/             ← API layer with mock/real switching
  stores/          ← Pinia stores
  components/      ← Reusable UI components
  pages/           ← Page components
  layouts/         ← Layout components
```