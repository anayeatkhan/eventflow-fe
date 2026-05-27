"use client";

import type { Organiser } from "../types";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import OrganisersTable from "./OrganisersTable";

interface Props {
  organisers: Organiser[];
}

export default function AdminDashboard({ organisers }: Props) {
  return (
    <div className="flex h-screen bg-white">
      {/* Left: Sidebar */}
      <AdminSidebar />

      {/* Right: Main content area */}
      <div className="flex flex-1 flex-col min-w-0">
        <AdminHeader />
        <OrganisersTable organisers={organisers} />
      </div>
    </div>
  );
}
