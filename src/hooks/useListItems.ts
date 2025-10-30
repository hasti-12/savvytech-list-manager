import { useMemo } from 'react';
import { useListStore } from '../store/useListStore';

export const useListItems = () => {
  const { items } = useListStore();
  const itemsMemo = useMemo(() => items, [items]);

  return {
    items: itemsMemo,
  };
};
