import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/website";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Services() {
  return (
    <SectionContainer id="services" className="bg-[#F8FAFC]">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="What I Do"
          title="Solutions designed for your next level."
        />

        <p className="max-w-sm text-sm leading-7 text-slate-500">
          A connected set of digital services to help your business attract,
          engage, and convert the right audience.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, ...service }) => (
          <div
            key={service.number}
            className="group rounded-3xl border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-green-50 p-3.5 text-green-800 transition group-hover:bg-green-800 group-hover:text-white">
                <Icon size={23} />
              </div>
              <span className="text-xs font-semibold tracking-widest text-slate-300">
                {service.number}
              </span>
            </div>

            <h3 className="mt-7 text-xl font-bold text-slate-900">
              {service.title}
            </h3>

            <p className="mt-3 min-h-18 text-sm leading-6 text-slate-500">
              {service.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-50 px-3 py-1.5 text-[11px] font-medium text-slate-500"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-green-800"
            >
              Discuss your project
              <ArrowUpRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
