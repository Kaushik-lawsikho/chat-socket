# Realtime Chat POC (Socket.io + Express)

Lightweight proof-of-concept demonstrating realtime messaging using Socket.io. Attractive single-page UI with instant broadcast to all connected clients.

## Run locally

```bash
npm install
npm start
```

Then open `http://localhost:3000` in multiple tabs or devices to see realtime updates.

## Features
- Instant message delivery to all connected users
- Minimal server using Express + Socket.io
- Tangy, modern UI built with vanilla HTML/CSS/JS
- No persistence/auth, focused purely on realtime

## Project structure
```
/public
  index.html
  styles.css
  script.js
server.js
```

## Notes
- Messages are not stored; refreshing clears the chat
- Display name is optional and limited to 40 chars
