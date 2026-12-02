import { processSteps } from "@/data/website";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Process() {
  return (
    <SectionContainer className="bg-[#101828] text-white">
      <SectionHeading
        eyebrow="How I Work"
        title="A clear process. A shared vision. Better outcomes."
        description="Every project follows a structured process built around clarity, collaboration, and continuous improvement."
        dark={true}
      />

      <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <div key={step.number}>
            <div className="mb-7">
              <span className="text-4xl font-bold tracking-tight text-green-400">
                {step.number}
              </span>
            </div>

            <h3 className="text-xl font-bold">{step.title}</h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
