import { getServerUser } from "@/lib/api/server-auth";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminSidebarLayout({ children }: { children: React.ReactNode }) {
  const user = await getServerUser();

  return (
    <div className="flex min-h-dvh flex-col bg-zinc-50 lg:flex-row">
      <AdminSidebar
        account={
          <>
            {user ? <p className="min-w-0 truncate text-sm text-zinc-600">{user.name}</p> : <span />}
            <LogoutButton redirectTo="/admin/login" />
          </>
        }
      />

      <div className="min-w-0 flex-1">
        <header className="hidden h-16 items-center justify-between border-b border-zinc-200 bg-white/80 px-8 backdrop-blur-xl lg:flex">
          {user ? <p className="text-sm text-zinc-600">Masuk sebagai {user.name}</p> : <span />}
          <LogoutButton redirectTo="/admin/login" />
        </header>

        <main className="px-4 py-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
