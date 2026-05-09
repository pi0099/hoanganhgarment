import { siteContent } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProcessSection() {
  return (
    <section className="bg-slate-950 py-20 text-white sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Implementation flow"
            title="A practical roadmap from concept to launch"
            description="Each phase is mapped for design consistency, engineering speed, and measurable outcomes."
            eyebrowClassName="text-indigo-300"
            titleClassName="text-white"
            descriptionClassName="text-slate-300"
          />
        </FadeIn>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {siteContent.steps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.08}>
              <article className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-300">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{step.detail}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
