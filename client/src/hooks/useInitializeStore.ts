import { useEffect } from 'react';
import { useContentStore } from '@/store/contentStore';

export function useInitializeStore() {
  const fetchAll = useContentStore((state) => state.fetchAll);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);
}
