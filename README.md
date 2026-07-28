# E-Commerce Web App

Full-stack React + Node.js + Express + MySQL e-commerce project generated from the Codex build plan.

## Stack

- Client: React 18, Vite, React Router, Zustand, Axios, Tailwind CSS
- Server: Node.js, Express, MySQL via `mysql2`, JWT auth, bcryptjs, Zod

## Setup

```bash
cd server
copy .env.example .env
npm install
```

Edit `server/.env` with your local MySQL password and JWT secret.

```bash
mysql -u root -p
source server/database/schema.sql
exit
```

```bash
cd ../client
copy .env.example .env
npm install
```

## Run

Terminal 1:

```bash
cd server
npm run dev
```

Terminal 2:

```bash
cd client
npm run dev
```

Default admin:

- Email: `admin@store.com`
- Password: `admin123`

