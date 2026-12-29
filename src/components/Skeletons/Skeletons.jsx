export const CardSkeletonGrid = ({ count = 6, columns = 3 }) => (
  <div
    className={`grid grid-cols-1 sm:grid-cols-2 ${
      columns === 4 ? "lg:grid-cols-4 gap-5" : "lg:grid-cols-3 gap-6"
    } mt-6`}
  >
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="card bg-base-100 border border-base-300 shadow-sm p-4 space-y-4"
      >
        <div className="skeleton h-64 w-full rounded-xl" />
        <div className="skeleton h-6 w-3/4" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-10 w-full rounded-lg" />
      </div>
    ))}
  </div>
);

export const TableSkeletonRows = ({ rows = 6, cols = 6 }) => (
  <div className="space-y-3 py-6">
    {Array.from({ length: rows }).map((_, rIdx) => (
      <div
        key={rIdx}
        className="grid gap-4"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: cols }).map((__, cIdx) => (
          <div key={cIdx} className="skeleton h-10 w-full rounded" />
        ))}
      </div>
    ))}
  </div>
);

export const DetailsSkeleton = () => (
  <div className="max-w-6xl mx-auto px-4 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
    <div className="skeleton h-[420px] w-full rounded-2xl" />
    <div className="space-y-5">
      <div className="skeleton h-6 w-32 rounded-full" />
      <div className="skeleton h-10 w-3/4" />
      <div className="skeleton h-6 w-1/3" />
      <div className="skeleton h-28 w-full" />
      <div className="skeleton h-12 w-56 rounded-full" />
    </div>
  </div>
);

export const ChartSkeleton = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
    <div className="skeleton h-80 w-full rounded-2xl" />
    <div className="skeleton h-80 w-full rounded-2xl" />
  </div>
);

export const PageSkeleton = () => (
  <div className="min-h-[65vh] max-w-6xl mx-auto px-4 lg:px-10 py-28 space-y-6">
    <div className="skeleton h-10 w-64 mx-auto rounded" />
    <CardSkeletonGrid count={3} />
  </div>
);
