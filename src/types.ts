export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  escapeClose?: boolean
  clickClose?: boolean
  showCloseButton?: boolean
  closeButton?: React.ReactNode,
  fadeDuration?: number
  closeClass?: string
  zIndex?: number
  overlayClassName?: string
  modalClassName?: string
  minWidth?: string
  maxWidth?: string
  closePrevious?: boolean
}
