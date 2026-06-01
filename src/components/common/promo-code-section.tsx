"use client";

import {
  DollarSign,
  Pause,
  Pencil,
  Percent,
  Play,
  Plus,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import {
  type ChangeEvent,
  createContext,
  type FC,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useReducer,
  useRef,
  useState,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type DiscountType = "percentage" | "fixed";
export type PromoStatus = "active" | "paused";

export interface PromoCode {
  id: string;
  code: string;
  type: DiscountType;
  value: string;
  limit: string; // "" = unlimited
  used: number;
  status: PromoStatus;
}

type PromoAction =
  | { type: "ADD"; payload: PromoCode }
  | { type: "UPDATE"; id: string; patch: Partial<Omit<PromoCode, "id">> }
  | { type: "REMOVE"; id: string }
  | { type: "TOGGLE"; id: string };

export interface PromoFormState {
  code: string;
  type: DiscountType;
  value: string;
  limit: string;
  status: PromoStatus;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

let _uid = 0;
const uid = () => `pc-${++_uid}-${Math.random().toString(36).slice(2, 7)}`;

const EMPTY_FORM: PromoFormState = {
  code: "",
  type: "percentage",
  value: "",
  limit: "",
  status: "active",
};

const DEFAULT_CODES: PromoCode[] = [
  {
    id: uid(),
    code: "FRIENDS25",
    type: "percentage",
    value: "25",
    limit: "50",
    used: 12,
    status: "active",
  },
  {
    id: uid(),
    code: "EARLYBIRD-10",
    type: "fixed",
    value: "10",
    limit: "",
    used: 0,
    status: "active",
  },
  {
    id: uid(),
    code: "WAITLIST",
    type: "percentage",
    value: "15",
    limit: "20",
    used: 0,
    status: "paused",
  },
];

// ─── Reducer ──────────────────────────────────────────────────────────────────

function promoReducer(state: PromoCode[], action: PromoAction): PromoCode[] {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "UPDATE":
      return state.map((p) =>
        p.id === action.id ? { ...p, ...action.patch } : p,
      );
    case "REMOVE":
      return state.filter((p) => p.id !== action.id);
    case "TOGGLE":
      return state.map((p) =>
        p.id === action.id
          ? { ...p, status: p.status === "active" ? "paused" : "active" }
          : p,
      );
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface PromoContextValue {
  codes: PromoCode[];
  dispatch: React.Dispatch<PromoAction>;
}

const PromoContext = createContext<PromoContextValue | null>(null);

function usePromoContext(): PromoContextValue {
  const ctx = useContext(PromoContext);
  if (!ctx)
    throw new Error("usePromoContext must be used within <PromoCodes.Root>");
  return ctx;
}

// ─── StatusBadge ─────────────────────────────────────────────────────────────

interface StatusBadgeProps {
  status: PromoStatus;
}

const StatusBadge: FC<StatusBadgeProps> = ({ status }) => {
  const isActive = status === "active";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide border ${
        isActive
          ? "bg-green-50 text-green-800 border-green-200"
          : "bg-neutral-100 text-neutral-500 border-neutral-200"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-green-600" : "bg-neutral-400"}`}
      />
      {status}
    </span>
  );
};

// ─── PromoRow ─────────────────────────────────────────────────────────────────

interface PromoRowProps {
  promo: PromoCode;
  onEdit: (p: PromoCode) => void;
}

const PromoRow: FC<PromoRowProps> = ({ promo, onEdit }) => {
  const { dispatch } = usePromoContext();
  const [hover, setHover] = useState(false);
  const isUnlimited = !promo.limit;
  const usageStr = isUnlimited ? "Unlimited" : `${promo.used} / ${promo.limit}`;
  const valueStr =
    promo.type === "percentage" ? `${promo.value}%` : `$${promo.value}`;

  return (
    <div
      role="row"
      aria-label={`Promo code ${promo.code}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`grid items-center gap-2 px-4 py-3 border-b border-neutral-100 last:border-0 transition-colors ${
        hover ? "bg-neutral-50" : "bg-white"
      }`}
      style={{ gridTemplateColumns: "1fr 90px 70px 110px 90px 72px" }}
    >
      <span className="font-mono text-[13px] font-bold text-neutral-800 tracking-wide">
        {promo.code}
      </span>
      <span className="text-xs text-neutral-500">
        {promo.type === "percentage" ? "Percentage" : "Fixed"}
      </span>
      <span className="text-[13px] font-semibold text-neutral-800">
        {valueStr}
      </span>
      <span className="text-xs text-neutral-500">{usageStr}</span>
      <StatusBadge status={promo.status} />
      <div
        className={`flex items-center justify-end gap-1 transition-opacity ${hover ? "opacity-100" : "opacity-0"}`}
      >
        <IconButton
          label={`Edit ${promo.code}`}
          icon={<Pencil size={12} strokeWidth={2} />}
          onClick={() => onEdit(promo)}
        />
        <IconButton
          label={`${promo.status === "active" ? "Pause" : "Resume"} ${promo.code}`}
          icon={
            promo.status === "active" ? (
              <Pause size={12} strokeWidth={2} />
            ) : (
              <Play size={12} strokeWidth={2} />
            )
          }
          onClick={() => dispatch({ type: "TOGGLE", id: promo.id })}
        />
        <IconButton
          label={`Delete ${promo.code}`}
          icon={<Trash2 size={12} strokeWidth={2} />}
          onClick={() => dispatch({ type: "REMOVE", id: promo.id })}
          danger
        />
      </div>
    </div>
  );
};

// ─── IconButton ───────────────────────────────────────────────────────────────

interface IconButtonProps {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  danger?: boolean;
}

const IconButton: FC<IconButtonProps> = ({ label, icon, onClick, danger }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className={`p-1 border rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${
      danger
        ? "border-neutral-200 text-neutral-400 hover:text-red-500 hover:border-red-200 focus-visible:ring-red-300"
        : "border-neutral-200 text-neutral-400 hover:text-neutral-700 hover:border-neutral-400 focus-visible:ring-neutral-400"
    }`}
  >
    {icon}
  </button>
);

// ─── Column Headers ───────────────────────────────────────────────────────────

const ColHeaders: FC = () => (
  <div
    className="hidden md:grid gap-2 px-4 py-2 border-b border-neutral-200"
    style={{ gridTemplateColumns: "1fr 90px 70px 110px 90px 72px" }}
  >
    {["Code", "Type", "Value", "Usage", "Status", ""].map((label, i) => (
      <span
        key={i}
        className="text-[10px] font-bold uppercase tracking-widest text-neutral-400"
      >
        {label}
      </span>
    ))}
  </div>
);

// ─── Empty State ──────────────────────────────────────────────────────────────

const EmptyState: FC<{ onAdd: () => void }> = ({ onAdd }) => (
  <div className="flex flex-col items-center justify-center py-8 gap-2">
    <div className="w-9 h-9 rounded bg-neutral-100 flex items-center justify-center text-neutral-400">
      <Tag size={18} strokeWidth={1.5} />
    </div>
    <p className="text-sm text-neutral-500 font-medium">No promo codes yet</p>
    <p className="text-xs text-neutral-400">
      Create codes to offer discounts to attendees
    </p>
    <button
      onClick={onAdd}
      className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-neutral-900 text-white rounded hover:bg-neutral-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-800"
    >
      <Plus size={12} strokeWidth={2.5} />
      Add code
    </button>
  </div>
);

// ─── Summary Bar ──────────────────────────────────────────────────────────────

const SummaryBar: FC = () => {
  const { codes } = usePromoContext();
  const active = codes.filter((c) => c.status === "active").length;
  const totalUses = codes.reduce((s, c) => s + (c.used || 0), 0);

  const pill = (value: string | number, label: string) => (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-neutral-100 border border-neutral-200 rounded-full text-[11px] text-neutral-500">
      <span className="font-bold text-neutral-700">{value}</span>
      {label}
    </span>
  );

  return (
    <div className="mt-3 pt-3 border-t border-neutral-100 flex flex-wrap gap-1.5 px-4">
      {pill(codes.length, "total")}
      {pill(active, "active")}
      {pill(totalUses, "uses")}
    </div>
  );
};

// ─── Modal ────────────────────────────────────────────────────────────────────

type ModalMode = { kind: "add" } | { kind: "edit"; id: string };

interface ModalProps {
  mode: ModalMode;
  form: PromoFormState;
  setForm: React.Dispatch<React.SetStateAction<PromoFormState>>;
  onSave: () => void;
  onClose: () => void;
}

const PromoModal: FC<ModalProps> = ({
  mode,
  form,
  setForm,
  onSave,
  onClose,
}) => {
  const id = useId();
  const codeRef = useRef<HTMLInputElement>(null);
  const isEdit = mode.kind === "edit";

  useEffect(() => {
    codeRef.current?.focus();
  }, []);

  const canSave =
    form.code.trim().length > 0 &&
    form.value.trim().length > 0 &&
    parseFloat(form.value) > 0;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const inputCls =
    "w-full px-2.5 py-2 text-sm font-medium bg-white border border-neutral-200 rounded text-neutral-800 placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-800/10 focus:border-neutral-400 transition-all";

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/30 rounded-lg"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal
        aria-label={isEdit ? "Edit promo code" : "New promo code"}
        className="bg-white border border-neutral-200 rounded-md w-80 p-5 shadow-lg"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center">
              <Tag size={12} strokeWidth={2} className="text-white" />
            </div>
            <span className="text-[13px] font-bold text-neutral-800">
              {isEdit ? "Edit promo code" : "New promo code"}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1 rounded text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
          >
            <X size={15} />
          </button>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-3">
          {/* Code */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor={`${id}-code`}
              className="text-[10px] font-bold uppercase tracking-widest text-neutral-400"
            >
              Code
            </label>
            <input
              ref={codeRef}
              id={`${id}-code`}
              type="text"
              value={form.code}
              placeholder="e.g. SUMMER25"
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))
              }
              className={`${inputCls} uppercase`}
            />
          </div>

          {/* Type + Value */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <label
                htmlFor={`${id}-type`}
                className="text-[10px] font-bold uppercase tracking-widest text-neutral-400"
              >
                Type
              </label>
              <select
                id={`${id}-type`}
                value={form.type}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  setForm((f) => ({
                    ...f,
                    type: e.target.value as DiscountType,
                  }))
                }
                className={inputCls}
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed ($)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor={`${id}-value`}
                className="text-[10px] font-bold uppercase tracking-widest text-neutral-400"
              >
                Value
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-2.5 text-neutral-400 pointer-events-none flex items-center">
                  {form.type === "percentage" ? (
                    <Percent size={11} strokeWidth={2} />
                  ) : (
                    <DollarSign size={11} strokeWidth={2} />
                  )}
                </span>
                <input
                  id={`${id}-value`}
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.value}
                  placeholder={
                    form.type === "percentage" ? "e.g. 20" : "e.g. 10"
                  }
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setForm((f) => ({ ...f, value: e.target.value }))
                  }
                  className={`${inputCls} pl-7`}
                />
              </div>
            </div>
          </div>

          {/* Usage limit */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor={`${id}-limit`}
              className="text-[10px] font-bold uppercase tracking-widest text-neutral-400"
            >
              Usage limit
            </label>
            <input
              id={`${id}-limit`}
              type="number"
              min="0"
              step="1"
              value={form.limit}
              placeholder="Leave blank for unlimited"
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setForm((f) => ({ ...f, limit: e.target.value }))
              }
              className={inputCls}
            />
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor={`${id}-status`}
              className="text-[10px] font-bold uppercase tracking-widest text-neutral-400"
            >
              Status
            </label>
            <select
              id={`${id}-status`}
              value={form.status}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                setForm((f) => ({
                  ...f,
                  status: e.target.value as PromoStatus,
                }))
              }
              className={inputCls}
            >
              <option value="active">Active</option>
              <option value="paused">Paused</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-neutral-100">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 text-xs font-semibold text-neutral-600 border border-neutral-200 rounded hover:bg-neutral-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            disabled={!canSave}
            className="px-4 py-1.5 text-xs font-bold text-white bg-neutral-900 rounded hover:bg-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-800"
          >
            {isEdit ? "Save changes" : "Add code"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Root ─────────────────────────────────────────────────────────────────────

interface RootProps {
  initialCodes?: PromoCode[];
  onChange?: (codes: PromoCode[]) => void;
  className?: string;
}

const Root: FC<RootProps> = ({
  initialCodes = DEFAULT_CODES,
  onChange,
  className,
}) => {
  const [codes, dispatch] = useReducer(promoReducer, initialCodes);
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);
  const [form, setForm] = useState<PromoFormState>(EMPTY_FORM);
  const containerRef = useRef<HTMLDivElement>(null);

  const prevRef = useRef(codes);
  useEffect(() => {
    if (prevRef.current !== codes) {
      prevRef.current = codes;
      onChange?.(codes);
    }
  }, [codes, onChange]);

  const openAdd = useCallback(() => {
    setForm(EMPTY_FORM);
    setModalMode({ kind: "add" });
  }, []);

  const openEdit = useCallback((promo: PromoCode) => {
    setForm({
      code: promo.code,
      type: promo.type,
      value: promo.value,
      limit: promo.limit,
      status: promo.status,
    });
    setModalMode({ kind: "edit", id: promo.id });
  }, []);

  const handleSave = useCallback(() => {
    if (!modalMode) return;
    if (modalMode.kind === "add") {
      dispatch({
        type: "ADD",
        payload: { id: uid(), ...form, used: 0, code: form.code.toUpperCase() },
      });
    } else {
      dispatch({
        type: "UPDATE",
        id: modalMode.id,
        patch: { ...form, code: form.code.toUpperCase() },
      });
    }
    setModalMode(null);
  }, [modalMode, form]);

  return (
    <PromoContext.Provider value={{ codes, dispatch }}>
      <div ref={containerRef} className="relative">
        <section
          aria-label="Promo codes"
          className={`bg-[#f5f4ef] rounded-lg pb-4 ${className ?? ""}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 pt-4 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-[26px] h-[26px] rounded-[5px] bg-neutral-900 flex items-center justify-center flex-shrink-0">
                <Tag size={12} strokeWidth={2} className="text-white" />
              </div>
              <h2 className="text-[13px] font-bold text-neutral-800 tracking-tight">
                Promo codes
              </h2>
            </div>
            <button
              onClick={openAdd}
              aria-label="Add promo code"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-neutral-900 text-white rounded hover:bg-neutral-700 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-800"
            >
              <Plus size={12} strokeWidth={3} />
              Add code
            </button>
          </div>

          {codes.length > 0 && <ColHeaders />}

          {codes.length === 0 ? (
            <EmptyState onAdd={openAdd} />
          ) : (
            <div
              role="table"
              aria-label="Promo codes list"
              className="bg-white border border-neutral-200 rounded mx-0"
            >
              {codes.map((p) => (
                <PromoRow key={p.id} promo={p} onEdit={openEdit} />
              ))}
            </div>
          )}

          {codes.length > 0 && <SummaryBar />}
        </section>

        {modalMode && (
          <PromoModal
            mode={modalMode}
            form={form}
            setForm={setForm}
            onSave={handleSave}
            onClose={() => setModalMode(null)}
          />
        )}
      </div>
    </PromoContext.Provider>
  );
};

// ─── Compound Export ──────────────────────────────────────────────────────────

/**
 * PromoCodes — Compound Component
 *
 * Usage (default):
 *   <PromoCodes.Root />
 *
 * Usage (controlled, with onChange):
 *   <PromoCodes.Root initialCodes={codes} onChange={setCodes} />
 */
export const PromoCodes = {
  Root,
  ColHeaders,
  PromoRow,
  SummaryBar,
  StatusBadge,
} as const;

export { usePromoContext };
export type { PromoAction };

export default PromoCodes;
