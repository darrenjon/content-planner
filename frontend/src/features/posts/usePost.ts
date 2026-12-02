import { skipToken, useQuery } from '@tanstack/react-query';
import { getPost } from '@/api/posts';
import { queryKeys } from '@/lib/queryKeys';

export function usePost(id?: number) {
  return useQuery({
    queryKey: queryKeys.post(id),
    queryFn: id === undefined ? skipToken : () => getPost(id),
    retry: false,
  });
}
