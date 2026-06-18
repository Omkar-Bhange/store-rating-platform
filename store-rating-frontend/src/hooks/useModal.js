import { useState, useCallback } from "react";

const useModal = (initialData = null) => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModalData] = useState(initialData);

  const openModal = useCallback((data = null) => {
    setModalData(data);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setModalData(initialData);
  }, [initialData]);

  const toggleModal = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const updateModalData = useCallback((data) => {
    setModalData((prev) => ({
      ...(prev || {}),
      ...(data || {}),
    }));
  }, []);

  const resetModal = useCallback(() => {
    setIsOpen(false);
    setModalData(initialData);
  }, [initialData]);

  return {
    isOpen,
    modalData,

    openModal,
    closeModal,
    toggleModal,

    setModalData,
    updateModalData,

    resetModal,
  };
};

export default useModal;