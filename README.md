# Zayt & Field

## Run Zayt & Field locally

Install the frontend dependencies with `npm ci`. Start JSON Server 1.0.0-beta.15 against `data/db.json` in one terminal. In PowerShell:

```powershell
$env:NODE_ENV = "production"
json-server.cmd data/db.json --port 3000
```

Use the JSON Server executable installed on your machine. The production setting disables its file watcher. Restart the server after manually editing the database file. Use a copy of `data/db.json` for test writes and deletes.

In a separate terminal, run `npm run dev`. The frontend defaults to `http://localhost:3000`. To use a different API origin, set `VITE_API_URL` in `.env.local` and restart Vite.

Use `npm run lint` and `npm run build` to check the frontend. If Vite cannot launch its config loader on Windows, use `npm run build -- --configLoader native`.

JSON Server and the current login flow are for mock data. Public deployment requires a backend that authenticates requests and enforces account ownership.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
