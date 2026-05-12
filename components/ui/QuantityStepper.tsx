"use client";

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

export default function QuantityStepper({
  value,
  min = 1,
  max = Number.POSITIVE_INFINITY,
  onChange,
}: QuantityStepperProps) {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        aria-label="수량 감소"
        className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
      >
        −
      </button>
      <span className="w-8 text-center font-semibold text-gray-900">{value}</span>
      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        aria-label="수량 증가"
        className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
      >
        +
      </button>
    </div>
  );
}
