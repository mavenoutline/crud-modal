import { Column } from '../types';
import { Button } from './BasePrimitives';

export function SimpleTable<TRow>({ columns, data, onEdit, onDelete }: { columns: Column<TRow>[]; data: TRow[]; onEdit: (row: TRow) => void; onDelete: (row: TRow) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50">
            {columns.map((c) => (
              <th key={String(c.key)} className={`border px-3 py-2 text-left font-medium ${c.className ?? ''}`}>{c.label}</th>
            ))}
            <th className="border px-3 py-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.length ? (
            (data as any[]).map((row: any, idx: number) => (
              <tr key={row.id ?? idx} className="odd:bg-white even:bg-gray-50">
                {columns.map((c) => (
                  <td key={String(c.key)} className={`border px-3 py-2 ${c.className ?? ''}`}>{c.render ? c.render(row) : String(row[c.key as any] ?? '')}</td>
                ))}
                <td className="border px-3 py-2 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => onEdit(row)}>Edit</Button>
                    <Button variant="destructive" onClick={() => onDelete(row)}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="border px-3 py-6 text-center text-gray-500" colSpan={columns.length + 1}>No records</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}