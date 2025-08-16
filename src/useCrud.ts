import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { CrudAdapter } from './types';

export function useCrud<TRow = any, TForm = any>(adapter: CrudAdapter<TForm, TRow>) {
  const qc = useQueryClient();
  const key = ['crud', adapter.endpoints.index];

  const listQuery = useQuery<TRow[]>({
    queryKey: key,
    queryFn: async () => {
      const res = await axios.get(adapter.endpoints.index);
      const data = adapter.listTransform ? adapter.listTransform(res.data) : res.data;
      return data as TRow[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async (payload: TForm) => {
      const body = adapter.formTransform ? adapter.formTransform(payload) : payload;
      const res = await axios.post(adapter.endpoints.store, body);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  const updateMutation = useMutation({
    mutationFn: async (data: { id: string | number; payload: TForm }) => {
      const body = adapter.formTransform ? adapter.formTransform(data.payload) : data.payload;
      const url = adapter.endpoints.update(data.id);
      const method = adapter.methodForUpdate ?? 'put';
      const res = await axios({ url, method, data: body });
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string | number) => {
      const url = adapter.endpoints.destroy(id);
      const res = await axios.delete(url);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  return { listQuery, createMutation, updateMutation, deleteMutation };
}