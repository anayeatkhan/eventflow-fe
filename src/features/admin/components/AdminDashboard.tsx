"use client";

import type { Organiser } from "../types";
import OrganisersTable from "./OrganisersTable";

interface Props {
  organisers: Organiser[];
}

export default function AdminDashboard({ organisers }: Props) {
  return <OrganisersTable organisers={organisers} />;
}
