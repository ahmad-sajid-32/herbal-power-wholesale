"use client";

import { Minus, Plus } from "lucide-react";

/**
 * Shared quantity stepper (pill with − / value / +), used by the product
 * buy panel and by every cart row so the control looks and behaves the
 * same everywhere. The value is announced via aria-live for screen readers.
 */
export default function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  max = 999,
  size = "lg",
}: {
  value: number;
  onChange: (next: number) => void;
  /** Accessible name for the group, e.g. "Quantity for Nigo Clove Oil". */
  label: string;
  min?: number;
  max?: number;
  size?: "md" | "lg";
}) {
  const dims =
    size === "lg"
      ? { button: "h-12 w-11", value: "w-10 text-lg", icon: "h-4 w-4" }
      : { button: "h-10 w-9", value: "w-9 text-base", icon: "h-4 w-4" };

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-full border border-border bg-surface"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`flex ${dims.button} items-center justify-center rounded-full text-primary transition duration-300 hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent`}
      >
        <Minus className={dims.icon} aria-hidden="true" />
      </button>
      <span aria-live="polite" className={`${dims.value} text-center font-bold text-primary-dark`}>
        <span className="sr-only">Quantity:</span>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`flex ${dims.button} items-center justify-center rounded-full text-primary transition duration-300 hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent`}
      >
        <Plus className={dims.icon} aria-hidden="true" />
      </button>
    </div>
  );
}
