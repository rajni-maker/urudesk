import "@/components/dashboard/dark.css";
import AdminSidebar from "./AdminSidebar";
import DashboardNav from "./DashboardNav";
import { roleLabel } from "@/lib/roles";
import { displayName, type Profile } from "@/lib/session";

// Frame for every signed-in page. Same dark brand theme for both roles, but a
// different layout so they're easy to tell apart: admins get a sidebar
// console, clients get a centred support portal with a top bar.
export default function AppShell({
  profile,
  current,
  children,
}: {
  profile: Profile;
  current: "dashboard" | "tickets" | "team" | "company";
  children: React.ReactNode;
}) {
  const name = displayName(profile);
  const role = roleLabel(profile.role);

  if (profile.role === "admin") {
    return (
      <div className="psd-shell min-h-screen bg-[#0a0a1a] font-[family-name:var(--font-inter)] text-[#f0f0f5] antialiased">
        <div className="relative z-[1]">
          <AdminSidebar name={name} role={role} current={current} />
          <main className="px-5 py-8 sm:px-8 lg:ml-[248px]">
            <div className="mx-auto max-w-[1400px]">{children}</div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="psd-shell min-h-screen bg-[#0a0a1a] font-[family-name:var(--font-inter)] text-[#f0f0f5] antialiased">
      <div className="relative z-[1]">
        <DashboardNav name={name} role={role} current={current} />
        <main className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
