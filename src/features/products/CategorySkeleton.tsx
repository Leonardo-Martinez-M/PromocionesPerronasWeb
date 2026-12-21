/** Esqueleto de una página de categoría mientras cargan los productos. */
export function CategorySkeleton() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-14 sm:px-8 md:px-16 md:pt-20" aria-busy="true">
      <div className="skeleton h-16 w-72 rounded-2xl" />
      <div className="mt-6 flex gap-2">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="skeleton h-9 w-28 rounded-full" />
        ))}
      </div>
      <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="flex flex-col gap-3.5">
            <div className="skeleton aspect-square rounded-[14px]" />
            <div className="skeleton h-5 w-3/4 rounded-md" />
            <div className="skeleton h-9 w-1/2 rounded-md" />
            <div className="skeleton h-12 rounded-[10px]" />
          </div>
        ))}
      </div>
    </section>
  );
}
