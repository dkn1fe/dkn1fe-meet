import { create } from 'zustand';

type ModalType = 'join' | null;

interface ModalStore {
  modalType: ModalType;
  setModalType: (type: ModalType, taskId?: string) => void;
  onCloseModal: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  modalType: null,
  setModalType: (type: ModalType) => set({ modalType: type }),
  onCloseModal: () => set({ modalType: null }),
}));