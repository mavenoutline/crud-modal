import * as Dialog from '@radix-ui/react-dialog';
import { useId } from 'react';

export const Modal: React.FC<{ open: boolean; onOpenChange: (o: boolean) => void; title: string; className?: string; children: React.ReactNode }>
= ({ open, onOpenChange, title, className, children }) => {
  const titleId = useId();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content aria-labelledby={titleId} className={`fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-2xl rounded-2xl bg-white p-4 shadow-xl focus:outline-none ${className ?? ''}`}>
          <div className="flex items-center justify-between gap-2 border-b pb-3">
            <Dialog.Title id={titleId} className="text-lg font-semibold">{title}</Dialog.Title>
            <Dialog.Close className="rounded-md border px-2 py-1 text-sm">Close</Dialog.Close>
          </div>
          <div className="mt-3">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'destructive' }> = ({ variant = 'default', className = '', ...rest }) => (
  <button
    className={`inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-medium shadow-sm transition ${
      variant === 'outline' ? 'border bg-white hover:bg-gray-50' : variant === 'destructive' ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-gray-900 text-white hover:bg-black'
    } ${className}`}
    {...rest}
  />
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 ${props.className ?? ''}`} />
);

export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea {...props} className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 ${props.className ?? ''}`} />
);

export const Select: React.FC<{ value?: string | number; onChange?: (v: any) => void; options: { label: string; value: string | number }[] }>
= ({ value, onChange, options }) => (
  <select value={value as any} onChange={(e) => onChange?.(e.target.value)} className="w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
    {options.map((o) => (
      <option key={o.value} value={o.value}>{o.label}</option>
    ))}
  </select>
);

export const Checkbox: React.FC<{ checked?: boolean; onChange?: (c: boolean) => void; label?: string }> = ({ checked, onChange, label }) => (
  <label className="inline-flex items-center gap-2 text-sm">
    <input type="checkbox" checked={!!checked} onChange={(e) => onChange?.(e.target.checked)} className="h-4 w-4 rounded border" />
    {label}
  </label>
);