"use client";

import { ChevronRight } from "lucide-react";
import { ReactElement, type ReactNode, useState } from "react";

import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

type ExpandableTableRowProps = {
  children: ReactNode;
  colSpan: number;
  detail: ReactElement;
};

export function ExpandableTableRow({
  children,
  colSpan,
  detail,
}: ExpandableTableRowProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <TableRow
        className={cn(
          "cursor-pointer border-b border-border/60 transition-colors duration-100 last:border-b-0 hover:bg-[oklch(0.97_0.008_80)]/60",
          isOpen && "bg-[oklch(0.97_0.008_80)]/80",
        )}
        onClick={() => setIsOpen(isOpen ? false : true)}
        data-state={isOpen ? "selected" : undefined}
      >
        <TableCell className="py-4 pl-4">
          <ChevronRight
            className={cn(
              "h-4 w-4 text-muted-foreground/50 transition-transform duration-200",
              isOpen && "rotate-90 text-foreground",
            )}
          />
        </TableCell>
        {children}
      </TableRow>

      {isOpen && (
        <TableRow className="hover:bg-transparent">
          <TableCell colSpan={colSpan} className="p-0">
            {detail}
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
