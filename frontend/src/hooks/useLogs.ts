import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { ExecutionLog } from '../types';

export function useLogs(workflowId: string, page = 1) {
  return useQuery<ExecutionLog[]>({
    queryKey: ['logs', workflowId, page],
    queryFn: () => api.get(`/logs/workflow/${workflowId}?page=${page}`).then((r) => r.data),
    enabled: !!workflowId,
    refetchInterval: 5000, // poll every 5s for live updates
  });
}
