import { FileText } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-3 sm:px-6">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 text-gray-900 transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <FileText className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="text-lg font-semibold tracking-tight">Forms</span>
          </NavLink>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-[calc(3.75rem+2rem)] sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
