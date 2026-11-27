import Link from "next/link";
import { Building2, LifeBuoy, Plus, Sparkles, Ticket } from "lucide-react";
import { signOut } from "@/app/auth/actions";
import { initials } from "./avatar";

// Client portal top bar: brand + "Support portal" label, the client's links,
// a New-ticket call to action, the current user, and logout. Admins get
// AdminSidebar instead, so the two roles never share a frame.
//
// Takes everything it renders as props — each page has already loaded the
// profile it needs, so this component issues no queries of its own.
export default function DashboardNav({
  name,
  role,
  current,
}: {
  name: string;
  role: string;
  /* Which nav entry to mark as the current page. */
  current: "dashboard" | "tickets" | "team" | "company";
}) {
  const links = [
    { href: "/tickets", label: "My tickets", key: "tickets", Icon: Ticket },
    { href: "/company", label: "Company", key: "company", Icon: Building2 },
  ].map((l) => ({ ...l, active: l.key === current }));

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#11112a]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-5 lg:gap-8">
          <Link href="/tickets" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <Sparkles className="h-[17px] w-[17px] text-white" strokeWidth={2.2} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[16px] font-bold tracking-[-0.02em] text-[#f0f0f5]">UruDesk</span>
              <span className="mt-1 flex items-center gap-1 text-[10px] font-medium text-[#67e8f9]">
                <LifeBuoy className="h-3 w-3" /> Support portal
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.03] p-1 sm:flex">
            {links.map(({ href, label, active, Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] px-4 py-1.5 text-[13px] font-semibold text-white"
                    : "flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium text-[#a0a0b8] transition-colors hover:text-[#f0f0f5]"
                }
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/tickets/new"
            className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_0_16px_rgba(139,92,246,0.3)] transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            <span className="hidden sm:inline">New ticket</span>
          </Link>

          <span
            title={`${name} · ${role}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.06] text-[12px] font-bold text-[#f0f0f5]"
          >
            {initials(name)}
          </span>

          <form action={signOut}>
            <button
              type="submit"
              className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-2 text-[13px] font-medium text-[#a0a0b8] transition-colors hover:border-white/[0.14] hover:bg-white/[0.08] hover:text-[#f0f0f5]"
            >
              Log out
            </button>
          </form>
        </div>
      </div>

      {/* Small screens: links drop to a second row. */}
      <nav className="flex gap-1 overflow-x-auto px-4 pb-2 sm:hidden">
        {links.map(({ href, label, active }) => (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-full bg-[#8b5cf6]/[0.18] px-3 py-1 text-[13px] font-semibold text-[#f0f0f5]"
                : "rounded-full px-3 py-1 text-[13px] text-[#a0a0b8]"
            }
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
