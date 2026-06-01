/** Avatar: dark rounded square with initials, matches screenshot */
function avatarHue(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  // keep it dark / muted — reduce lightness
  return `oklch(0.28 0.06 ${h})`;
}

/** Derive 2-letter initials from an organizer name */
function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function OrganizationAvatar({ name }: { name: string }) {
  return (
    <div
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] text-xs font-bold text-white"
      style={{ backgroundColor: avatarHue(name) }}
    >
      {initials(name)}
    </div>
  );
}
