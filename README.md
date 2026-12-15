# UniRent (repository: unirest-rental-app)

Early prototype of a student housing website. This is a UI shell only: the project is at the starting point and most of the product does not exist yet.

The app header reads "UniRent"; the repository is named `unirest-rental-app`.

## What is in the code

Built with Next.js (App Router), React and Tailwind CSS. About 100 lines of application code.

- A header with the UniRent logo and three placeholder navigation links (Home, Marketplace, Student Community) that point to `#`.
- A light/dark theme toggle (`next-themes`).
- Login and Sign Up buttons. They are visual only and have no handlers.
- A small set of UI components in the shadcn/ui style (`components.json`, `src/components/ui/button.jsx`).

## What is not built

Property listings, search and filters, property detail pages, booking or inquiry forms, authentication, a backend and a database. None of these exist in the code yet.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Author

Wajdi, [@wajdi0mk](https://github.com/wajdi0mk)
