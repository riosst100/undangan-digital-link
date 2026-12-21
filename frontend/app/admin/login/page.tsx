"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { login, logout } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";

function resolveRedirectTarget(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/admin/dashboard";
  return raw.startsWith("/admin") ? raw : "/admin/dashboard";
}

// Seeded demo admin (backend DatabaseSeeder), prefilled only in `next dev` so
// production builds never ship these strings.
const DEV_CREDENTIALS =
  process.env.NODE_ENV === "development"
    ? { email: "admin@undangan-digital.link", password: "password" }
    : { email: "", password: "" };

function AdminLoginForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(DEV_CREDENTIALS.email);
  const [password, setPassword] = useState(DEV_CREDENTIALS.password);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await login(email, password);

      if (user.role !== "admin") {
        await logout();
        setError("Akun ini bukan akun admin.");
        return;
      }

      // Full page load: the client router may still hold the "not logged in" redirect for this page.
      window.location.assign(resolveRedirectTarget(searchParams.get("redirect")));
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Tidak dapat terhubung ke server. Periksa koneksi Anda dan coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-zinc-100 px-4 py-8">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-zinc-900">Admin Login</h1>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 min-h-11 px-3 py-2 text-sm"
        />
        <input
          type="password"
          required
          placeholder="Kata sandi"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 min-h-11 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-11 w-full rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <AdminLoginForm />
    </Suspense>
  );
}
