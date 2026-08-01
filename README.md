# EcoCash Loan Flow Clone

React and Node clone of the EcoCash instant loan application flow.

## Apps

- `client/`: Vite + React frontend that clones the single deployed page and its internal step screens.
- `server/`: Express + Socket.IO backend that mirrors the same event contract used by the frontend.

## Run locally

```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend runs on `http://localhost:4000`.

## Build

```bash
npm run build
```

## Production deployment

- Frontend: deploy the `client` app as a static site on Vercel.
- Backend: deploy the `server` app on Render or another Node host that supports WebSockets.
- Set `VITE_SOCKET_URL` in Vercel to the backend URL, e.g. `https://your-render-app.onrender.com`.
- Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in the backend environment for Telegram notifications.

## Notes

- The deployed target exposes one public route at `/`; the later user-visible screens are internal step states, not separate URLs.
- The backend verification flow is simulated locally because the deployed service does not expose its original server implementation.
- Country dialing code is Zimbabwe (`+263`) with a 9-digit local number input.
- Loan amount range is `USD 100` to `USD 5,000`.