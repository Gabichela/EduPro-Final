// src/components/Auth/AuthModal.tsx
import React, { useEffect, useState } from "react";
// Forms ubicados en: src/components/Auth/LoginForm.tsx y src/components/Auth/RegisterForm.tsx
import LoginForm from "./Auth/LoginForm";
import RegisterForm from "./Auth/RegisterForm";
// Si el CSS está en la misma carpeta que este archivo (src/components/Auth/auth.css):
import "./Auth/auth.css";

export type AuthModalProps = {
  initialMode?: "login" | "register";
  onClose?: () => void;
  onAuthSuccess?: () => void;
};

export default function AuthModal({
  initialMode = "login",
  onClose,
  onAuthSuccess,
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);

  // cerrar con Esc
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSuccess = () => {
    onAuthSuccess?.();
  };

  return (
    <div
      className="auth-modal-backdrop"
      onClick={() => onClose?.()}
      role="presentation"
    >
      <div
        className="auth-modal-window"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {mode === "login" ? (
          <LoginForm onSuccess={handleSuccess} onSwitch={() => setMode("register")} />
        ) : (
          <RegisterForm onSuccess={handleSuccess} onSwitch={() => setMode("login")} />
        )}

        <div style={{ textAlign: "right", marginTop: 8 }}>
          <button className="secondary-btn" onClick={() => onClose?.()}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}