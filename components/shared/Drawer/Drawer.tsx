"use client";

import { Backdrop, IconButton, Text } from "@/components/shared";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect } from "react";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  "aria-label"?: string;
  closeLabel?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Drawer = ({
  isOpen,
  onClose,
  title,
  "aria-label": ariaLabel,
  closeLabel = "Close",
  children,
  footer
}: Readonly<DrawerProps>): React.ReactElement | null => {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  return (
    <>
      <Backdrop variant="overlay" onClick={onClose} />
      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900"
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? title}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
          <Text as="h2" size="xl" weight="semibold">
            {title}
          </Text>
          <IconButton
            icon={<XMarkIcon className="h-6 w-6" />}
            onClick={onClose}
            aria-label={closeLabel}
          />
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
        {footer != null && (
          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-800">
            {footer}
          </div>
        )}
      </aside>
    </>
  );
};

export default Drawer;
