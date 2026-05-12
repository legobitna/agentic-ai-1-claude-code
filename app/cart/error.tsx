"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20 text-center">
      <p className="text-5xl mb-4">⚠️</p>
      <h2 className="text-xl font-bold text-gray-900 mb-2">장바구니를 불러올 수 없습니다</h2>
      <p className="text-sm text-gray-500 mb-6">잠시 후 다시 시도해 주세요.</p>
      <button
        type="button"
        onClick={reset}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
      >
        다시 시도
      </button>
    </div>
  );
}
