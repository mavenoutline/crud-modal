import { Field } from '../types';
import { Input, Textarea, Select, Checkbox, Button } from './BasePrimitives';
import { useEffect, useState } from 'react';

export function DynamicForm({
  fields,
  initial,
  onSubmit,
  submitLabel = 'Save',
  submitting = false,
}: {
  fields: Field[];
  initial?: Record<string, any>;
  onSubmit: (values: Record<string, any>) => void | Promise<void>;
  submitLabel?: string;
  submitting?: boolean;
}) {
  const [values, setValues] = useState<Record<string, any>>({});

  useEffect(() => {
    setValues(initial ?? {});
  }, [initial]);

  const set = (name: string, value: any) => setValues((v) => ({ ...v, [name]: value }));

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await onSubmit(values);
      }}
      className="space-y-3"
    >
      {fields.map((f) => {
        if (f.type === 'hidden') return <input key={f.name} type="hidden" value={(f as any).value ?? values[f.name]} />;
        return (
          <div key={f.name} className="grid gap-1">
            <label className="text-sm font-medium">{(f as any).label}</label>
            {f.type === 'text' && (
              <Input placeholder={(f as any).placeholder} required={(f as any).required} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />
            )}
            {f.type === 'number' && (
              <Input type="number" required={(f as any).required} value={values[f.name] ?? ''} onChange={(e) => set(f.name, Number(e.target.value))} />)
            }
            {f.type === 'date' && (
              <Input type="date" required={(f as any).required} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />)
            }
            {f.type === 'textarea' && (
              <Textarea placeholder={(f as any).placeholder} required={(f as any).required} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />
            )}
            {f.type === 'select' && (
              <Select value={values[f.name]} onChange={(v) => set(f.name, v)} options={(f as any).options} />
            )}
            {f.type === 'checkbox' && (
              <Checkbox checked={!!values[f.name]} onChange={(c) => set(f.name, c)} label={(f as any).label} />
            )}
          </div>
        );
      })}
      <div className="pt-2">
        <Button type="submit" disabled={submitting}>{submitting ? 'Saving…' : submitLabel}</Button>
      </div>
    </form>
  );
}