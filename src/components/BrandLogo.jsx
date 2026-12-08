import React from "react";

export default function BrandLogo({ className = "h-6 w-auto", priority = false }) {
  return (
    <img
      src="/assets/logo.png"
      alt="SHUTTERFLIX"
      loading={priority ? "eager" : "lazy"}
      draggable={false}
      className={`object-contain select-none ${className}`}
    />
  );
}
