import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ExportMarketChart } from "@/components/site/export-market-chart";
import { dictionary } from "@/data/company-content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LocaleHomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionary[locale];
  const productImages = [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80",
  ];
  const factoryGallery = [
    "https://commons.wikimedia.org/wiki/Special:FilePath/Garment_factory_in_Bangladesh_Women_working.jpg",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Dress_Shirt_production_Line_allocation_in_a_RMG_factory_of_Bangladesh.JPG",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Alpha_Factory-Sewing_Floor_80-90.jpg",
  ];
  const capabilityImages = [
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1400&q=80",
  ];
  const processSteps =
    locale === "vi"
      ? [
          { title: "Phát triển mẫu", detail: "Phối hợp thiết kế và duyệt mẫu trước sản xuất." },
          { title: "Sản xuất hàng loạt", detail: "Triển khai chuyền may theo tiêu chuẩn kỹ thuật đã chốt." },
          { title: "QA & đóng gói", detail: "Kiểm hàng đa bước, hoàn thiện đóng gói xuất khẩu." },
          { title: "Giao hàng quốc tế", detail: "Điều phối logistics đúng lịch và minh bạch tiến độ." },
        ]
      : [
          { title: "Sample development", detail: "Collaborative design review and pre-production approval." },
          { title: "Bulk manufacturing", detail: "Line execution under confirmed technical standards." },
          { title: "QA & packing", detail: "Multi-step quality checks and export-grade packing." },
          { title: "Global delivery", detail: "Logistics coordination with transparent milestones." },
        ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-teal-200/40">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://commons.wikimedia.org/wiki/Special:FilePath/Garment_factory_in_Bangladesh_Women_working.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#042633]/90 via-[#0b4d63]/78 to-[#21ace0]/72" />
        <div className="pointer-events-none absolute -left-2 top-12 hidden text-[12vw] font-black uppercase leading-none tracking-tight text-white/10 lg:block">
          {t.siteName}
        </div>
        <Container className="relative py-20 sm:py-24 lg:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-200">
              {t.brandSubtitle}
            </p>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-slate-200">
              {t.fullCompanyName}
            </p>
            <h1 className="mt-4 max-w-6xl text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {t.siteName}
            </h1>
            <h2 className="mt-5 max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-teal-100 sm:text-3xl lg:text-4xl">
              {t.home.heroTitle}
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-100 sm:text-lg">
              {t.home.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${locale}/contact`} className="rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-400">
                {t.common.contactNow}
              </Link>
              <Link href={`/${locale}/about`} className="rounded-full border border-white/45 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                {t.common.learnMore}
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {t.home.stats.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.06}>
                <div className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur">
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-200">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur">
              <Image
                src="/random-company-logo.svg"
                alt="Random corporate logo"
                width={28}
                height={28}
                className="h-7 w-7 rounded-md border border-white/25 bg-white object-contain p-1"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-100">
                Global manufacturing network partner
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-cyan-50 to-white py-12 sm:py-14">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{t.home.aboutTitle}</h2>
            <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600">{t.home.aboutText}</p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-teal-200 bg-white py-12 sm:py-14">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {locale === "vi" ? "Năng lực vận hành thực tế" : "Operational capability in action"}
            </h2>
          </Reveal>
          <div className="mt-7 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src={capabilityImages[0]}
                  alt="Garment production capability"
                  width={1400}
                  height={850}
                  className="h-72 w-full object-cover sm:h-80"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/50 to-transparent" />
              </div>
            </Reveal>
            <div className="grid gap-4">
              <Reveal delay={0.05}>
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src={capabilityImages[1]}
                    alt="Production line"
                    width={1200}
                    height={800}
                    className="h-40 w-full object-cover sm:h-44"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-900/40 to-transparent" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src={capabilityImages[2]}
                    alt="Quality check"
                    width={1200}
                    height={800}
                    className="h-40 w-full object-cover sm:h-44"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-900/40 to-transparent" />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-teal-200/70 bg-gradient-to-b from-[#e8f8ff] to-[#d9f4ff] py-12 sm:py-14">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{t.home.productTitle}</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.products.categories.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 0.06}>
                <article className="group h-full overflow-hidden rounded-xl border border-teal-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-200/60">
                  <div className="relative">
                    <Image
                      src={productImages[idx]}
                      alt={item.name}
                      className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
                      width={900}
                      height={540}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b5f78]/45 via-[#0b5f78]/10 to-transparent opacity-80 transition group-hover:opacity-95" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{t.home.whyTitle}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {t.home.features.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 0.06}>
                <article className="rounded-xl border border-teal-300/60 bg-gradient-to-b from-white via-cyan-50/60 to-cyan-100/70 p-5 shadow-sm shadow-teal-100/50">
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{feature.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-teal-300/25 bg-[linear-gradient(140deg,#042633_0%,#0b5f78_45%,#0d7597_100%)] py-12 sm:py-14">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t.home.factoryTitle}</h2>
          <div className="mt-7 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div className="relative">
                <Image
                  src={factoryGallery[0]}
                  alt={t.home.factoryTitle}
                  className="h-72 w-full rounded-2xl object-cover sm:h-80"
                  width={1500}
                  height={900}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-900/45 to-cyan-400/20" />
              </div>
            </Reveal>
            <div className="grid gap-4">
              {t.factory.highlights.map((item, idx) => (
                <Reveal key={item} delay={idx * 0.06}>
                  <div className="rounded-xl border border-cyan-100/25 bg-white/10 p-5 text-sm font-medium text-cyan-50 shadow-inner shadow-cyan-300/10">
                    {item}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Reveal>
              <div className="relative">
                <Image
                  src={factoryGallery[1]}
                  alt="Factory line"
                  className="h-52 w-full rounded-2xl object-cover sm:h-56"
                  width={1100}
                  height={700}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-900/35 to-cyan-300/20" />
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="relative">
                <Image
                  src={factoryGallery[2]}
                  alt="Quality control"
                  className="h-52 w-full rounded-2xl object-cover sm:h-56"
                  width={1100}
                  height={700}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-900/35 to-cyan-300/20" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-cyan-50/75 to-white py-12 sm:py-14">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{t.home.machineryTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {t.factory.machines.map((machine, idx) => (
              <Reveal key={machine.name} delay={idx * 0.06}>
                <div className="rounded-xl border border-teal-200 bg-white p-5 shadow-sm shadow-teal-100/50">
                  <p className="text-2xl font-semibold text-teal-700">{machine.count}</p>
                  <p className="mt-1 text-sm text-slate-600">{machine.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-cyan-300/30 bg-[linear-gradient(140deg,#062f40_0%,#0a5b75_55%,#21ace0_110%)] py-12 sm:py-14">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {locale === "vi" ? "Quy trình sản xuất xuất khẩu" : "Export production workflow"}
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-4">
            {processSteps.map((step, idx) => (
              <Reveal key={step.title} delay={idx * 0.06}>
                <article className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
                    {locale === "vi" ? "Bước" : "Step"} {idx + 1}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-cyan-50">{step.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-teal-200 bg-[linear-gradient(180deg,#0e7490_0%,#21ace0_100%)] py-12 sm:py-14">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t.home.marketTitle}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-cyan-50 sm:text-base">{t.markets.intro}</p>
          <Reveal>
            <div className="mt-7">
              <ExportMarketChart markets={t.markets.list} />
            </div>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {t.markets.list.map((market, idx) => (
              <Reveal key={market.name} delay={idx * 0.06}>
                <div className="rounded-xl border border-cyan-100/30 bg-white/95 p-5 shadow-md shadow-cyan-900/20">
                  <p className="text-lg font-semibold text-slate-900">{market.name}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{market.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[linear-gradient(160deg,#07364a_0%,#0b5f78_58%,#21ace0_120%)] py-12 sm:py-14">
        <Container>
          <Reveal>
            <div className="rounded-2xl bg-gradient-to-r from-teal-700 to-cyan-600 p-8 text-white shadow-2xl sm:p-10">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t.home.ctaTitle}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-teal-50 sm:text-base">{t.home.ctaText}</p>
              <Link href={`/${locale}/contact`} className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50">
                {t.common.contactNow}
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
