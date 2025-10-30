import React, {useEffect} from 'react';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {motion, AnimatePresence} from 'framer-motion';
import {ModalProps} from '../types';
import {itemSchema, ItemFormData} from '../utils/validation';
import {Button} from './ui/Button';
import {Input} from './ui/Input';
import {Textarea} from './ui/Textarea';
import {LuX} from 'react-icons/lu';

export const ItemModal: React.FC<ModalProps> = ({isOpen, onClose, item, mode, onSave}) => {

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: {errors, isSubmitting},
    } = useForm<ItemFormData>({
        resolver: zodResolver(itemSchema),
        defaultValues: {
            title: '',
            subtitle: '',
        },
    });


    useEffect(() => {
        if (item && mode === 'edit') {
            reset({
                title: item.title,
                subtitle: item.subtitle,
            });
        } else {
            reset({
                title: '',
                subtitle: '',
            });
        }
    }, [item, mode, reset, setValue]);

    const closeButton = () => {
        reset({
            title: '',
            subtitle: '',
        });
        onClose()
    }

    const onSubmit = async (data: ItemFormData) => {
        try {
            await onSave(data);
            closeButton()
        } catch (error) {
            console.error('Error saving item:', error);
        }
    };


    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
                    onClick={(e) => e.target === e.currentTarget && closeButton()}
                >
                    <motion.div
                        initial={{opacity: 0, scale: 0.95, y: 20}}
                        animate={{opacity: 1, scale: 1, y: 0}}
                        exit={{opacity: 0, scale: 0.95, y: 20}}
                        transition={{duration: 0.2}}
                        className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-900">
                                    {mode === 'edit' ? 'Edit Item' : 'Create New Item'}
                                </h2>
                                <button
                                    onClick={closeButton}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <LuX className="w-6 h-6"/>
                                </button>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <Input
                                    label="Title"
                                    placeholder="Enter item title"
                                    error={errors.title?.message}
                                    {...register('title')}
                                />

                                <Textarea
                                    label="Description"
                                    placeholder="Enter item description"
                                    error={errors.subtitle?.message}
                                    rows={3}
                                    {...register('subtitle')}
                                />

                                <div className="flex justify-end gap-3 pt-4">
                                    <Button
                                        type="button"
                                        variant="purple"
                                        onClick={closeButton}
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        loading={isSubmitting}
                                        disabled={isSubmitting}
                                    >
                                        {mode === 'edit' ? 'Update Item' : 'Create Item'}
                                    </Button>
                                </div>

                            </form>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
