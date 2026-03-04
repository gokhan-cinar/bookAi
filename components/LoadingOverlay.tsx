"use client";

import React from "react";

const LoadingOverlay = () => {
  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-white shadow-soft-md">
        <div className="loading-shadow">
          <svg
            className="loading-animation h-12 w-12 text-[var(--color-brand)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v4" />
            <path d="M12 18v4" />
            <path d="M4.93 4.93l2.83 2.83" />
            <path d="M16.24 16.24l2.83 2.83" />
            <path d="M2 12h4" />
            <path d="M18 12h4" />
            <path d="M4.93 19.07l2.83-2.83" />
            <path d="M16.24 7.76l2.83-2.83" />
          </svg>
          <div className="text-center">
            <p className="loading-title">Preparing your book</p>
            <p className="text-sm text-[var(--text-secondary)]">
              This usually takes a moment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
