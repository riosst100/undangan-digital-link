import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { Icon } from "@/components/icons";
import { H1 } from "@/lib/ui";
import { CustomerNav } from "./CustomerNav";

export function CustomerShell({
  title,
  description,
  back,
  actions,
  children,
}: {
  title: string;
  description?: string;
  back?: { href: string; label: string };
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-canvas [--shell-header:118px] sm:[--shell-header:4rem]">
      <header className="sticky top-0 z-20 border-b border-line/70 bg-white/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/dashboard" aria-label="Undangan Saya" className="shrink-0">
            <Logo eager className="h-8 w-auto sm:h-9" />
          </Link>
          <div className="flex items-center gap-1">
            <CustomerNav className="hidden sm:flex" />
            <LogoutButton />
          </div>
        </div>
        <div className="px-4 pb-2.5 sm:hidden">
          <CustomerNav className="flex [&>a]:flex-1 [&>a]:justify-center" />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        {back ? (
          <Link href={back.href} className="-ml-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-medium text-stone hover:text-ink">
            <Icon name="arrowRight" className="size-4 rotate-180" />
            {back.label}
          </Link>
        ) : null}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <h1 className={`${H1} [overflow-wrap:anywhere]`}>{title}</h1>
            {description ? <p className="mt-1.5 text-stone">{description}</p> : null}
          </div>
          {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
        </div>
        <div className="mt-6 sm:mt-8">{children}</div>
      </main>
    </div>
  );
}
