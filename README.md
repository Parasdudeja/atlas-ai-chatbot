# Atlas — AI Chatbot

A polished full-stack AI chatbot built with **React**, **Express**, and **Google Gemini** as a college capstone project. Designed to feel like a production SaaS product.

---

## Features

- **AI chat** — Gemini-powered responses with retry logic, timeout handling, and user-friendly error messages
- **Conversation history** — Create, rename, delete, and switch between conversations, all persisted to localStorage
- **Rich markdown rendering** — Code blocks with copy button, inline code, tables, links, and GFM formatting
- **Dark / light mode** — Fully themed with CSS custom properties, persisted preference
- **Responsive layout** — Collapsible sidebar on mobile, full two-panel layout on desktop
- **Typing indicator** — Animated dots while Atlas is responding
- **Rate limiting** — Server-side protection on the `/api/chat` endpoint
- **Accessibility** — Keyboard navigation, ARIA labels, visible focus states, reduced-motion support

---

## Tech Stack

| Layer     | Technology                              |
| --------- | --------------------------------------- |
| Frontend  | React 18, Vite, TailwindCSS, React Router |
| Backend   | Node.js, Express                        |
| AI        | Google Gemini (`@google/generative-ai`) |
| State     | React Context + `useReducer`-like hooks |
| Storage   | `localStorage` (client-side)            |

---

## Project Structure

```
atlas-ai-chatbot/
├── client/                    # React frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/        # UI components (MessageBubble, Sidebar, etc.)
│   │   ├── context/           # ThemeContext, ChatContext, ToastContext
│   │   ├── hooks/             # useLocalStorage, useChat
│   │   ├── layouts/           # LandingLayout, ChatLayout
│   │   ├── pages/             # LandingPage, ChatPage, NotFoundPage
│   │   ├── services/          # api.js — HTTP client for the backend
│   │   └── utils/             # generateId, formatDate
│   └── index.html
└── server/                    # Express backend
    └── src/
        ├── config/            # env.js — environment variable access
        ├── controllers/       # chatController.js
        ├── middleware/        # validateRequest.js, errorHandler.js
        ├── routes/            # chatRoutes.js, healthRoutes.js
        ├── services/          # geminiService.js — all AI communication
        └── utils/             # logger.js, ApiError.js, asyncHandler.js
```

---

## Installation & Setup

### Prerequisites

- Node.js ≥ 18
- A [Gemini API key](https://aistudio.google.com/app/apikey) (free tier available)

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd atlas-ai-chatbot
```

### 2. Install dependencies

```bash
# Install all dependencies at once
npm run install:all
```

Or manually:

```bash
cd client && npm install
cd ../server && npm install
```

### 3. Configure environment variables

**Server** — create `server/.env`:

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-1.5-flash
CLIENT_ORIGIN=http://localhost:5173
```

**Client** — create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 4. Start the development servers

```bash
# From the root — starts both client and server
npm run dev
```

Or individually:

```bash
npm run dev:server   # Express on :5000
npm run dev:client   # Vite on :5173
```

Open **http://localhost:5173** in your browser.

---

## API Reference

### `POST /api/chat`

Send a message and receive an AI reply.

**Request body:**
```json
{
  "message": "How does async/await work?",
  "history": [
    { "role": "user", "content": "Hello" },
    { "role": "assistant", "content": "Hi! How can I help?" }
  ]
}
```

**Success response (200):**
```json
{
  "success": true,
  "data": {
    "reply": "async/await is syntactic sugar over Promises..."
  }
}
```

**Error response:**
```json
{
  "success": false,
  "error": {
    "code": "EMPTY_INPUT",
    "message": "Message cannot be empty."
  }
}
```

### `GET /api/health`

Returns server uptime. Useful for health checks.

---

## Error Handling

| Scenario             | Behaviour                                       |
| -------------------- | ----------------------------------------------- |
| Empty input          | 400 with `EMPTY_INPUT` code, validated on server |
| Invalid API key      | 401 with clear user-facing message              |
| Network timeout      | Retries once, then 504 with friendly message    |
| Rate limited (429)   | 429 propagated to client with explanation       |
| Unexpected error     | 500 with generic message; stack hidden in prod  |

---

## Screenshots

> _Add screenshots here after running the project._

| Landing Page | Chat Interface |
| ------------ | -------------- |
| _(screenshot)_ | _(screenshot)_ |

---

## Future Scope

- [ ] **Streaming responses** — Stream tokens incrementally instead of waiting for the full reply
- [ ] **Authentication** — User accounts with server-side conversation storage (PostgreSQL)
- [ ] **File uploads** — Send images to Gemini Vision for analysis
- [ ] **Conversation search** — Full-text search across saved conversations
- [ ] **Export** — Download conversations as Markdown or PDF
- [ ] **Custom personas** — Let users configure the system prompt and AI name

---

## License

MIT — free to use and adapt for educational purposes.
