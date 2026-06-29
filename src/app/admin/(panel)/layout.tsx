import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Middleware already guards this, but double-check on the server.
  if (!isAdmin()) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-cream/40">
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-6xl px-5 py-8 lg:px-10">{children}</div>
      </div>
    </div>
  );
}
