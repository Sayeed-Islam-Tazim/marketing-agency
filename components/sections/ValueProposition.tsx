import { valuePropositions } from "@/data/website";

export default function ValueProposition() {
  return (
    <section className="border-y border-slate-100 bg-slate-50/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10">
        {valuePropositions.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-start gap-4">
            <div className="rounded-xl bg-white p-3 text-green-800 shadow-sm ring-1 ring-slate-100">
              <Icon size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
