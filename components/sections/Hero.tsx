import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Lightbulb,
  MousePointerClick,
  Target,
  TrendingUp,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate scroll-mt-20 overflow-hidden pt-32 sm:pt-40"
    >
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-125 w-125 rounded-full bg-green-100/60 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-indigo-100/50 blur-[90px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10 lg:pb-32">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-green-800" />
            <span className="text-xs font-semibold tracking-wide text-green-700">
              DIGITAL STRATEGY. CREATIVE EXECUTION.
            </span>
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[76px]">
            We Build Brands That{" "}
            <span className="relative inline-block text-green-800">
              Move
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 180 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8C46 2 119 1 176 5"
                  stroke="#166534"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Businesses Forward.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
            Helping ambitious businesses grow through strategic digital
            marketing, creative solutions, and technology-driven experiences.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-green-800 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-1 hover:bg-green-900"
            >
              Start a Project <ArrowRight size={18} />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-semibold text-slate-700 transition hover:bg-green-50"
            >
              Explore Services <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-8 border-t border-slate-100 pt-7">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                My approach
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                Strategy meets creativity
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                My focus
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                Sustainable business growth
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-125 lg:ml-auto">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-green-200" />

          <div className="relative rounded-4xl border border-slate-200 bg-white p-4 shadow-[0_30px_100px_-35px_rgba(30,64,175,0.28)] sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  GROWTH OVERVIEW
                </p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  Your next chapter
                </p>
              </div>
              <div className="rounded-xl bg-green-50 p-3 text-green-800">
                <TrendingUp size={22} />
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">
                    A smarter way to grow
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    Think. Build. Grow.
                  </p>
                </div>
                <div className="rounded-full bg-green-100 p-3 text-green-800">
                  <Lightbulb size={23} />
                </div>
              </div>

              <div className="mt-7 flex h-36 items-end gap-2">
                {[30, 43, 38, 58, 51, 68, 60, 82, 74, 96, 88, 100].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-md bg-linear-to-t from-green-700 to-green-400"
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>

              <div className="mt-3 flex justify-between text-[10px] font-medium text-slate-400">
                <span>STRATEGY</span>
                <span>EXECUTION</span>
                <span>GROWTH</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-100 p-4">
                <Target className="mb-3 text-emerald-600" size={20} />
                <p className="text-sm font-bold text-slate-800">
                  Right Audience
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Reach people who matter.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 p-4">
                <BarChart3 className="mb-3 text-violet-600" size={20} />
                <p className="text-sm font-bold text-slate-800">Real Results</p>
                <p className="mt-1 text-xs text-slate-400">
                  Make every move count.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -left-7 top-1/3 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
            <div className="rounded-xl bg-green-800 p-2.5 text-white">
              <MousePointerClick size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Smart Strategy</p>
              <p className="text-[11px] text-slate-400">
                Built around your goals
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
