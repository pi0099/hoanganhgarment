import { siteContent } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Core strengths"
            title="Designed for quality, speed, and growth"
            description="A production-ready setup that helps teams launch confidently and iterate faster."
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteContent.features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.1}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
