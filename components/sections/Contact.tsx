import { ArrowRight } from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";

export default function Contact() {
  return (
    <SectionContainer
      id="contact"
      className="relative isolate overflow-hidden bg-green-800 text-center"
    >
      <div className="pointer-events-none absolute -right-32 -top-48 -z-10 h-125 w-125 rounded-full border-80 border-white/10" />

      <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-100">
        Let&apos;s Create Something Great
      </p>

      <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
        Ready to take your business forward?
      </h2>

      <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-green-100">
        Have a project, a challenge, or an idea? Let&apos;s discuss how the
        right digital strategy can help your business grow.
      </p>

      <a
        href="mailto:hello@sayeedulislam.com?subject=Let's%20Discuss%20a%20Project"
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-green-700 shadow-xl transition hover:-translate-y-1 hover:bg-green-50"
      >
        Let&apos;s Talk About Your Project
        <ArrowRight size={18} />
      </a>
    </SectionContainer>
  );
}
