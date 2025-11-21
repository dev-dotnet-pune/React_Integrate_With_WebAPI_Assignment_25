import React from "react";

export default function ErrorAlert({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="error-banner">
      <span>{message}</span>
      <button 
        onClick={onClose} 
        style={{ border: "none", background: "transparent", cursor: "pointer", fontWeight: "bold" }}
      >
        ✕
      </button>
    </div>
  );
}
