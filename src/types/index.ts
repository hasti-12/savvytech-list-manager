import type { ItemFormData } from '../utils/validation';

export type ListItem = {
  id: string;
  title: string;
  subtitle: string;
  createdAt: Date;
  dateModified?: Date;
};

export type CreateItemData = {
  title: string;
  subtitle: string;
  date?: Date;
};

export type UpdateItemData = Partial<CreateItemData> & {
  id: string;
};

export type ListState = {
  items: ListItem[];
  loading: boolean;
  error: string | null;
};

export type ListActions = {
  addItem: (item: CreateItemData) => Promise<void>;
  updateItem: (item: UpdateItemData) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  clearError: () => void;
};


export type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  item?: ListItem;
  mode: 'create' | 'edit';
  onSave: (data: ItemFormData) => Promise<void>;
};