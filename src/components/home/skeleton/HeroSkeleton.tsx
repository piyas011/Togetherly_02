function HeroSkeleton() {
  return (
    <section className="relative isolate overflow-hidden bg-white dark:bg-[#111827] mb-10">
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-12 size-96 rounded-full bg-emerald-100/60 blur-3xl dark:bg-emerald-950/30" />
        <div className="absolute -right-36 -top-28 size-120 rounded-full bg-lime-100/60 blur-3xl dark:bg-green-950/30" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-gray-50/80 to-transparent dark:from-gray-900/40" />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[min(760px,calc(100svh-4.75rem))] lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 lg:px-10 lg:py-20">
        {/* Left Content Skeleton */}
        <div className="relative z-10 mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left">
          {/* Badge */}
          <div className="mb-6 inline-flex h-9 w-64 max-w-full animate-pulse items-center justify-center rounded-full border border-emerald-100 bg-gray-100 dark:border-gray-800 dark:bg-gray-800">
            <div className="h-3 w-44 rounded-full bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <div className="mx-auto h-11 w-72 max-w-full animate-pulse rounded-lg bg-gray-200 sm:h-14 sm:w-96 md:h-16 lg:mx-0 dark:bg-gray-700" />

            <div className="mx-auto h-11 w-64 max-w-full animate-pulse rounded-lg bg-emerald-100 sm:h-14 sm:w-80 md:h-16 lg:mx-0 dark:bg-emerald-950" />
          </div>

          {/* Description */}
          <div className="mx-auto mt-6 max-w-xl space-y-3 lg:mx-0">
            <div className="h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-4 w-[95%] animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="mx-auto h-4 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-700 lg:mx-0" />
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <div className="h-12 w-44 animate-pulse rounded-xl bg-emerald-200 dark:bg-emerald-900" />
            <div className="h-12 w-44 animate-pulse rounded-xl border-2 border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-800" />
          </div>

          {/* Features */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 lg:justify-start">
            <div className="h-5 w-36 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-5 w-40 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>

        {/* Right Illustration Skeleton */}
        <div className="relative mx-auto aspect-[0.98] w-full max-w-125 animate-pulse sm:aspect-[1.12] lg:aspect-square">
          {/* Outer Glow */}
          <div className="absolute inset-[7%] rounded-[2.5rem] bg-emerald-100/60 blur-2xl dark:bg-emerald-950/30" />

          {/* Outer Card */}
          <div className="absolute inset-[8%] rotate-[-4deg] rounded-[2.5rem] border border-gray-200 bg-gray-100/80 shadow-xl dark:border-gray-700 dark:bg-gray-800/70" />

          {/* Main Illustration Card */}
          <div className="absolute inset-[12%] overflow-hidden rounded-[2rem] border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
            {/* Center Circles */}
            <div className="absolute left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-200 dark:border-emerald-900" />

            <div className="absolute left-1/2 top-1/2 size-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-100/70 dark:bg-emerald-950/60" />

            {/* Center Logo Placeholder */}
            <div className="absolute left-1/2 top-1/2 flex size-[42%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] border border-gray-200 bg-white shadow-lg dark:border-gray-600 dark:bg-[#111827]">
              <div className="size-[65%] rounded-2xl bg-gray-100 dark:bg-gray-700" />
            </div>

            {/* Top Floating Card */}
            <div className="absolute left-[7%] top-[13%] flex items-center gap-2.5 rounded-2xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-600 dark:bg-[#1F2937]">
              <div className="size-9 shrink-0 rounded-xl bg-emerald-100 dark:bg-emerald-950" />
              <div className="h-3 w-24 rounded-full bg-gray-200 dark:bg-gray-700" />
            </div>

            {/* Bottom Floating Card */}
            <div className="absolute bottom-[13%] right-[5%] flex items-center gap-2.5 rounded-2xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-600 dark:bg-[#1F2937]">
              <div className="size-9 shrink-0 rounded-xl bg-lime-100 dark:bg-lime-950" />
              <div className="h-3 w-28 rounded-full bg-gray-200 dark:bg-gray-700" />
            </div>

            {/* Calendar Icon Placeholder */}
            <div className="absolute bottom-[9%] left-[12%] size-12 rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-600 dark:bg-gray-700" />

            {/* Location Icon Placeholder */}
            <div className="absolute right-[11%] top-[11%] size-12 rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-gray-600 dark:bg-gray-700" />
          </div>

          {/* Decorative Dots */}
          <div className="absolute left-[7%] top-[43%] size-3 rounded-full bg-emerald-200 dark:bg-emerald-900" />

          <div className="absolute bottom-[7%] right-[27%] size-2.5 rounded-full bg-amber-200 dark:bg-amber-900" />
        </div>
      </div>
    </section>
  );
}

export default HeroSkeleton;
