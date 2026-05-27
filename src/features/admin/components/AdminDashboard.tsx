"use client";

import { mockOrganisers } from "../data/mock-organisers";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import OrganisersTable from "./OrganisersTable";

export default function AdminDashboard() {
  return (
    <div className="flex h-screen bg-white">
      {/* Left: Sidebar */}
      <AdminSidebar />

      {/* Right: Main content area */}
      <div className="flex flex-1 flex-col min-w-0">
        <AdminHeader />
        <OrganisersTable organisers={mockOrganisers} />
      </div>
    </div>
  );
}
