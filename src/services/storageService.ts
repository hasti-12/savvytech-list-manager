import { ListItem } from '../types';

const STORAGE_KEY = 'savvytech-list-items';

type RawItem = Omit<ListItem, 'dateCreated' | 'dateModified'> & {
  createdAt: string | number | Date;
  dateModified?: string | number | Date;
};

export class StorageService {
  static getItems(): ListItem[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      
      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed)) return [];

      const items = (parsed as RawItem[]).map((item) => ({
        ...item,
        createdAt: new Date(item.createdAt),
        dateModified: item.dateModified ? new Date(item.dateModified) : undefined,
      }));
      return items;
    } catch (error) {
      console.error('Error loading items from storage:', error);
      return [];
    }
  }

  static saveItems(items: ListItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error saving items to storage:', error);
    }
  }
}
