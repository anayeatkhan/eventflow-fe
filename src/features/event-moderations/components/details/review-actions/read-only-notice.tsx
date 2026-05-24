import { EyeIcon } from "lucide-react";

interface Props {
  status: string;
}

export function ReadOnlyNotice({ status }: Props) {
  return (
    <p className="flex items-center gap-2 text-[11px] text-neutral-600">
      <EyeIcon className="h-3.5 w-3.5 shrink-0" />
      This request has been{" "}
      <span className="font-bold text-neutral-900">{status}</span> and is
      read-only.
    </p>
  );
}
