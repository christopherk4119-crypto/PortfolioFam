import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ServiceCard } from "@/components/site/service-card";
import { services } from "@/lib/site-config";

function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <span className="font-ui text-sm font-medium text-zinc-400">
              What I Do
            </span>
            <h2 className="mt-3 text-4xl font-medium tracking-tighter sm:text-5xl">
              Three ways I grow
              <span className="text-gradient-blue"> your business</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal
            delay={0.15}
            className="mt-6 font-ui text-lg leading-relaxed text-zinc-400"
          >
            From building your online presence to automating your customer
            follow-ups — I handle the digital side so you can focus on what
            you do best. Serving businesses across Alberta and beyond.
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={0.1 * i + 0.2}>
              <ServiceCard service={service} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4} className="mt-14 flex justify-center">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-ui text-sm font-semibold text-blue-300 transition-colors hover:text-blue-200"
          >
            View full portfolio
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

export { ServicesSection };
