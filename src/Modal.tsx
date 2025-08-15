import { useEffect, useState } from 'react'
import './Modal.css'
import type { ModalProps } from './types'

const Modal = ({
  isOpen,
  onClose,
  children,
  escapeClose = true,
  clickClose = true,
  showCloseButton = true,
  closeButton = "×",
  fadeDuration = 0,
  zIndex = 100,
  overlayClassName = '',
  modalClassName = '',
  closeClass = '',
  minWidth,
  maxWidth = "500px",
}: ModalProps) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>

    if (isOpen) {
      setIsVisible(true)
      setIsClosing(false)
      requestAnimationFrame(() => setHasMounted(true))
    } else if (isVisible) {
      setIsClosing(true)
      timeout = setTimeout(() => {
        setIsVisible(false)
        setIsClosing(false)
        setHasMounted(false)
      }, fadeDuration)
    }

    return () => clearTimeout(timeout)
  }, [isOpen, fadeDuration, isVisible])

  useEffect(() => {
    if (!isVisible || !escapeClose) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isVisible, escapeClose, onClose])

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isVisible])

  if (!hasMounted) return null

  const overlayAnimationName = isClosing ? 'fadeOut' : 'fadeIn'
  const modalAnimationName = isClosing ? 'scaleOut' : 'scaleIn'

  return (
    <div
      className={overlayClassName || 'modal-overlay'}
      style={{
        zIndex,
        animationName: overlayAnimationName,
        animationDuration: `${fadeDuration}ms`,
        animationFillMode: 'forwards',
      }}
      onClick={() => clickClose && onClose()}
    >
      <div
        className={modalClassName || 'modal-content'}
        style={{
          animationName: modalAnimationName,
          animationDuration: `${fadeDuration}ms`,
          animationFillMode: 'forwards',
          minWidth,
          maxWidth,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {showCloseButton && (
          <button
            className={closeClass || 'modal-close'}
            onClick={onClose}
          >
            {closeButton}
          </button>
        )}
        {children}
      </div>
    </div>
  )
}

export default Modal
