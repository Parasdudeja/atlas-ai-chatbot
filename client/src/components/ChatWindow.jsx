import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow({ conversation, isSending, error, onClearError }) {
  const bottomRef = useRef(null);
  const messages = conversation?.messages ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isSending]);

  if (!conversation) {
    return <EmptyState />;
  }

  return (
    <div
      className="scrollbar-thin flex flex-1 flex-col overflow-y-auto px-4 py-6"
      role="log"
      aria-label="Conversation messages"
      aria-live="polite"
    >
      {messages.length === 0 ? (
        <ConversationEmptyState />
      ) : (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {isSending && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-700 text-xs font-semibold text-mist-100">
                A
              </div>
              <div className="rounded-xl2 rounded-tl-sm border border-ink-border bg-ink-800 px-4 py-2.5">
                <TypingIndicator />
              </div>
            </div>
          )}

          {error && (
            <div
              className="flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-mist-100"
              role="alert"
            >
              <svg className="mt-0.5 shrink-0 text-danger" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path strokeLinecap="round" d="M12 8v4M12 16h.01" />
              </svg>
              <span className="flex-1">{error}</span>
              <button
                type="button"
                onClick={onClearError}
                className="text-mist-400 hover:text-mist-100"
                aria-label="Dismiss error"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      )}
      <div ref={bottomRef} aria-hidden="true" />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-800 border border-ink-border shadow-soft animate-floatSlow">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v4M12 18v4M2 12h4M18 12h4" />
        </svg>
      </div>
      <div className="space-y-1">
        <h2 className="font-display text-xl font-semibold text-mist-100">
          Hello, I'm Atlas
        </h2>
        <p className="text-sm text-mist-400">
          Select a conversation from the sidebar or start a new one.
        </p>
      </div>
    </div>
  );
}

function ConversationEmptyState() {
  const suggestions = [
    "Explain how React context works",
    "Write a Python script to parse JSON",
    "What's the difference between REST and GraphQL?",
  ];

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-6 py-12 text-center">
      <div className="space-y-1">
        <p className="text-sm font-medium text-mist-400">Try asking something like…</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {suggestions.map((suggestion) => (
          <span
            key={suggestion}
            className="rounded-full border border-ink-border bg-ink-800 px-4 py-1.5 text-xs text-mist-400"
          >
            {suggestion}
          </span>
        ))}
      </div>
    </div>
  );
}
