import React, { useState } from 'react';
// Toaster is mounted globally in index.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useListStore } from './store/useListStore';
import { useListItems } from './hooks/useListItems';
import { ListItem } from './types';
import { Button } from './components/ui/Button';
import { ListItem as ListItemComponent } from './components/ListItem';
import { ItemModal } from './components/ItemModal';
import { LuPlus, LuAlertCircle, LuListChecks, LuSparkles, LuInbox } from 'react-icons/lu';
import { ConfirmDialog } from './components/ui/ConfirmDialog';
import toast from 'react-hot-toast';
import type { ItemFormData } from './utils/validation';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ListItem | undefined>();
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const addItem = useListStore((state) => state.addItem);
  const updateItem = useListStore((state) => state.updateItem);
  const deleteItem = useListStore((state) => state.deleteItem);
  const loading = useListStore((state) => state.loading);
  const error = useListStore((state) => state.error);
  
  const { items } = useListItems();

  const handleCreateItem = async (itemData: ItemFormData) => {
    try {
      await addItem(itemData);
      toast.success('Item created');
      setIsModalOpen(false);
      setEditingItem(undefined);
    } catch (error) {
      console.error('Error creating item:', error);
      toast.error('Failed to create item');
    }
  };

  const handleEditItem = async (itemData: ItemFormData) => {
    if (!editingItem) return;
    
    try {
      await updateItem({ id: editingItem.id, ...itemData });
      toast.success('Item updated');
      setIsModalOpen(false);
      setEditingItem(undefined);
    } catch (error) {
      console.error('Error updating item:', error);
      toast.error('Failed to update item');
    }
  };

  const handleDeleteItem = (id: string) => {
    setDeletingId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingId) return;
    setConfirmLoading(true);
    try {
      await deleteItem(deletingId);
      toast.success('Item deleted');
      setConfirmOpen(false);
      setDeletingId(null);
    } catch (error) {
      console.error('Error deleting item:', error);
      toast.error('Failed to delete item');
    } finally {
      setConfirmLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingItem(undefined);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const openEditModal = (item: ListItem) => {
    setEditingItem(item);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toaster is mounted at root */}
      
      {/* Header / Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="absolute inset-0 opacity-20" aria-hidden>
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white blur-3xl"></div>
        </div>
        <div className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                  <LuListChecks className="h-6 w-6" />
                </span>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold tracking-tight">List Manager</h1>
                  <p className="mt-1 text-white/80 text-sm md:text-base flex items-center gap-1">
                    <LuSparkles className="h-4 w-4" />
                    Organize, track, and manage your items with ease
                  </p>
                </div>
              </div>
              <div className="hidden sm:block">
                <Button onClick={openCreateModal} className="flex items-center gap-2 bg-white text-gray-900 hover:bg-white/90">
                  <LuPlus className="w-5 h-5" />
                  New Item
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* List Header */}
        <div className="flex items-center justify-between mb-6 mt-8">
          <h2 className="text-2xl font-semibold text-gray-900">Items List</h2>
          <Button onClick={openCreateModal} className="flex items-center gap-2 sm:hidden">
            <LuPlus className="w-5 h-5" />
            Create New Item
          </Button>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <LuAlertCircle className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-14 bg-white rounded-xl border border-gray-200 shadow-sm"
              >
                <LuInbox className="mx-auto h-14 w-14 text-gray-300" />
                <h3 className="mt-3 text-base font-semibold text-gray-900">No items yet</h3>
                <p className="mt-1 text-sm text-gray-500">Create your first item to get started.</p>
                <div className="mt-6">
                  <Button onClick={openCreateModal}>
                    Create New Item
                  </Button>
                </div>
              </motion.div>
            ) : (
              items.map((item) => (
                <ListItemComponent
                  key={item.id}
                  item={item}
                  onEdit={() => openEditModal(item)}
                  onDelete={() => handleDeleteItem(item.id)}
                />
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
              <span className="text-gray-700">Loading...</span>
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      <ItemModal
        isOpen={isModalOpen}
        onClose={closeModal}
        item={editingItem}
        mode={modalMode}
        onSave={modalMode === 'create' ? handleCreateItem : handleEditItem}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Delete item?"
        description="This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={() => { setConfirmOpen(false); setDeletingId(null); }}
        loading={confirmLoading}
      />
    </div>
  );
}

export default App;
