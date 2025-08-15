// src/Modal.tsx
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var Modal = ({
  isOpen,
  onClose,
  children,
  escapeClose = true,
  clickClose = true,
  showCloseButton = true,
  closeButton = "\xD7",
  fadeDuration = 0,
  zIndex = 100,
  overlayClassName = "",
  modalClassName = "",
  closeClass = "",
  minWidth,
  maxWidth = "500px"
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    let timeout;
    if (isOpen) {
      setIsVisible(true);
      setIsClosing(false);
      requestAnimationFrame(() => setHasMounted(true));
    } else if (isVisible) {
      setIsClosing(true);
      timeout = setTimeout(() => {
        setIsVisible(false);
        setIsClosing(false);
        setHasMounted(false);
      }, fadeDuration);
    }
    return () => clearTimeout(timeout);
  }, [isOpen, fadeDuration, isVisible]);
  useEffect(() => {
    if (!isVisible || !escapeClose) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, escapeClose, onClose]);
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVisible]);
  if (!hasMounted) return null;
  const overlayAnimationName = isClosing ? "fadeOut" : "fadeIn";
  const modalAnimationName = isClosing ? "scaleOut" : "scaleIn";
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: overlayClassName || "modal-overlay",
      style: {
        zIndex,
        animationName: overlayAnimationName,
        animationDuration: `${fadeDuration}ms`,
        animationFillMode: "forwards"
      },
      onClick: () => clickClose && onClose(),
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          className: modalClassName || "modal-content",
          style: {
            animationName: modalAnimationName,
            animationDuration: `${fadeDuration}ms`,
            animationFillMode: "forwards",
            minWidth,
            maxWidth
          },
          onClick: (e) => e.stopPropagation(),
          children: [
            showCloseButton && /* @__PURE__ */ jsx(
              "button",
              {
                className: closeClass || "modal-close",
                onClick: onClose,
                children: closeButton
              }
            ),
            children
          ]
        }
      )
    }
  );
};
var Modal_default = Modal;
export {
  Modal_default as default
};
//# sourceMappingURL=Modal.mjs.map