import { useEffect, useRef } from 'react';
import { useContentStore } from '@/store/contentStore';

export function useInitializeStore() {
  const fetchAll = useContentStore((state) => state.fetchAll);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      fetchAll();
    }
  }, []);
}
