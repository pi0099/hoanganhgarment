import { siteContent } from "@/data/site-content";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/fade-in";

export function CtaSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <FadeIn>
          <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-xl shadow-indigo-200 sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">
              Launch-ready stack
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s transform your project brief into a premium web experience
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-100">
              Update the project content in a single source file and reuse all sections
              for fast iteration with consistent UX.
            </p>
            <button className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {siteContent.primaryCta}
            </button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
