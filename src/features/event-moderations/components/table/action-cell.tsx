"use client";

import { type ReactNode } from "react";

import { TableCell } from "@/components/ui/table";

export function ActionCell({ children }: { children: ReactNode }) {
  return (
    <TableCell className="py-4 pr-4" onClick={(e) => e.stopPropagation()}>
      {children}
    </TableCell>
  );
}
