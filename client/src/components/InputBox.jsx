import { useRef, useState } from "react";

const MAX_LENGTH = 4000;

export default function InputBox({ onSend, disabled }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  function handleChange(e) {
    setValue(e.target.value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2">
      <div className="flex-1 rounded-xl2 border border-ink-border bg-ink-800 px-4 py-2 transition-colors focus-within:border-accent-dim">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
          maxLength={MAX_LENGTH}
          placeholder="Message Atlas..."
          aria-label="Type your message"
          className="scrollbar-thin max-h-[200px] w-full resize-none bg-transparent py-1.5 text-sm leading-relaxed text-mist-100 placeholder:text-mist-500 focus:outline-none disabled:opacity-60"
        />
      </div>
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="btn-primary h-11 w-11 shrink-0 rounded-xl2 p-0"
        aria-label="Send message"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}
