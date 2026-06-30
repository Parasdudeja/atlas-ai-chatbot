<div align="center">

# 🤖 Atlas AI Chatbot

### A modern full-stack AI chatbot powered by Google Gemini

[![React](https://img.shields.io/badge/React-19-blue?logo=react)]()
[![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)]()
[![Vite](https://img.shields.io/badge/Vite-Frontend-purple?logo=vite)]()
[![Gemini](https://img.shields.io/badge/Google-Gemini-orange?logo=google)]()
[![License](https://img.shields.io/badge/License-MIT-brightgreen)]()

A responsive AI chatbot built using **React**, **Node.js**, **Express**, and **Google Gemini**. It provides a clean ChatGPT-inspired interface with markdown rendering, syntax-highlighted code blocks, conversation history, and robust backend error handling.

</div>

---

# ✨ Features

- 🤖 Google Gemini AI integration
- 💬 Natural conversations
- 📝 Markdown support
- 💻 Syntax-highlighted code blocks
- ⚡ Fast React + Vite frontend
- 🔒 Secure backend API
- 🌙 Modern dark UI
- 📱 Responsive design
- ⚠️ Robust error handling
- 🔄 Retry mechanism for failed AI requests
- 🛡️ API validation
- 📜 Clean project architecture

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- JavaScript
- CSS

## Backend

- Node.js
- Express.js

## AI

- Google Gemini API

## Development Tools

- Git
- GitHub
- VS Code
- npm

---

# 📂 Project Structure

```
atlas-ai-chatbot/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   │
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── server.js
│
├── README.md
└── package.json
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/atlas-ai-chatbot.git

cd atlas-ai-chatbot
```

---

## Install Dependencies

### Root

```bash
npm install
```

### Client

```bash
cd client
npm install
```

### Server

```bash
cd ../server
npm install
```

---

# 🔑 Environment Variables

Create:

```
server/.env
```

Add:

```env
PORT=5000

GEMINI_API_KEY=YOUR_API_KEY

GEMINI_MODEL=gemini-2.5-flash

CLIENT_ORIGIN=http://localhost:5173
```

Get your Gemini API key from:

https://aistudio.google.com/app/apikey

---

# ▶️ Run Locally

From project root

```bash
npm run dev
```

Or separately

### Backend

```bash
cd server

npm run dev
```

### Frontend

```bash
cd client

npm run dev
```

Open

```
http://localhost:5173
```

---

# 🧠 Architecture

```
                User
                  │
                  ▼
          React Frontend
                  │
          HTTP Requests
                  │
                  ▼
          Express Backend
                  │
        Gemini Service Layer
                  │
                  ▼
        Google Gemini API
                  │
                  ▼
          AI Response
                  │
                  ▼
          React UI
```

---

# ⚙️ API

## Health Check

```
GET /api/health
```

Response

```json
{
  "success": true,
  "data": {
    "status": "ok"
  }
}
```

---

## Chat

```
POST /api/chat
```

Example Request

```json
{
  "message": "Explain React Hooks."
}
```

---

# Error Handling

The backend handles

- Invalid API key
- Network failures
- Gemini timeouts
- Empty AI responses
- Rate limiting
- Invalid requests

---

# Future Improvements

- Streaming AI responses
- Image generation
- File uploads
- Voice input
- Chat history database
- Authentication
- Multiple AI models
- Theme customization
- Export conversations
- Docker support

---

# 📈 Performance

- Lazy Gemini client initialization
- Retry mechanism
- Request timeout
- Clean error handling
- Optimized React rendering

---

# 🔒 Security

- Environment variables
- CORS protection
- Request validation
- API key isolation
- Secure backend architecture

---

# 👨‍💻 Author

**Paras**

GitHub:

https://github.com/YOUR_USERNAME

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!

---

# 📄 License

This project is licensed under the MIT License.