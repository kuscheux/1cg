# 1CG Website

Next.js App Router site for 1CG commercial glazing and facade work.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase

Copy `.env.example` to `.env.local` and provide:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

The service role key is server-only and must not be committed.

## Checks

```bash
npm run lint
npm run build
```
