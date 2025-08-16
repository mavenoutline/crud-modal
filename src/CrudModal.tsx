import { useMemo, useState } from 'react';
import { CrudModalProps } from './types';
import { useCrud } from './useCrud';
import { Modal, Button } from './components/BasePrimitives';
import { DynamicForm } from './components/DynamicForm';
import { SimpleTable } from './components/SimpleTable';

export function CrudModal<TRow = any, TForm = Record<string, any>>({
  title,
  open,
  onOpenChange,
  columns,
  fields,
  adapter,
  onMutateSuccess,
  className,
}: CrudModalProps<TRow, TForm>) {
  const { listQuery, createMutation, updateMutation, deleteMutation } = useCrud<TRow, TForm>(adapter);
  const [mode, setMode] = useState<'list' | 'create' | 'edit'>('list');
  const [current, setCurrent] = useState<any>(null);

  const idKey = (adapter.idKey ?? 'id') as string;

  const resetToList = () => {
    setMode('list');
    setCurrent(null);
  };

  const onCreate = async (values: any) => {
    await createMutation.mutateAsync(values);
    onMutateSuccess?.();
    resetToList();
  };

  const onUpdate = async (values: any) => {
    const id = current?.[idKey];
    if (!id) return;
    await updateMutation.mutateAsync({ id, payload: values });
    onMutateSuccess?.();
    resetToList();
  };

  const onDelete = async (row: any) => {
    const id = row?.[idKey];
    if (!id) return;
    if (confirm('Delete this record?')) {
      await deleteMutation.mutateAsync(id);
      onMutateSuccess?.();
    }
  };

  const content = useMemo(() => {
    if (mode === 'create') {
      return (
        <DynamicForm
          fields={fields}
          onSubmit={onCreate}
          submitLabel={createMutation.isPending ? 'Saving…' : 'Save'}
          submitting={createMutation.isPending}
        />
      );
    }
    if (mode === 'edit') {
      return (
        <DynamicForm
          fields={fields}
          initial={current ?? {}}
          onSubmit={onUpdate}
          submitLabel={updateMutation.isPending ? 'Updating…' : 'Update'}
          submitting={updateMutation.isPending}
        />
      );
    }
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">{listQuery.isLoading ? 'Loading…' : `${(listQuery.data?.length ?? 0)} items`}</div>
          <Button onClick={() => setMode('create')}>Add New</Button>
        </div>
        <SimpleTable
          columns={columns as any}
          data={(listQuery.data as any) ?? []}
          onEdit={(row) => { setCurrent(row); setMode('edit'); }}
          onDelete={onDelete}
        />
      </div>
    );
  }, [mode, current, listQuery.data, listQuery.isLoading, createMutation.isPending, updateMutation.isPending, columns, fields]);

  return (
    <Modal open={open} onOpenChange={(o) => { if (!o) resetToList(); onOpenChange(o); }} title={title} className={className}>
      {content}
    </Modal>
  );
}
