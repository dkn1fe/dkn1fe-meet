
import { motion } from 'framer-motion';
import { useEffect } from 'react';

interface IModalLayoutProps {
  children: React.ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
}

/**
 *
 * Компонент Modal Layout
 *
 * Служит оберткой для модалок
 *
 * Содержит в себе затемнение экрана и анимацию появления
 *
 * @module Modals
 *
 * @param children - React.ReactNode (Модалка, которая добавляется в лайут)
 * @name ModalLayout
 * @returns ModalLayout component
 */
export const ModalLayout: React.FC<IModalLayoutProps> = ({
  children,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);
  return (
    <>
      {isOpen && (
        <motion.div
          className="modal-overlay bg-black/50 w-screen h-screen fixed top-0 left-0 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        />
      )}

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl flex flex-col justify-center items-center "
        >
          {children}
        </motion.div>
      )}
    </>
  );
};