import { Link } from "react-router-dom";

const DEMO_MESSAGES = [
  { role: "user", content: "Can you explain how async/await works in JavaScript?" },
  {
    role: "assistant",
    content:
      "async/await is syntactic sugar over Promises. Marking a function async means it always returns a Promise — and inside it, you can use await to pause execution until a Promise resolves, keeping your code looking synchronous and easy to read.",
  },
  { role: "user", content: "How does error handling work with it?" },
  {
    role: "assistant",
    content: "Wrap your awaited calls in a try/catch block — errors from rejected Promises surface there just like synchronous throws.",
  },
];

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Full Markdown Support",
    description: "Code blocks, tables, lists, and inline formatting rendered cleanly — ideal for technical conversations.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "Persistent History",
    description: "Every conversation is stored locally. Rename, revisit, or delete threads at any time.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Powered by Gemini",
    description: "Backed by Google's Gemini model with a smart retry layer and graceful error handling.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    ),
    title: "Dark & Light Mode",
    description: "Switch between themes with a single click. Your preference persists across sessions.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
        {/* Background grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--mist-100)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--mist-100)) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden="true"
        />

        {/* Accent glow */}
        <div
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[600px] rounded-full bg-accent/5 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center gap-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Gemini-powered AI assistant
          </div>

          <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-mist-100 sm:text-6xl lg:text-7xl">
            A smarter way{" "}
            <span
              className="bg-gradient-to-r from-accent to-amber bg-clip-text text-transparent"
            >
              to think out loud
            </span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-mist-400">
            Atlas is a full-stack AI chatbot with persistent conversations,
            rich markdown rendering, and clean engineering under the hood.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/chat" className="btn-primary text-base px-7 py-3">
              Start chatting
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-base px-7 py-3"
            >
              View source
            </a>
          </div>
        </div>

        {/* Demo chat card */}
        <div className="relative z-10 mt-16 w-full max-w-xl">
          <div className="card overflow-hidden shadow-soft">
            <div className="flex items-center gap-2 border-b border-ink-border px-4 py-3">
              <div className="h-2.5 w-2.5 rounded-full bg-danger/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-amber/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
              <span className="ml-2 text-xs text-mist-500">Atlas — New conversation</span>
            </div>
            <div className="flex flex-col gap-4 p-5">
              {DEMO_MESSAGES.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 text-sm ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                      msg.role === "user" ? "bg-accent text-ink-950" : "bg-ink-700 text-mist-100"
                    }`}
                  >
                    {msg.role === "user" ? "You" : "A"}
                  </div>
                  <div
                    className={`max-w-[85%] rounded-xl2 px-3.5 py-2 leading-snug ${
                      msg.role === "user"
                        ? "rounded-tr-sm bg-accent text-ink-950"
                        : "rounded-tl-sm border border-ink-border bg-ink-700 text-mist-100"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-ink-border bg-ink-900/40 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <h2 className="font-display text-3xl font-bold text-mist-100 sm:text-4xl">
              Built to impress
            </h2>
            <p className="mt-3 text-mist-400">
              Full-stack engineering with the details that make the difference.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="card p-5 transition-shadow duration-300 hover:shadow-glow"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink-700 text-accent">
                  {feature.icon}
                </div>
                <h3 className="mb-1.5 font-display text-sm font-semibold text-mist-100">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-mist-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl font-bold text-mist-100">
            Ready to start?
          </h2>
          <p className="mt-3 mb-8 text-mist-400">
            No sign-up. No waiting. Just open the chat and go.
          </p>
          <Link to="/chat" className="btn-primary text-base px-8 py-3">
            Open Atlas
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-border px-6 py-6 text-center text-xs text-mist-500">
        Built with React, Express &amp; Gemini · College Capstone Project
      </footer>
    </div>
  );
}
