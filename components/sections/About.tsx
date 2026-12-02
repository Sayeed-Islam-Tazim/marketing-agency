import { CheckCircle2 } from "lucide-react";
import { aboutBenefits } from "@/data/website";
import SectionContainer from "@/components/ui/SectionContainer";

export default function About() {
  return (
    <SectionContainer id="about">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="relative rounded-[30px] bg-[#EAF1FF] p-8 sm:p-12">
          <div className="flex min-h-82.5 flex-col justify-between">
            <p className="text-sm font-bold tracking-widest text-green-700">
              THE VISION
            </p>

            <div>
              <p className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Better ideas.
                <br />
                Stronger brands.
                <br />
                <span className="text-green-800">Bigger impact.</span>
              </p>
              <div className="mt-8 h-1.5 w-20 rounded-full bg-green-800" />
            </div>

            <p className="text-sm font-medium text-slate-500">
              Building brands. Driving growth. Creating impact.
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">
            About Me
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            More than marketing. A partner in your growth.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-500">
            I&apos;m Sayeedul Islam Talukder. I bring together strategic
            thinking, digital marketing, creative execution, and technology to
            help businesses build a stronger presence online.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-500">
            My approach is simple: understand the challenge, create the right
            strategy, execute with purpose, and measure what matters.
          </p>

          <div className="mt-8 space-y-4">
            {aboutBenefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle2 size={19} className="shrink-0 text-green-800" />
                <span className="text-sm font-medium text-slate-700">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-green-800 hover:gap-4"
          >
            Let&apos;s work together →
          </a>
        </div>
      </div>
    </SectionContainer>
  );
}
