import React from 'react';
import { motion } from 'framer-motion';
import { ListItem as ListItemType } from '../types';
import { formatDate, formatRelativeTime } from '../utils/dateUtils';
import { Button } from './ui/Button';
import { LuPencilLine, LuTrash2 } from 'react-icons/lu';

type ListItemProps = {
  item: ListItemType;
  onEdit: () => void;
  onDelete: () => void;
};

export const ListItem: React.FC<ListItemProps> = ({ item, onEdit, onDelete }) => {


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="md:flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {item.title}
            </h3>

          </div>
          
          <p className="text-gray-600 mb-3 line-clamp-2">
            {item.subtitle}
          </p>
          
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>
              Created {formatDate(item.createdAt)} ({formatRelativeTime(item.createdAt)})
            </span>
            {item.dateModified && (
              <span>
                Modified {formatDate(item.dateModified)} ({formatRelativeTime(item.dateModified)})
              </span>
            )}
          </div>
          

        </div>
        
        <div className="flex items-center gap-2 pt-5 md:pt-0 md:ml-4">
          <Button
            variant="purple"
            size="sm"
            onClick={onEdit}
            className="flex items-center gap-1"
          >
            <LuPencilLine className="w-4 h-4" />
            Edit
          </Button>
          
          <Button
            variant="danger"
            size="sm"
            onClick={onDelete}
            className="flex items-center gap-1"
          >
            <LuTrash2 className="w-4 h-4" />
            Delete
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
