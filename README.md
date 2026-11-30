# Zayt & Field

Zayt & Field is a responsive grocery storefront for browsing fresh produce and pantry staples. Shoppers can explore the catalog, save favorites, and try the checkout flow with demo data.

![Zayt & Field home page on a laptop and shop catalog on a phone](docs/storefront-preview.webp)

## Features

- Search, filter, and sort the catalog, then browse product details and image galleries.
- Save products to a wishlist and keep cart items between visits in the same browser.
- Try account registration, sign-in, address management, and order history.
- Place demo orders with cash on delivery.

## Tech stack

React, Vite, Bootstrap 5, React Router, React Icons, and JSON Server.

## Run locally

Use Node.js 24 and npm. From the project root, install the frontend dependencies and start the mock API in the first terminal.

```sh
npm ci
npx --yes json-server@1.0.0-beta.15 data/db.json --port 3000
```

If JSON Server 1.0.0-beta.15 is already installed globally, you can run `json-server data/db.json --port 3000` directly. Use `json-server.cmd` in PowerShell if script execution is restricted.

Start Vite in a second terminal and open the local URL it prints, usually `http://localhost:5173`.

```sh
npm run dev
```

The frontend uses `http://localhost:3000` for the API by default. To change it, set `VITE_API_URL` in `.env.local` and restart Vite.

JSON Server writes to the file it serves. Use a copy of `data/db.json` when testing registration, checkout, or account changes and pass that copy to the JSON Server command. Accounts and orders are for local demos. A public deployment needs a backend that authenticates requests and enforces account ownership.

## Project commands

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Build the storefront into `dist/` |
| `npm run preview` | Serve the production build locally |

If Vite cannot launch its config loader on Windows, append `-- --configLoader native` to the Vite npm command.
