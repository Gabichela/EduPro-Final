// src/components/SmallIconButton.tsx
import React from "react";

type Props = {
  title?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  asButton?: boolean; // true -> render <button>; false -> render <div role="button">
  className?: string;
};

export default function SmallIconButton({ title, onClick, children, asButton = true, className = "" }: Props) {
  const base = `small-icon-btn ${className}`;
  if (asButton) {
    return (
      <button type="button" aria-label={title} title={title} onClick={onClick} className={base}>
        {children}
      </button>
    );
  }
  // div role=button para evitar nested <button> cuando sea necesario
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={title}
      title={title}
      onClick={onClick}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick?.()}
      className={base}
    >
      {children}
    </div>
  );
}


