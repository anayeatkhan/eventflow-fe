import { initials } from "@/features/conference/utils";
import { cn } from "@/lib/utils";

interface SpeakerAvatarProps {
  name: string;
  hue: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-10 w-10 text-xs",
  lg: "h-12 w-12 text-sm",
} as const;

export function SpeakerAvatar({
  name,
  hue,
  size = "md",
  className,
}: SpeakerAvatarProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold",
        sizeMap[size],
        className,
      )}
      style={{
        backgroundColor: `oklch(0.2 0.05 ${hue})`,
        color: `oklch(0.85 0.18 ${hue})`,
      }}
      aria-label={name}
    >
      {initials(name) || "?"}
    </div>
  );
}
