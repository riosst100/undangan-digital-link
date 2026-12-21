"use client";

import { useState } from "react";
import { logout } from "@/lib/api/auth";

export function LogoutButton({ redirectTo = "/login" }: { redirectTo?: string }) {
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await logout();
    } finally {
      // Full page load: the client router may still hold the "not logged in" redirect for this page.
      window.location.assign(redirectTo);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="min-h-11 shrink-0 rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[#302C27] transition-colors hover:bg-black/5 disabled:opacity-60"
    >
      {loading ? "Keluar..." : "Keluar"}
    </button>
  );
}
