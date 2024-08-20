'use client';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';

function Modal({ children, onClose }: { children: React.ReactNode, onClose: () => void }) {
  return createPortal(
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className='backdrop'
        onClick={onClose}
      />
      <motion.dialog
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 },
        }}
        initial={'hidden'}
        animate={'visible'}
        exit={'hidden'}
        open
        className='modal'
      >
        {children}
      </motion.dialog>
    </>,
    document.body
  );
}

export default function ModalWrapper({ isOpen, onClose, children }: { isOpen: boolean, onClose: () => void; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {isOpen &&
        <Modal onClose={onClose}>
          {children}
        </Modal>}
    </AnimatePresence>
  );
}
