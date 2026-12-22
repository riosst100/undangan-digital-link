"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { login, logout } from "@/lib/api/auth";
import { AuthField, AuthLayout } from "@/components/auth/AuthLayout";
import { PRIMARY } from "@/lib/ui";
import { ApiError } from "@/lib/api/client";
import { resolveRedirectTarget, withRedirect } from "@/lib/auth-redirect";

function LoginForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await login(email, password);

      if (user.role !== "customer") {
        await logout();
        setError("Akun ini bukan akun customer. Gunakan halaman login admin.");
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
    <AuthLayout
      title="Selamat datang kembali"
      subtitle="Masuk untuk mengelola undangan Anda."
      error={error}
      onSubmit={handleSubmit}
      footer={
        <>
          Belum punya akun?{" "}
          <Link href={withRedirect("/register", searchParams.get("redirect"))} className="font-semibold text-brand hover:underline">
            Daftar
          </Link>
        </>
      }
    >
      <AuthField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <AuthField label="Kata sandi" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
        <button type="submit" disabled={loading} className={`${PRIMARY} w-full`}>
          {loading ? "Memproses…" : "Masuk"}
        </button>
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
