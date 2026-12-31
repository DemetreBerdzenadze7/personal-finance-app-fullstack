# Personal Finance App

A full-stack web app for keeping track of money: see your balance, follow your spending, set monthly budgets and save towards goals in pots.

**[Open the live app](https://personal-finance-app-fullstack-tan.vercel.app)** (the first load can take up to a minute, because the free server sleeps when nobody uses it)

![Overview page with balance, pots, budgets, transactions and recurring bills](docs/screenshots/overview.png)

The visual design comes from the [Frontend Mentor](https://www.frontendmentor.io) "Personal finance app" challenge. The API, database, authentication, password reset emails and automated tests are additions to it.

**Trying it takes one minute:** create an account and it is filled with 49 sample transactions dated back from today, so every page has something to show.

## Pages

| Transactions | Budgets |
| --- | --- |
| ![Transactions page with search, sorting and category filter](docs/screenshots/transactions.png) | ![Budgets page with a spending chart and budget cards](docs/screenshots/budgets.png) |
| **Pots** | **Recurring bills** |
| ![Pots page with saving goals](docs/screenshots/pots.png) | ![Recurring bills page with a summary and a list of bills](docs/screenshots/recurring-bills.png) |

| Tablet | Mobile |
| --- | --- |
| <img src="docs/screenshots/tablet.png" alt="Budgets page on a tablet" height="480"> | <img src="docs/screenshots/mobile.png" alt="Overview page on a phone" height="480"> |

## What you can do

- **Account:** sign up, log in, and reset a forgotten password with a 6-digit code sent by email
- **Transactions:** search, sort, filter by category and move between pages
- **Budgets:** create, edit and delete budgets, and see how much of each one is spent this month
- **Pots:** create saving goals, then add money from the balance or withdraw it back
- **Recurring bills:** see which monthly bills are paid, upcoming or due soon

## Tech stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, NextAuth, React Hook Form, Yup
- **Backend:** Node.js, Express 5, MongoDB with Mongoose, JWT, bcrypt, Brevo email API
- **Tests:** Vitest, React Testing Library, Playwright
- **Hosting:** Vercel for the website, Render for the API, MongoDB Atlas for the database

## How it works

```mermaid
flowchart LR
  Browser -->|pages| Next[Next.js]
  Browser -->|create, edit, delete| API[Express API]
  Next -->|loads data with the user's token| API
  API --> DB[(MongoDB)]
  API -->|reset code| Brevo[Brevo email]
```

Next.js loads the data for each page on the server. Forms in the browser call the API directly, then refresh the page data.

Some details worth a look:

- **The page appears before its data.** The menu and title are prerendered, and the user's data streams in after them ([`budgets/page.tsx`](front/app/budgets/page.tsx)).
- **Filters live in the URL.** A filtered transactions list survives a reload and works with the back button ([`urlParams.ts`](front/lib/urlParams.ts)).
- **Independent queries run in parallel.** This halved the response time of the budgets and overview endpoints when measured locally, from about 165 ms to 85 ms ([`budgetsWithSpent.js`](back/utils/budgetsWithSpent.js)).
- **Reset codes are hard to guess.** Each code expires after 10 minutes and stops working after 5 attempts ([`userControllers.js`](back/controllers/userControllers.js)).
- **Expired sessions go back to the login page** instead of showing an error ([`proxy.ts`](front/proxy.ts)).

## Tests

- **52 unit and component tests** for formatting, validation, sorting, forms, search and the menu
- **12 end-to-end checks** in a real browser: login, protected pages, and the full life of a budget and a pot

```bash
cd front
npm run test:run
npm run test:e2e
```

The end-to-end tests need the setup below, Chromium (`npx playwright install chromium`) and an existing account. Put its email and password in `front/.env.test` as `E2E_EMAIL` and `E2E_PASSWORD`.

## Run it locally

You need Node.js 24 and a MongoDB database.

1. Clone the repository and create the env files:

   ```bash
   git clone https://github.com/DemetreBerdzenadze7/personal-finance-app-fullstack.git
   cd personal-finance-app-fullstack
   cp back/.env.example back/.env
   cp front/.env.example front/.env
   ```

2. Fill in the empty values:

   | File | Variable | Value |
   | --- | --- | --- |
   | `back/.env` | `DB_URL` | MongoDB connection string |
   | `back/.env` | `JWT_SECRET` | any long random string |
   | `back/.env` | `EMAIL_USER`, `BREVO_API_KEY` | sender address and Brevo key, only needed for password reset |
   | `front/.env` | `NEXTAUTH_SECRET` | another long random string |

3. Start the API:

   ```bash
   cd back
   npm install
   npm run start:dev
   ```

4. Start the website in a second terminal:

   ```bash
   cd front
   npm install
   npm run dev
   ```

5. Open http://localhost:3000 and create an account.

<details>
<summary><strong>API endpoints</strong></summary>

All routes start with `/api`. Everything except `/health` and `/users` needs an `Authorization: Bearer <token>` header.

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/health` | Checks that the server is running |
| POST | `/users/sign-up` | Creates an account with sample data |
| POST | `/users/sign-in` | Returns a token |
| POST | `/users/forgot-password` | Emails a reset code |
| PATCH | `/users/reset-password` | Sets a new password |
| GET | `/overview` | Returns everything for the first page |
| GET | `/transactions` | Accepts `search`, `category`, `sort`, `page` and `limit` |
| GET, POST | `/budget` | Lists or creates budgets |
| PATCH, DELETE | `/budget/:id` | Edits or deletes a budget |
| GET, POST | `/pots` | Lists or creates pots |
| PATCH, DELETE | `/pots/:id` | Edits or deletes a pot |
| PATCH | `/pots/:id/add` | Moves money from the balance to a pot |
| PATCH | `/pots/:id/withdraw` | Moves money from a pot to the balance |
| GET | `/recurring-bills` | Returns bills and their summary |

</details>

## Author

**Demetre Berdzenadze**, full-stack developer · [GitHub](https://github.com/DemetreBerdzenadze7)
