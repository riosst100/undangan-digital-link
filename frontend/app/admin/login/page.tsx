"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { login, logout } from "@/lib/api/auth";
import { AuthField, AuthLayout } from "@/components/auth/AuthLayout";
import { PRIMARY } from "@/lib/ui";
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
    <AuthLayout admin title="Masuk Admin" subtitle="Khusus pengelola undangan-digital.link." error={error} onSubmit={handleSubmit}>
      <AuthField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <AuthField label="Kata sandi" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
        <button type="submit" disabled={loading} className={`${PRIMARY} w-full`}>
          {loading ? "Memproses…" : "Masuk"}
        </button>
    </AuthLayout>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <AdminLoginForm />
    </Suspense>
  );
}
