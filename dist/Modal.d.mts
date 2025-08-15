import * as react_jsx_runtime from 'react/jsx-runtime';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    escapeClose?: boolean;
    clickClose?: boolean;
    showCloseButton?: boolean;
    closeButton?: React.ReactNode;
    fadeDuration?: number;
    closeClass?: string;
    zIndex?: number;
    overlayClassName?: string;
    modalClassName?: string;
    minWidth?: string;
    maxWidth?: string;
    closePrevious?: boolean;
}

declare const Modal: ({ isOpen, onClose, children, escapeClose, clickClose, showCloseButton, closeButton, fadeDuration, zIndex, overlayClassName, modalClassName, closeClass, minWidth, maxWidth, }: ModalProps) => react_jsx_runtime.JSX.Element | null;

export { Modal as default };
