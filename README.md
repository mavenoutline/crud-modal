# @mavenoutline/crud-modal

A production-ready, reusable **CRUD Modal** for **Laravel + Inertia + React + ShadCN UI** stacks. Uses **Radix Dialog** primitives and **React Query** with **Axios**. Drop it anywhere to manage small resources (expense categories, designations, tags, etc.) without separate pages.

## Install
```bash
npm i @mavenoutline/crud-modal axios @tanstack/react-query @radix-ui/react-dialog
```

Ensure a React Query provider exists in your app root:
```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const qc = new QueryClient();

export function AppProvider({ children }: { children: React.ReactNode }) {
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}
```

### Backend (Laravel)
Use standard RESTful routes and return **JSON** from controllers:
```php
// routes/web.php or routes/api.php
Route::resource('expense-categories', ExpenseCategoryController::class);
```
Typical controller shape:
```php
public function index() { return response()->json(ExpenseCategory::latest()->get()); }
public function store(Request $r) { $item = ExpenseCategory::create($r->all()); return response()->json($item, 201); }
public function update(Request $r, ExpenseCategory $expenseCategory) { $expenseCategory->update($r->all()); return response()->json($expenseCategory); }
public function destroy(ExpenseCategory $expenseCategory) { $expenseCategory->delete(); return response()->json(['ok' => true]); }
```

## Usage
```tsx
import { CrudModal, laravelResourceAdapter } from '@mavenoutline/crud-modal';
import { useState } from 'react';

export function ExpenseCategoriesWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className="rounded-xl bg-black text-white px-3 py-2">Manage Expense Categories</button>
      <CrudModal
        title="Expense Categories"
        open={open}
        onOpenChange={setOpen}
        adapter={laravelResourceAdapter('expense-categories')}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'description', label: 'Description' }
        ]}
        fields={[
          { type: 'text', name: 'name', label: 'Category Name', required: true },
          { type: 'textarea', name: 'description', label: 'Description' }
        ]}
      />
    </>
  );
}
```

## Customization
- **Endpoints**: Provide a custom adapter if your routes differ (v2 APIs, query params, UUID keys, etc.).
- **Transforms**: Use `listTransform`, `itemTransform`, `formTransform` to shape data.
- **Styling**: Tailwind classes baked in; works alongside ShadCN. You can wrap/replace primitives.

## Roadmap
- Pagination & filters
- Zod validation integration
- Bulk actions

---