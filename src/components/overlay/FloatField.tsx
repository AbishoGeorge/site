import { useEffect, useLayoutEffect, useRef, type InputHTMLAttributes } from 'react';

/** useLayoutEffect in the browser, useEffect during prerender (where neither runs, but only one warns). */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'value' | 'onChange'> & {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Optional hint under the label, linked with aria-describedby. */
  hint?: string;
};

/** The input style from spec section 6: ivory field, hairline border, berry focus. */
const boxClass = (error?: string) =>
  `block w-full rounded-xl border bg-paper px-4 text-body text-ink placeholder:text-ink-muted transition-[border-color,box-shadow] duration-150 focus:border-berry-700 focus:outline-none focus:ring-2 focus:ring-berry-500/30 ${
    error ? 'border-red-600' : 'border-line hover:border-line-strong'
  }`;

const labelClass = 'mb-1.5 block text-small font-semibold text-ink';

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 text-small text-red-700">
      {error}
    </p>
  );
}

/**
 * A text field with its label above the box. (The name is historical: the label used to float inside the box.)
 * Required fields show "*" in the label; pass `required` to the input as well.
 */
export default function FloatField({ id, label, value, onChange, error, hint, ...input }: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-0.5 mb-1.5 text-small text-ink-muted">
          {hint}
        </p>
      )}
      <input
        {...input}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`h-12 ${boxClass(error)}`}
      />
      <ErrorText id={id} error={error} />
    </div>
  );
}

const MAX_HEIGHT = 200;

/** The same field as a text area: three lines tall, growing with the text up to about seven lines. */
export function FloatTextArea({
  id,
  label,
  value,
  onChange,
  placeholder,
  maxLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = '';
    if (value && el.scrollHeight > el.clientHeight) el.style.height = `${Math.min(el.scrollHeight + 2, MAX_HEIGHT)}px`;
  }, [value]);

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <textarea
        ref={ref}
        id={id}
        rows={3}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        className={`min-h-[96px] resize-none py-3 leading-6 ${boxClass()}`}
      />
    </div>
  );
}
