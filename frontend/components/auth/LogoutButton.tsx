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
      className="inline-flex min-h-11 shrink-0 items-center rounded-xl px-3 text-sm font-semibold text-stone transition-colors hover:bg-mist hover:text-ink disabled:opacity-60"
    >
      {loading ? "Keluar..." : "Keluar"}
    </button>
  );
}
