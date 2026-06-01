type Props = {
  value: { url: string };
  onChange: (next: { url: string }) => void;
  error?: string;
  inputId: string;
};

export function OnlinePicker({ value, onChange, error, inputId }: Props) {
  return (
    <div className="space-y-2">
      <input
        id={inputId}
        type="url"
        inputMode="url"
        value={value.url}
        onChange={(e) => onChange({ url: e.target.value })}
        placeholder="https://meet.example.com/your-event"
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className="w-full rounded-md border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
      />
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
