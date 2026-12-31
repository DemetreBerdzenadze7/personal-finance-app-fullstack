# Personal Finance App

A full-stack app for tracking transactions, setting budgets and saving money in pots. The design comes from the [Frontend Mentor](https://www.frontendmentor.io) "Personal finance app" challenge. I built the backend, authentication and tests around it.

New accounts start with sample transactions, so every page has data right after sign up.

## Features

- Sign up, log in and reset a password with a code sent by email
- Overview of balance, pots, budgets, transactions and recurring bills
- Transactions with search, sorting, category filter and pagination, all kept in the URL
- Budgets: create, edit and delete, with spending for the current month
- Pots: create, edit and delete, add or withdraw money from the balance
- Recurring bills with paid, upcoming and due soon status
- Responsive layout for mobile, tablet and desktop

## Tech stack

| Part     | Tools                                                                     |
| -------- | ------------------------------------------------------------------------- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, NextAuth                |
| Forms    | React Hook Form, Yup                                                      |
| Backend  | Node.js, Express 5, Mongoose, JWT                                         |
| Database | MongoDB Atlas                                                             |
| Email    | Brevo API                                                                 |
| Tests    | Vitest, React Testing Library, Playwright                                 |

## Run locally

You need Node.js 24 and a MongoDB database.

1. Copy `back/.env.example` to `back/.env` and `front/.env.example` to `front/.env`, then fill in the values.
2. Start the backend:

   ```bash
   cd back
   npm install
   npm run start:dev
   ```

3. Start the frontend in a second terminal:

   ```bash
   cd front
   npm install
   npm run dev
   ```

4. Open http://localhost:3000.

## Tests

Run these in `front`:

```bash
npm run test:run
npm run test:e2e
```

The end-to-end tests need an existing account. Put its email and password in `front/.env.test` as `E2E_EMAIL` and `E2E_PASSWORD`.

## Project structure

```
back/    Express API: routes, controllers, models, middlewares
front/   Next.js app: pages, components, lib, tests
```
