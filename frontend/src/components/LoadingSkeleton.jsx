export function CardSkeleton({ count = 4 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-xl border border-[#263449] bg-[#131F32] p-6"
        >
          <div className="h-40 w-full rounded-lg bg-[#101827]" />
          <div className="mt-5 h-5 w-1/2 rounded bg-[#101827]" />
          <div className="mt-3 h-4 w-full rounded bg-[#101827]" />
          <div className="mt-2 h-4 w-4/5 rounded bg-[#101827]" />
          <div className="mt-5 flex gap-2">
            <div className="h-6 w-16 rounded-md bg-[#101827]" />
            <div className="h-6 w-20 rounded-md bg-[#101827]" />
          </div>
        </div>
      ))}
    </div>
  );
}
