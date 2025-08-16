import type { ReactNode } from 'react';

export type Column<TRow> = {
  key: keyof TRow | string;
  label: string;
  render?: (row: TRow) => ReactNode;
  className?: string;
};

export type FieldOption = { label: string; value: string | number };

export type Field =
  | { type: 'text' | 'textarea' | 'number' | 'date'; name: string; label: string; placeholder?: string; required?: boolean }
  | { type: 'select'; name: string; label: string; options: FieldOption[]; required?: boolean }
  | { type: 'checkbox'; name: string; label: string }
  | { type: 'hidden'; name: string; value?: string | number };

export type Endpoints = {
  index: string; // GET
  store: string; // POST
  update: (id: string | number) => string; // PUT/PATCH
  destroy: (id: string | number) => string; // DELETE
};

export type CrudAdapter<TForm = Record<string, any>, TRow = any> = {
  endpoints: Endpoints;
  listTransform?: (raw: any) => TRow[];
  itemTransform?: (raw: any) => TRow;
  formTransform?: (form: TForm) => any;
  idKey?: keyof TRow | string; // default: 'id'
  methodForUpdate?: 'put' | 'patch'; // default: put
};

export type CrudModalProps<TRow = any, TForm = Record<string, any>> = {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  columns: Column<TRow>[];
  fields: Field[];
  adapter: CrudAdapter<TForm, TRow>;
  onMutateSuccess?: () => void;
  className?: string;
  components?: Partial<CrudComponents<TRow>>;
};

export type CrudComponents<TRow> = {
  Table: (props: { columns: Column<TRow>[]; data: TRow[]; onEdit: (row: TRow) => void; onDelete: (row: TRow) => void }) => JSX.Element;
  Form: (props: { fields: Field[]; values: Record<string, any>; onChange: (name: string, value: any) => void; submitLabel?: string; onSubmit: () => void; submitting?: boolean }) => JSX.Element;
  Button: (props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'destructive' }) => JSX.Element;
  Input: (props: React.InputHTMLAttributes<HTMLInputElement>) => JSX.Element;
  Textarea: (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => JSX.Element;
  Select: (props: { value?: string | number; onChange?: (v: any) => void; options: FieldOption[] }) => JSX.Element;
  Checkbox: (props: { checked?: boolean; onChange?: (c: boolean) => void; label?: string }) => JSX.Element;
};