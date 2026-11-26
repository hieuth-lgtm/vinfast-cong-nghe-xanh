"use client";

import * as React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({
  className,
  label,
  error,
  hint,
  id,
  ...props
}: InputProps) {
  const inputId = id || React.useId();
  const labelId = `${inputId}-label`;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="space-y-1">
      {label ? (
        <label htmlFor={inputId} className="block text-sm font-medium text-neutral-700" id={labelId}>
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        aria-invalid={error ? true : undefined}
        className={`w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#1464f4] focus:ring-2 focus:ring-[#1464f4]/20 transition-all ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""} ${className ?? ""}`}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-xs text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      {hint && !error ? (
        <p id={hintId} className="text-xs text-neutral-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  rows?: number;
}

export function TextArea({
  className,
  label,
  error,
  hint,
  id,
  rows = 4,
  ...props
}: TextAreaProps) {
  const inputId = id || React.useId();
  const labelId = `${inputId}-label`;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="space-y-1">
      {label ? (
        <label htmlFor={inputId} className="block text-sm font-medium text-neutral-700" id={labelId}>
          {label}
        </label>
      ) : null}
      <textarea
        id={inputId}
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        aria-invalid={error ? true : undefined}
        rows={rows}
        className={`w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#1464f4] focus:ring-2 focus:ring-[#1464f4]/20 transition-all ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""} ${className ?? ""}`}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-xs text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      {hint && !error ? (
        <p id={hintId} className="text-xs text-neutral-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
