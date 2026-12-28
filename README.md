# Dev by Manan

My portfolio website, with a custom admin area (CMS) for updating it without changing code.

**[See it live](https://dev-by-manan.netlify.app)**

![Home page](docs/images/home.png)

## What it does

**For visitors**
- Projects with tag filters and a detail view, plus skills and experience
- Contact form and a resume download
- Light and dark themes, and reduced motion for people who ask for it

**For the admin**
- Add, edit and delete projects, skills and experience
- Edit the site's text and links
- Read contact messages

## How it works

```mermaid
flowchart LR
    V[Visitor] --> P[Next.js pages]
    A[Admin] -->|login token| D[CMS dashboard]
    P --> R[API routes]
    D --> R
    R --> N[(Neon Postgres)]
```

The pages, CMS and API are one Next.js app in [`frontend/`](frontend), hosted on Netlify.

## Security

- Admin passwords are stored only as bcrypt hashes.
- The admin API checks a signed token (JWT) on every request. If the signing secret is missing, it refuses the request instead of using a default.
- Login errors don't reveal whether the username exists.

## Tech

Next.js 14, TypeScript, Tailwind CSS, Neon Postgres, JWT, Netlify

## Run it

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` first; [the example file](frontend/.env.example) explains each value.

## Good to know

- `backend/` is the first version of the API, written in Flask. The live site doesn't use it.
- The Postgres tables aren't scripted yet. `backend/migrations` is for SQL Server, so a new Postgres database needs the tables created by hand.
- There are no automated tests yet.
