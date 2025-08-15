"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/Modal.tsx
var Modal_exports = {};
__export(Modal_exports, {
  default: () => Modal_default
});
module.exports = __toCommonJS(Modal_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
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
  const [isVisible, setIsVisible] = (0, import_react.useState)(false);
  const [isClosing, setIsClosing] = (0, import_react.useState)(false);
  const [hasMounted, setHasMounted] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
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
  (0, import_react.useEffect)(() => {
    if (!isVisible || !escapeClose) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, escapeClose, onClose]);
  (0, import_react.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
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
            showCloseButton && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
//# sourceMappingURL=Modal.js.map