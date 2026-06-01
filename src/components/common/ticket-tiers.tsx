"use client";

import {
  Calendar,
  DollarSign,
  GripVertical,
  Hash,
  Plus,
  Tag,
  Trash2,
} from "lucide-react";
import React, {
  type ChangeEvent,
  createContext,
  type FC,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useReducer,
  useRef,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type SaleWindowPreset = "now" | "event day" | "custom";

export interface SaleWindow {
  start: string; // ISO date string or preset label
  end: string; // ISO date string or preset label
}

export interface TicketTier {
  id: string;
  name: string;
  price: string;
  qty: string;
  saleWindow: SaleWindow;
}

type TiersAction =
  | { type: "ADD_TIER" }
  | { type: "REMOVE_TIER"; id: string }
  | { type: "UPDATE_TIER"; id: string; patch: Partial<Omit<TicketTier, "id">> }
  | {
      type: "UPDATE_SALE_WINDOW";
      id: string;
      field: keyof SaleWindow;
      value: string;
    };

// ─── Helpers ──────────────────────────────────────────────────────────────────

let _uid = 0;
function uid() {
  return `tier-${++_uid}-${Math.random().toString(36).slice(2, 7)}`;
}

function createTier(overrides: Partial<TicketTier> = {}): TicketTier {
  return {
    id: uid(),
    name: "New tier",
    price: "",
    qty: "",
    saleWindow: { start: "now", end: "event day" },
    ...overrides,
  };
}

const DEFAULT_TIERS: TicketTier[] = [
  {
    id: "tier-default-1",
    name: "Early bird",
    price: "50",
    qty: "50",
    saleWindow: { start: "now", end: "Aug 1" },
  },
  {
    id: "tier-default-2",
    name: "New tier",
    price: "50",
    qty: "50",
    saleWindow: { start: "now", end: "event day" },
  },
];

// ─── Reducer ──────────────────────────────────────────────────────────────────

function tiersReducer(state: TicketTier[], action: TiersAction): TicketTier[] {
  switch (action.type) {
    case "ADD_TIER":
      return [...state, createTier()];
    case "REMOVE_TIER":
      return state.filter((t) => t.id !== action.id);
    case "UPDATE_TIER":
      return state.map((t) =>
        t.id === action.id ? { ...t, ...action.patch } : t,
      );
    case "UPDATE_SALE_WINDOW":
      return state.map((t) =>
        t.id === action.id
          ? {
              ...t,
              saleWindow: { ...t.saleWindow, [action.field]: action.value },
            }
          : t,
      );
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface TiersContextValue {
  tiers: TicketTier[];
  dispatch: React.Dispatch<TiersAction>;
}

const TiersContext = createContext<TiersContextValue | null>(null);

function useTiersContext(): TiersContextValue {
  const ctx = useContext(TiersContext);
  if (!ctx)
    throw new Error("useTiersContext must be used within <TicketTiers.Root>");
  return ctx;
}

// ─── Sub-Components ───────────────────────────────────────────────────────────

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
}

const Field: FC<FieldProps> = ({ label, htmlFor, children, className }) => (
  <div className={`flex flex-col gap-1 ${className ?? ""}`}>
    <label
      htmlFor={htmlFor}
      className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 select-none"
    >
      {label}
    </label>
    {children}
  </div>
);

// Price Input with $ prefix
interface PriceInputProps {
  id: string;
  value: string;
  onChange: (v: string) => void;
}

const PriceInput: FC<PriceInputProps> = ({ id, value, onChange }) => (
  <div className="relative flex items-center">
    <span className="absolute left-3 text-neutral-400 pointer-events-none">
      <DollarSign size={13} strokeWidth={2} />
    </span>
    <input
      id={id}
      type="number"
      min="0"
      step="0.01"
      value={value}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      placeholder="0"
      className="w-full pl-8 pr-3 py-2 text-sm font-medium bg-white border border-neutral-200 rounded text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-800/10 focus:border-neutral-400 transition-all"
    />
  </div>
);

// Sale window date/preset input
interface SaleWindowInputProps {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

const SaleWindowInput: FC<SaleWindowInputProps> = ({
  id,
  value,
  onChange,
  placeholder,
}) => (
  <input
    id={id}
    type="text"
    value={value}
    onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
    placeholder={placeholder ?? "Date or preset"}
    className="w-full px-3 py-2 text-sm font-medium bg-white border border-neutral-200 rounded text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-800/10 focus:border-neutral-400 transition-all"
  />
);

// Qty input
interface QtyInputProps {
  id: string;
  value: string;
  onChange: (v: string) => void;
}

const QtyInput: FC<QtyInputProps> = ({ id, value, onChange }) => (
  <div className="relative flex items-center">
    <input
      id={id}
      type="number"
      min="0"
      step="1"
      value={value}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
      placeholder="∞"
      className="w-full px-3 py-2 text-sm font-medium bg-white border border-neutral-200 rounded text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-800/10 focus:border-neutral-400 transition-all text-center"
    />
  </div>
);

// ─── TierRow ──────────────────────────────────────────────────────────────────

interface TierRowProps {
  tier: TicketTier;
  index: number;
  canRemove: boolean;
}

const TierRow: FC<TierRowProps> = ({ tier, index, canRemove }) => {
  const { dispatch } = useTiersContext();
  const baseId = useId();

  const update = useCallback(
    (patch: Partial<Omit<TicketTier, "id">>) =>
      dispatch({ type: "UPDATE_TIER", id: tier.id, patch }),
    [dispatch, tier.id],
  );

  const updateWindow = useCallback(
    (field: keyof SaleWindow, value: string) =>
      dispatch({ type: "UPDATE_SALE_WINDOW", id: tier.id, field, value }),
    [dispatch, tier.id],
  );

  const remove = useCallback(
    () => dispatch({ type: "REMOVE_TIER", id: tier.id }),
    [dispatch, tier.id],
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") remove();
  };

  return (
    <div
      className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_140px_80px_1fr_auto] items-start gap-3 md:gap-4 px-4 md:px-5 py-4 bg-white border border-neutral-200 rounded transition-all hover:border-neutral-300 hover:shadow-sm"
      role="group"
      aria-label={`Ticket tier ${index + 1}: ${tier.name || "Unnamed"}`}
    >
      {/* Drag handle */}
      <button
        className="mt-2.5 text-neutral-300 hover:text-neutral-500 cursor-grab active:cursor-grabbing transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 rounded"
        aria-label="Drag to reorder"
        tabIndex={0}
      >
        <GripVertical size={16} strokeWidth={1.5} />
      </button>

      {/* Tier name — always full width on mobile */}
      <div className="col-span-1 md:col-span-1">
        <Field label="Tier name" htmlFor={`${baseId}-name`}>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-neutral-300 pointer-events-none">
              <Tag size={12} strokeWidth={2} />
            </span>
            <input
              id={`${baseId}-name`}
              type="text"
              value={tier.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                update({ name: e.target.value })
              }
              placeholder="Tier name"
              className="w-full pl-7 pr-3 py-2 text-sm font-medium bg-white border border-neutral-200 rounded text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-800/10 focus:border-neutral-400 transition-all"
            />
          </div>
        </Field>
      </div>

      {/* Mobile: row 2 with price + qty; hidden on md+ */}
      <div className="col-span-3 grid grid-cols-2 gap-3 md:hidden">
        <Field label="Price" htmlFor={`${baseId}-price-m`}>
          <PriceInput
            id={`${baseId}-price-m`}
            value={tier.price}
            onChange={(v) => update({ price: v })}
          />
        </Field>
        <Field label="Qty" htmlFor={`${baseId}-qty-m`}>
          <QtyInput
            id={`${baseId}-qty-m`}
            value={tier.qty}
            onChange={(v) => update({ qty: v })}
          />
        </Field>
      </div>

      {/* Mobile: sale window row */}
      <div className="col-span-3 flex items-center gap-2 md:hidden">
        <Field
          label="Sale start"
          htmlFor={`${baseId}-start-m`}
          className="flex-1"
        >
          <SaleWindowInput
            id={`${baseId}-start-m`}
            value={tier.saleWindow.start}
            onChange={(v) => updateWindow("start", v)}
            placeholder="now"
          />
        </Field>
        <span className="mt-5 text-neutral-300 text-sm shrink-0">→</span>
        <Field label="Sale end" htmlFor={`${baseId}-end-m`} className="flex-1">
          <SaleWindowInput
            id={`${baseId}-end-m`}
            value={tier.saleWindow.end}
            onChange={(v) => updateWindow("end", v)}
            placeholder="event day"
          />
        </Field>
      </div>

      {/* Desktop: Price */}
      <div className="hidden md:block">
        <Field label="Price" htmlFor={`${baseId}-price`}>
          <PriceInput
            id={`${baseId}-price`}
            value={tier.price}
            onChange={(v) => update({ price: v })}
          />
        </Field>
      </div>

      {/* Desktop: Qty */}
      <div className="hidden md:block">
        <Field label="Qty" htmlFor={`${baseId}-qty`}>
          <QtyInput
            id={`${baseId}-qty`}
            value={tier.qty}
            onChange={(v) => update({ qty: v })}
          />
        </Field>
      </div>

      {/* Desktop: Sale window */}
      <div className="hidden md:flex items-center gap-2">
        <Field
          label="Sale window"
          htmlFor={`${baseId}-start`}
          className="flex-1"
        >
          <SaleWindowInput
            id={`${baseId}-start`}
            value={tier.saleWindow.start}
            onChange={(v) => updateWindow("start", v)}
            placeholder="now"
          />
        </Field>
        <span className="mt-5 text-neutral-300 text-sm shrink-0">→</span>
        <Field label="&nbsp;" htmlFor={`${baseId}-end`} className="flex-1">
          <SaleWindowInput
            id={`${baseId}-end`}
            value={tier.saleWindow.end}
            onChange={(v) => updateWindow("end", v)}
            placeholder="event day"
          />
        </Field>
      </div>

      {/* Remove button */}
      <button
        onClick={remove}
        onKeyDown={handleKeyDown}
        disabled={!canRemove}
        aria-label={`Remove tier: ${tier.name || "Unnamed"}`}
        className="mt-2 text-neutral-300 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 rounded p-0.5"
      >
        <Trash2 size={15} strokeWidth={1.5} />
      </button>
    </div>
  );
};

// ─── Header ───────────────────────────────────────────────────────────────────

const Header: FC = () => {
  const { dispatch } = useTiersContext();
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center">
          <Tag size={12} strokeWidth={2} className="text-white" />
        </div>
        <h2 className="text-sm font-semibold text-neutral-800 tracking-tight">
          Ticket tiers
        </h2>
      </div>
      <button
        onClick={() => dispatch({ type: "ADD_TIER" })}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-neutral-900 text-white rounded hover:bg-neutral-700 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-800"
        aria-label="Add a new ticket tier"
      >
        <Plus size={13} strokeWidth={2.5} />
        Add tier
      </button>
    </div>
  );
};

// ─── Column Labels (desktop only) ─────────────────────────────────────────────

const ColumnLabels: FC = () => (
  <div className="hidden md:grid grid-cols-[32px_1fr_140px_80px_1fr_32px] gap-4 px-5 mb-2">
    {[
      { icon: null, label: "" },
      { icon: <Tag size={10} strokeWidth={2} />, label: "TIER NAME" },
      { icon: <DollarSign size={10} strokeWidth={2} />, label: "PRICE" },
      { icon: <Hash size={10} strokeWidth={2} />, label: "QTY" },
      { icon: <Calendar size={10} strokeWidth={2} />, label: "SALE WINDOW" },
      { icon: null, label: "" },
    ].map(({ icon, label }, i) => (
      <div
        key={i}
        className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-neutral-400 uppercase"
      >
        {icon}
        {label}
      </div>
    ))}
  </div>
);

// ─── Tier List ────────────────────────────────────────────────────────────────

const TierList: FC = () => {
  const { tiers } = useTiersContext();

  if (tiers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 border border-dashed border-neutral-200 rounded text-center">
        <Tag size={24} strokeWidth={1} className="text-neutral-300 mb-2" />
        <p className="text-sm text-neutral-400">No tiers yet</p>
        <p className="text-xs text-neutral-300 mt-0.5">
          Click Add tier to get started
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {tiers.map((tier, index) => (
        <TierRow
          key={tier.id}
          tier={tier}
          index={index}
          canRemove={tiers.length > 1}
        />
      ))}
    </div>
  );
};

// ─── Summary Bar ──────────────────────────────────────────────────────────────

const SummaryBar: FC = () => {
  const { tiers } = useTiersContext();
  const totalQty = tiers.reduce((acc, t) => acc + (parseInt(t.qty) || 0), 0);
  const minPrice = Math.min(
    ...tiers.map((t) => parseFloat(t.price) || Infinity),
  );
  const maxPrice = Math.max(...tiers.map((t) => parseFloat(t.price) || 0));

  const priceRange =
    tiers.length === 0
      ? "—"
      : minPrice === Infinity
        ? "—"
        : minPrice === maxPrice
          ? `$${minPrice.toFixed(2)}`
          : `$${minPrice.toFixed(2)} – $${maxPrice.toFixed(2)}`;

  return (
    <div className="mt-4 pt-4 border-t border-neutral-100 flex flex-wrap items-center gap-4 text-xs text-neutral-400">
      <span>
        <span className="font-semibold text-neutral-600">{tiers.length}</span>{" "}
        {tiers.length === 1 ? "tier" : "tiers"}
      </span>
      <span className="w-px h-3 bg-neutral-200" aria-hidden />
      <span>
        <span className="font-semibold text-neutral-600">
          {totalQty || "—"}
        </span>{" "}
        total capacity
      </span>
      <span className="w-px h-3 bg-neutral-200" aria-hidden />
      <span>
        Price range:{" "}
        <span className="font-semibold text-neutral-600">{priceRange}</span>
      </span>
    </div>
  );
};

// ─── Root (Compound Root) ─────────────────────────────────────────────────────

interface RootProps {
  initialTiers?: TicketTier[];
  onChange?: (tiers: TicketTier[]) => void;
  children?: ReactNode;
  className?: string;
}

const Root: FC<RootProps> = ({
  initialTiers = DEFAULT_TIERS,
  onChange,
  children,
  className,
}) => {
  // Replace the stableDispatch with a proper middleware pattern
  const [tiers, baseDispatch] = useReducer(tiersReducer, initialTiers);

  const dispatch: React.Dispatch<TiersAction> = useCallback((action) => {
    baseDispatch(action);
  }, []);

  // Fire onChange after each render when tiers actually change
  const prevTiersRef = useRef(tiers);
  useEffect(() => {
    if (prevTiersRef.current !== tiers) {
      prevTiersRef.current = tiers;
      onChange?.(tiers);
    }
  }, [tiers, onChange]);

  //   const stableDispatch: React.Dispatch<TiersAction> = useCallback(
  //     (action) => {
  //       dispatch(action);
  //       // Call onChange on next tick after reducer runs
  //       if (onChange) {
  //         // We pass current tiers which will be stale; caller should use their own state
  //         // For accurate onChange support, consumers should use controlled pattern
  //       }
  //     },
  //     [onChange, dispatch],
  //   );

  return (
    <TiersContext.Provider value={{ tiers, dispatch }}>
      <section
        className={`bg-[#f5f4ef] rounded-lg p-5 w-full ${className ?? ""}`}
        aria-label="Ticket tiers configuration"
      >
        {children ?? (
          <>
            <Header />
            <ColumnLabels />
            <TierList />
            <SummaryBar />
          </>
        )}
      </section>
    </TiersContext.Provider>
  );
};

// ─── Compound Export ──────────────────────────────────────────────────────────

/**
 * TicketTiers — Compound Component
 *
 * Usage (default):
 *   <TicketTiers.Root />
 *
 * Usage (composed):
 *   <TicketTiers.Root>
 *     <TicketTiers.Header />
 *     <TicketTiers.ColumnLabels />
 *     <TicketTiers.TierList />
 *     <TicketTiers.SummaryBar />
 *   </TicketTiers.Root>
 *
 * Hook (access from descendants):
 *   const { tiers, dispatch } = useTiersContext()
 */
export const TicketTiers = {
  Root,
  Header,
  ColumnLabels,
  TierList,
  SummaryBar,
  TierRow,
} as const;

export { useTiersContext };
export type { TiersAction };

// Default export for quick use
export default TicketTiers;
