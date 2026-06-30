import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-8xl font-bold text-ink-700">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-mist-100">Page not found</h1>
      <p className="mt-2 text-mist-400">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
