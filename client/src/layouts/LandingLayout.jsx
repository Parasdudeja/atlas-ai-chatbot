import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Toast from "../components/Toast";

export default function LandingLayout() {
  return (
    <div className="min-h-screen bg-ink-950 text-mist-100">
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
      <Toast />
    </div>
  );
}
