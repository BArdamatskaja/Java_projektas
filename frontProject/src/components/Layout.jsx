import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#242038]">
      <header className="border-b bg-[#725AC1]">
        <Navbar />
      </header>
      <main className="flex-1">
        <div className="max-w-4xl mx-auto p-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
