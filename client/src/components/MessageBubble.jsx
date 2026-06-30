import { formatClockTime } from "../utils/formatDate";
import MarkdownRenderer from "./MarkdownRenderer";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full animate-fadeInUp gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
          isUser ? "bg-accent text-ink-950" : "bg-ink-700 text-mist-100"
        }`}
        aria-hidden="true"
      >
        {isUser ? "You" : "A"}
      </div>

      <div className={`flex max-w-[75%] flex-col gap-1 ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-xl2 px-4 py-2.5 text-sm shadow-soft ${
            isUser
              ? "rounded-tr-sm bg-accent text-ink-950"
              : "rounded-tl-sm border border-ink-border bg-ink-800 text-mist-100"
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
          ) : (
            <MarkdownRenderer content={message.content} />
          )}
        </div>
        <span className="px-1 text-[11px] text-mist-500">
          {formatClockTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
