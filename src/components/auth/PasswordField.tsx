import { useMemo, useState } from "react";
import { Check, Eye, EyeOff, Lock, X } from "lucide-react";
import { cn } from "@/lib/utils";

type PasswordFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  showStrength?: boolean;
};

const hasSequentialPattern = (value: string) => {
  const normalized = value.toLowerCase();
  const sequences = [
    "0123456789",
    "9876543210",
    "abcdefghijklmnopqrstuvwxyz",
    "zyxwvutsrqponmlkjihgfedcba",
    "qwertyuiop",
    "poiuytrewq",
  ];

  return sequences.some((sequence) => {
    for (let size = 4; size <= Math.min(normalized.length, sequence.length); size += 1) {
      for (let start = 0; start <= sequence.length - size; start += 1) {
        if (normalized.includes(sequence.slice(start, start + size))) return true;
      }
    }
    return false;
  });
};

const isSimplePassword = (value: string) => {
  const normalized = value.toLowerCase();
  const commonPasswords = [
    "password",
    "password1",
    "password123",
    "12345678",
    "123456789",
    "qwerty123",
    "admin123",
    "letmein",
    "welcome1",
  ];

  return (
    commonPasswords.includes(normalized) ||
    /^(\d+)$/.test(value) ||
    /^([a-z]+)$/i.test(value) ||
    /(.)\1{3,}/.test(value) ||
    hasSequentialPattern(value)
  );
};

const getPasswordChecks = (value: string) => {
  return [
    { label: "Minimum 8 characters", passed: value.length >= 8 },
    { label: "Letters", passed: /[a-z]/i.test(value) },
    { label: "Number", passed: /\d/.test(value) },
    { label: "Special symbol", passed: /[^A-Za-z0-9]/.test(value) },
  ];
};

const getStrength = (value: string) => {
  const categoryCount = [
    /[a-z]/.test(value),
    /[A-Z]/.test(value),
    /\d/.test(value),
    /[^A-Za-z0-9]/.test(value),
  ].filter(Boolean).length;
  const simple = isSimplePassword(value);

  if (!value) return { label: "Start typing", color: "bg-slate-200", text: "text-slate-400", width: "w-1/12" };
  if (value.length < 8 || simple || categoryCount < 2) {
    return { label: "Weak", color: "bg-red-500", text: "text-red-600", width: "w-1/4" };
  }
  if (value.length < 12 || categoryCount < 4) {
    return { label: "Medium", color: "bg-blue-500", text: "text-blue-600", width: "w-2/3" };
  }
  return { label: "Strong", color: "bg-emerald-500", text: "text-emerald-600", width: "w-full" };
};

export function PasswordField({
  label,
  value,
  onChange,
  placeholder = "Enter password",
  required,
  autoComplete,
  showStrength = false,
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const checks = useMemo(() => getPasswordChecks(value), [value]);
  const strength = getStrength(value);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {label}
        </label>
      </div>
      <div className="relative rounded-sm border border-slate-200 bg-white px-4 py-3 flex items-center focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-[var(--m-accent)] transition-all">
        <Lock className="h-4 w-4 text-slate-400 mr-2.5 shrink-0" />
        <input
          type={isVisible ? "text" : "password"}
          required={required}
          autoComplete={autoComplete}
          className="bg-transparent border-none outline-none text-slate-900 text-sm w-full font-medium pr-9"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          onClick={() => setIsVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1.5 text-slate-400 transition hover:bg-slate-50 hover:text-slate-700"
          aria-label={isVisible ? "Hide password" : "Show password"}
        >
          {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {showStrength && (
        <div className="mt-3 rounded-sm border border-slate-200 bg-white p-3">
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div className={cn("h-full rounded-full transition-all", strength.color, strength.width)} />
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {checks.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "flex items-center gap-2 text-[11px] font-semibold",
                  item.passed ? "text-slate-800" : "text-slate-400",
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-full border",
                    item.passed
                      ? "border-emerald-400 bg-emerald-50 text-emerald-600"
                      : "border-slate-200 bg-slate-50 text-slate-300",
                  )}
                >
                  {item.passed ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
