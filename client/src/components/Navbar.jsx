import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 h-16 border-b border-ink-border bg-ink-900/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5 font-display font-semibold text-mist-100">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent shadow-glow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B0E14" strokeWidth="2.5">
              <circle cx="12" cy="12" r="4" />
              <path strokeLinecap="round" d="M12 2v4M12 18v4M2 12h4M18 12h4" />
            </svg>
          </div>
          Atlas
        </Link>

        <nav className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/chat" className="btn-primary text-sm py-2 px-4">
            Open Chat
          </Link>
        </nav>
      </div>
    </header>
  );
}
