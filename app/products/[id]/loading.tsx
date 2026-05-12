export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-200 rounded-2xl aspect-square" />

        <div className="flex flex-col gap-5">
          <div>
            <div className="h-3 bg-gray-200 rounded w-16 mb-2" />
            <div className="h-7 bg-gray-200 rounded w-3/4" />
          </div>

          <div className="h-4 bg-gray-200 rounded w-40" />

          <div className="border-t border-b border-gray-100 py-4 flex flex-col gap-2">
            <div className="h-3 bg-gray-200 rounded w-28" />
            <div className="h-8 bg-gray-200 rounded w-44" />
          </div>

          <div className="h-16 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-32" />

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-200 rounded-full" />
            <div className="w-8 h-6 bg-gray-200 rounded" />
            <div className="w-9 h-9 bg-gray-200 rounded-full" />
          </div>

          <div className="h-12 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
