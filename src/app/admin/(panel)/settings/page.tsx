import { PageHeader } from "@/components/admin/PageHeader";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default function AdminSettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Store profile, shipping zones and currency."
      >
        <span className="badge-sandbox">Demo</span>
      </PageHeader>
      <SettingsForm />
    </>
  );
}
