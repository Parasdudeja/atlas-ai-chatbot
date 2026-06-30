export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-2" aria-label="Atlas is typing" role="status">
      <span className="h-2 w-2 animate-blink rounded-full bg-mist-400" style={{ animationDelay: "0ms" }} />
      <span className="h-2 w-2 animate-blink rounded-full bg-mist-400" style={{ animationDelay: "160ms" }} />
      <span className="h-2 w-2 animate-blink rounded-full bg-mist-400" style={{ animationDelay: "320ms" }} />
    </div>
  );
}
