import { MapPin } from "lucide-react";

type VenueValue = {
  address: string;
  coordinates?: { lat: number; lng: number } | null;
};

type Props = {
  value: VenueValue;
  onChange: (next: VenueValue) => void;
  error?: string;
  inputId: string;
};

export function VenuePicker({ value, onChange, error, inputId }: Props) {
  return (
    <div className="space-y-3">
      <input
        id={inputId}
        type="text"
        value={value.address}
        onChange={(e) => onChange({ ...value, address: e.target.value })}
        placeholder="Search a venue or paste an address"
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className="w-full rounded-md border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
      />
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
      <MapPreview coordinates={value.coordinates} />
    </div>
  );
}

function MapPreview({
  coordinates,
}: {
  coordinates?: { lat: number; lng: number } | null;
}) {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-md bg-zinc-100 sm:h-56">
      {/* Replace with <GoogleMap /> or <Map /> from your provider */}
      <div className="absolute inset-0 flex items-center justify-center">
        <MapPin className="h-8 w-8 text-amber-500" />
      </div>
      {coordinates && (
        <span className="absolute bottom-2 right-2 rounded bg-white/90 px-2 py-1 text-xs text-zinc-700 shadow-sm">
          {coordinates.lat.toFixed(4)}°N, {Math.abs(coordinates.lng).toFixed(4)}
          °W
        </span>
      )}
    </div>
  );
}
