import { Container } from "@/components/ui/container";

type Props = {
  title: string;
  intro: string;
};

export function PageHero({ title, intro }: Props) {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-cyan-50 to-white py-14 sm:py-16">
      <Container>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{intro}</p>
      </Container>
    </section>
  );
}
