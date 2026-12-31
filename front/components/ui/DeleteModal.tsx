"use client";

import Modal from "./Modal";
import PrimaryButton from "./PrimaryButton";

interface DeleteModalProps {
  name: string;
  type: "budget" | "pot";
  onClose: () => void;
}

export default function DeleteModal({ name, type, onClose }: DeleteModalProps) {
  return (
    <Modal
      title={`Delete ‘${name}’?`}
      description={`Are you sure you want to delete this ${type}? This action cannot be reversed, and all the data inside it will be removed forever.`}
      onClose={onClose}
    >
      <PrimaryButton type="button" variant="destroy">
        Yes, Confirm Deletion
      </PrimaryButton>
      <button
        type="button"
        onClick={onClose}
        className="text-grey-500 transition-colors hover:text-grey-900"
      >
        No, Go Back
      </button>
    </Modal>
  );
}
