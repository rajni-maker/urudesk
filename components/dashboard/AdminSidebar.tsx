import Link from "next/link";
import { Inbox, LayoutDashboard, LogOut, ShieldCheck, Sparkles, Users } from "lucide-react";
import { signOut } from "@/app/auth/actions";
import { initials } from "./avatar";

// Admin console frame: a fixed left sidebar (top strip on small screens) so
// the internal console never looks like the client portal's top bar.
export default function AdminSidebar({
  name,
  role,
  current,
}: {
  name: string;
  role: string;
  current: "dashboard" | "tickets" | "team" | "company";
}) {
  const links = [
    { href: "/dashboard", label: "Dashboard", key: "dashboard", Icon: LayoutDashboard },
    { href: "/tickets", label: "Ticket queue", key: "tickets", Icon: Inbox },
    { href: "/team", label: "Team", key: "team", Icon: Users },
  ];

  return (
    <aside className="sticky top-0 z-50 flex flex-col border-b border-white/[0.06] bg-[#0d0d22] lg:fixed lg:inset-y-0 lg:left-0 lg:w-[248px] lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-4 py-3 pr-28 lg:block lg:px-5 lg:pb-6 lg:pt-6">
        <Link href="/dashboard" className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.02em] text-[#f0f0f5]">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            <Sparkles className="h-[18px] w-[18px] text-white" strokeWidth={2.2} />
          </span>
          UruDesk
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#8b5cf6]/40 bg-[#8b5cf6]/[0.12] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#c4b5fd] lg:mt-4">
          <ShieldCheck className="h-3 w-3" strokeWidth={2.5} />
          Admin console
        </span>
      </div>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-0">
        <span className="hidden px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b6b8a] lg:block">
          Manage
        </span>
        {links.map(({ href, label, key, Icon }) => {
          const active = key === current;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "relative flex shrink-0 items-center gap-3 rounded-lg bg-gradient-to-r from-[#8b5cf6]/[0.22] to-[#8b5cf6]/[0.04] px-3 py-2.5 text-sm font-semibold text-[#f0f0f5] lg:before:absolute lg:before:inset-y-2 lg:before:-left-3 lg:before:w-[3px] lg:before:rounded-r lg:before:bg-gradient-to-b lg:before:from-[#8b5cf6] lg:before:to-[#06b6d4] lg:before:content-['']"
                  : "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#a0a0b8] transition-colors hover:bg-white/[0.04] hover:text-[#f0f0f5]"
              }
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden border-t border-white/[0.06] p-4 lg:block">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] text-[12px] font-bold text-white">
            {initials(name)}
          </span>
          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-[13px] font-semibold text-[#f0f0f5]">{name}</span>
            <span className="text-[11px] text-[#6b6b8a]">{role}</span>
          </span>
        </div>
        <form action={signOut} className="mt-3">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-[13px] font-medium text-[#a0a0b8] transition-colors hover:border-white/[0.14] hover:bg-white/[0.08] hover:text-[#f0f0f5]"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </form>
      </div>

      {/* Small screens: logout sits in the top strip. */}
      <form action={signOut} className="absolute right-4 top-3 lg:hidden">
        <button type="submit" className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-[12px] font-medium text-[#a0a0b8] hover:bg-white/[0.06]">
          <LogOut className="h-3.5 w-3.5" />
          Log out
        </button>
      </form>
    </aside>
  );
}
