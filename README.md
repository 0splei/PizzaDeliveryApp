# Papa Gino's Pizza

A React frontend for ordering pizza. Choose a pizza and size, review the cart total, check out, and open a past order to see its items and prices.

I built the frontend in [src/](src/). The [api/](api/) directory contains a prebuilt Fastify server and SQLite database provided for the project.

## Run locally

Use Node.js 22.12 or later in the 22.x series, or Node.js 24.x, with npm. Run the following commands from the repository root.

Install both sets of dependencies once.

```sh
npm ci
npm --prefix api ci
```

Start the API in one terminal.

```sh
npm --prefix api start
```

Start the frontend in a second terminal.

```sh
npm run dev
```

Open the URL Vite prints, usually [http://localhost:5173](http://localhost:5173). Keep both terminals running. Vite forwards requests for data, styles, and images to the API on port 3000.

## Explore the app

| Route | What you can do |
| --- | --- |
| `/` | View the pizza of the day and navigate to the other pages. |
| `/order` | Choose a pizza and size, add it to the cart, and check out. |
| `/past` | Browse previous orders and select an order ID to open its details. |
| `/contact` | Submit a name, email address, and message. The local API logs the submission without sending email. |

The API adds a five-second delay when loading the order history. Checkout writes orders to the included `api/pizza.sqlite` file, so Git may show local changes to that file.

## Frontend

- **React 19** manages the cart with shared state and context.
- **TanStack Router** loads page components from [src/routes/](src/routes/).
- **TanStack Query** caches past orders and tracks contact form submissions.
- **Vitest**, **React Testing Library**, and **Happy DOM** run the [frontend tests](src/__tests__/).

## Development commands

Run these from the repository root.

| Command | Purpose |
| --- | --- |
| `npm test` | Watch for changes and rerun tests. |
| `npm test -- --run` | Run the test suite once. |
| `npm run test:ui` | Open the Vitest UI. |
| `npm run coverage -- --run` | Generate coverage reports, including `coverage/index.html`. |
| `npm run lint` | Check the code with ESLint. |
| `npm run format` | Format JavaScript and JSX files in `src/` with Prettier. |
| `npm run build` | Build the frontend into `dist/`. |
| `npm run preview` | Preview the built frontend locally. Keep the API running. |
