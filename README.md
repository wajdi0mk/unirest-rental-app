# UniRent (repository: unirest-rental-app)

A small student housing website for Tunisia. Owners post listings, students filter them and write to the owner. This is a minimum viable version, built as a portfolio project. All the demo data is invented.

![Listings page with the city and rent filters](docs/listings.png)

## What it does

- Lists homes, with filters by city and maximum monthly rent in TND. The filters are kept in the URL and applied in the MongoDB query.
- Shows a page for each listing.
- Sign up, log in and log out with an email and a password.
- Logged-in users can post a listing and delete their own.
- Logged-in users can send a message to the owner of a listing. Owners read the messages they received on one page.
- Works on phones and desktops, with light and dark themes.

## Stack

- Next.js 16 (App Router, Server Components and Server Actions), React 19, JavaScript
- MongoDB with the official Node.js driver
- Tailwind CSS 4 and one shadcn/ui button
- bcryptjs (password hashing), jose (signed session cookie), Zod (validation)
- Vitest and mongodb-memory-server (tests)

## Run it locally

Tested on Linux with Node.js 26 and npm 12.

1. Install the packages and create your settings file:

   ```bash
   npm install
   cp .env.example .env.local
   ```

2. Open `.env.local` and fill in `SESSION_SECRET` and `SEED_PASSWORD`. The file explains both.

3. Start a temporary local MongoDB and leave it running. The first run downloads MongoDB (about 90 MB). The data is lost when you stop it.

   ```bash
   npm run db
   ```

   If you already have MongoDB, skip this step and set `MONGODB_URI` instead.

4. In a second terminal, add the demo data and start the app:

   ```bash
   npm run seed
   npm run dev
   ```

5. Open `http://localhost:3000`. You can log in as `owner1@example.com`, `owner2@example.com` or `student@example.com` with your `SEED_PASSWORD`.

Running `npm run seed` again replaces the demo accounts, their listings and their messages. Other accounts are not changed.

## Check the code

```bash
npm run lint
npm test
npm run build
```

The tests start their own temporary MongoDB and never use `MONGODB_URI` from your settings. They cover the filters, sign up, log in, sessions and the ownership checks.

## How it is organised

| Folder | Content |
|---|---|
| `src/app` | Pages, plus the loading, error and "not found" states |
| `src/app/actions` | Server Actions: what happens when a form is submitted |
| `src/lib` | Database queries, sessions and validation |
| `src/components` | Header, forms and cards |
| `scripts` | Local database and demo data |
| `tests` | Automated tests |

Submitting a form follows the same path everywhere: the form calls a Server Action, the action checks the session, validates the fields with Zod, then calls a function in `src/lib` that runs the query.

## Security

- Passwords are hashed with bcrypt (cost 12).
- The session is a signed token in an `httpOnly`, `SameSite=Lax` cookie that lasts 7 days. It is also `Secure` in production.
- `SESSION_SECRET` has no default value. If it is missing or too short, every request fails with an error.
- Form and URL values must be text of the expected format, so MongoDB operators never reach a query.
- The owner of a listing always comes from the session, never from the form. Deleting checks the owner inside the query.
- Login errors do not say whether the email or the password was wrong.
- Other users never see your email address, only your name.
- Next.js rejects a Server Action sent from another website by comparing the `Origin` and `Host` headers. `SameSite=Lax` also keeps the cookie out of those requests.

## Known limits

- **There is no rate limiting**, so nothing slows down password guessing or spam. Add it before real use.
- There is no email verification or password reset. The sign up form does tell you if an email already has an account.
- Logging out removes the cookie from the browser, but a copied cookie would stay valid until it expires.
- Listings cannot be edited. There is no pagination: pages show the newest 60 listings and 100 messages.
- Owners cannot reply inside the app.
- The page of a deleted listing shows "Page not found" but is sent with status 200, because the loading state is sent first.

## Not built

Roommate matching, booking, payments, maps, image upload (the pictures are placeholder drawings), real-time chat and an admin panel.

## Deploy with Vercel and MongoDB Atlas (untested)

These steps have not been tried with this project yet.

1. In MongoDB Atlas, create a cluster and a database user that can only read and write the `unirent` database.
2. In the Atlas network settings, allow access from anywhere (`0.0.0.0/0`), because Vercel does not use fixed addresses by default. The database password is then the main protection, so make it long and random.
3. Copy the connection string and add the database name before the `?`, for example `...mongodb.net/unirent?...`.
4. In Vercel, import the GitHub repository. Add `MONGODB_URI` and a new `SESSION_SECRET` as environment variables, then deploy.
5. Optional: to add the demo data, put the Atlas address in your local `.env.local`, run `npm run seed`, then change it back. Anyone who knows the `SEED_PASSWORD` can use the demo accounts.

## Author

Wajdi, [@wajdi0mk](https://github.com/wajdi0mk)
