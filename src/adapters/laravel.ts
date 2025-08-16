import { CrudAdapter } from '../types';

/** Laravel-style REST adapter */
export const laravelResourceAdapter = <TForm = any, TRow = any>(resource: string): CrudAdapter<TForm, TRow> => ({
  endpoints: {
    index: `/${resource}`,
    store: `/${resource}`,
    update: (id) => `/${resource}/${id}`,
    destroy: (id) => `/${resource}/${id}`,
  },
  listTransform: (raw: any) => (Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : raw?.items ?? []),
  itemTransform: (raw: any) => raw?.data ?? raw,
  formTransform: (form: TForm) => form,
  idKey: 'id',
  methodForUpdate: 'put',
});