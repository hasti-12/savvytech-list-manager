import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import {ListItem, CreateItemData, UpdateItemData, ListState, ListActions} from '../types';
import {StorageService} from '../services/storageService';
import {generateId} from '../utils/dateUtils';

const initialState: ListState = {
    items: StorageService.getItems(),
    loading: false,
    error: null,
};

export const useListStore = create<ListState & ListActions>()(
    devtools<ListState & ListActions>(
        (set, get) => ({
            ...initialState,

            addItem: async (itemData: CreateItemData) => {
                set({loading: true, error: null});

                try {
                    const newItem: ListItem = {
                        id: generateId(),
                        title: itemData.title,
                        subtitle: itemData.subtitle,
                        createdAt: itemData.date ?? new Date(),
                    };

                    const currentItems = get().items;
                    const updatedItems = [newItem, ...currentItems];

                    set({items: updatedItems});
                    StorageService.saveItems(updatedItems);
                } catch (error) {
                    set({error: 'Failed to add item'});
                } finally {
                    set({loading: false});
                }
            },

            updateItem: async (itemData: UpdateItemData) => {
                set({loading: true, error: null});

                try {
                    const currentItems = get().items;
                    const updatedItems = currentItems.map(item =>
                        item.id === itemData.id
                            ? {
                                ...item,
                                title: itemData.title || item.title,
                                subtitle: itemData.subtitle || item.subtitle,
                                createdAt: itemData.date ? new Date(itemData.date) : item.createdAt,
                                dateModified: new Date()
                            }
                            : item
                    );

                    set({items: updatedItems});
                    StorageService.saveItems(updatedItems);
                } catch (error) {
                    set({error: 'Failed to update item'});
                } finally {
                    set({loading: false});
                }
            },

            deleteItem: async (id: string) => {
                set({loading: true, error: null});

                try {
                    const currentItems = get().items;
                    const updatedItems = currentItems.filter(item => item.id !== id);
                    set({items: updatedItems});
                    StorageService.saveItems(updatedItems);
                } catch (error) {
                    set({error: 'Failed to delete item'});
                } finally {
                    set({loading: false});
                }
            },

            clearError: () => {
                set({error: null});
            },
        }),
        {
            name: 'list-store',
        }
    )
);
