import { useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff, type LucideIcon } from 'lucide-react';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: LucideIcon;
  error?: string;
}

export default function FormField({ label, icon: Icon, error, type = 'text', id, ...props }: FormFieldProps) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div>
      <label htmlFor={fieldId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-cream/70">
        {label}
      </label>
      <div className="relative">
        <Icon size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cream/40" />
        <input
          id={fieldId}
          type={isPassword ? (show ? 'text' : 'password') : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`w-full rounded-xl border bg-cream/10 py-3 pl-11 text-sm text-cream placeholder:text-cream/35 outline-none transition-colors focus-visible:outline-2 focus-visible:outline-ember ${
            isPassword ? 'pr-11' : 'pr-4'
          } ${error ? 'border-red-400/60' : 'border-cream/15 focus:border-ember/50'}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream"
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
      </div>
      {error && (
        <p id={`${fieldId}-error`} className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
