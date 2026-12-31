import type { ReactNode } from "react";
import Icon from "./Icon";

interface ModalProps {
  title: string;
  description: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({
  title,
  description,
  onClose,
  children,
}: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex overflow-y-auto bg-black/50 p-s250">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="m-auto flex w-full max-w-modal flex-col gap-s250 rounded-card bg-white px-s250 py-s300 tablet:p-s400"
      >
        <div className="flex items-center justify-between gap-s250">
          <h2 id="modal-title" className="text-preset-2 tablet:text-preset-1">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex shrink-0 text-grey-500 transition-colors hover:text-grey-900"
          >
            <Icon src="/images/icon-close-modal.svg" size="size-s400" />
          </button>
        </div>

        <p className="text-grey-500">{description}</p>

        {children}
      </div>
    </div>
  );
}
