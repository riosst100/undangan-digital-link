"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { register } from "@/lib/api/auth";
import { AuthField, AuthLayout } from "@/components/auth/AuthLayout";
import { PRIMARY } from "@/lib/ui";
import { ApiError } from "@/lib/api/client";
import { resolveRedirectTarget, withRedirect } from "@/lib/auth-redirect";

function RegisterForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(name, email, password);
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
      title="Buat akun"
      subtitle="Gratis. Desain dan data undangan bisa dipilih setelah ini."
      error={error}
      onSubmit={handleSubmit}
      footer={
        <>
          Sudah punya akun?{" "}
          <Link href={withRedirect("/login", searchParams.get("redirect"))} className="font-semibold text-brand hover:underline">
            Masuk
          </Link>
        </>
      }
    >
      <AuthField label="Nama" autoComplete="name" value={name} onChange={setName} />
      <AuthField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <AuthField label="Kata sandi" type="password" autoComplete="new-password" minLength={8} value={password} onChange={setPassword} />
        <button type="submit" disabled={loading} className={`${PRIMARY} w-full`}>
          {loading ? "Memproses…" : "Buat akun"}
        </button>
    </AuthLayout>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}
