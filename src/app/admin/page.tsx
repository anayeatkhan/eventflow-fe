import AdminDashboard from "@/features/admin/components/AdminDashboard";
import { getOrganisers } from "@/features/admin/services/organisers";

export default async function AdminPage() {
  const organisers = await getOrganisers();

  return <AdminDashboard organisers={organisers} />;
}
