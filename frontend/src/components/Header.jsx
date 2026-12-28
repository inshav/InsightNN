
import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#E2E9D9] bg-white px-8">

      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-[#670626]">
          Business Overview
        </h2>

        <p className="text-sm text-[#73796C]">
          Monitor your business performance
        </p>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <button
          className="rounded-full p-2 text-[#670626] transition hover:bg-[#BAD797]/40"
          aria-label="Search"
        >
          <Search size={20} />
        </button>

        {/* Notifications */}
        <button
          className="relative rounded-full p-2 text-[#670626] transition hover:bg-[#BAD797]/40"
          aria-label="Notifications"
        >
          <Bell size={20} />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#670626] ring-2 ring-white" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 border-l border-[#E2E9D9] pl-5">
          <UserCircle size={30} className="text-[#670626]" />

          <div>
            <p className="text-sm font-semibold text-[#670626]">
              Business Admin
            </p>

            <p className="text-xs text-[#73796C]">
              Administrator
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}
