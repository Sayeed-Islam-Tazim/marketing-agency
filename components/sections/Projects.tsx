import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/website";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Projects() {
  return (
    <SectionContainer id="projects">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow="Selected Work" title="Ideas into impact." />

        <p className="max-w-sm text-sm leading-7 text-slate-500">
          A glimpse into the kind of digital experiences and growth strategies I
          aim to create.
        </p>
      </div>

      <div className="mt-14 grid gap-7 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.number} className="group">
            <div
              className={`relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-[28px] ${project.background}`}
            >
              <span className="absolute left-6 top-6 text-xs font-bold tracking-widest text-slate-500/70">
                PROJECT / {project.number}
              </span>

              <div className="w-[76%] rounded-2xl bg-white p-5 shadow-xl transition duration-500 group-hover:-translate-y-3 group-hover:rotate-1 sm:p-7">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-300" />
                  <span className="h-2 w-2 rounded-full bg-yellow-300" />
                  <span className="h-2 w-2 rounded-full bg-green-300" />
                </div>

                <div className="mt-8 space-y-3">
                  <div className={`h-2 w-1/3 rounded-full ${project.accent}`} />
                  <div className="h-4 w-4/5 rounded-full bg-slate-200" />
                  <div className="h-4 w-2/3 rounded-full bg-slate-100" />
                </div>

                <div className="mt-7 grid grid-cols-3 gap-2">
                  <div className={`h-16 rounded-lg ${project.accent}`} />
                  <div className="h-16 rounded-lg bg-slate-100" />
                  <div className="h-16 rounded-lg bg-slate-200" />
                </div>
              </div>

              <div className="absolute bottom-6 right-6 rounded-full bg-white p-3 text-slate-800 shadow-md">
                <ArrowUpRight size={20} />
              </div>
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-green-800">
              {project.category}
            </p>

            <h3 className="mt-2 text-xl font-bold text-slate-900">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              {project.description}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-10 rounded-xl border border-green-100 bg-green-50/70 px-5 py-4 text-sm leading-6 text-green-800">
        These are illustrative project concepts. Replace them with real client
        projects and verified results before publishing.
      </p>
    </SectionContainer>
  );
}
