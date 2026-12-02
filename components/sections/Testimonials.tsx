import { Lightbulb } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  return (
    <SectionContainer className="bg-slate-50">
      <SectionHeading
        eyebrow="Client Feedback"
        title="Trust is built through results."
        description="Your clients' experiences should speak for your work. Add verified testimonials here as your portfolio grows."
        centered
      />

      <div className="group mx-auto mt-12 max-w-3xl rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className=" mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-800">
          <Lightbulb size={26} className="group-hover:fill-yellow-700/20" />
        </div>

        <p className="mt-6 text-xl font-semibold leading-9 text-slate-800 sm:text-2xl">
          &quot;The best marketing doesn&apos;t just get attention. It creates
          meaningful connections and moves businesses forward.&quot;
        </p>

        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">
          My approach to digital growth
        </p>

        <p className="mt-3 text-xs text-slate-400">
          Brand statement — not a client testimonial.
        </p>
      </div>
    </SectionContainer>
  );
}
