import Link from "next/link";
import type { Locale } from "@/app/i18n/config";
import type { LocaleDict } from "@/app/i18n/types";
import type { ServiceContent } from "@/app/lib/services";
import { plans, WHATSAPP_URL } from "@/app/lib/site";
import { Container } from "@/app/components/ui/Container";
import { Card } from "@/app/components/ui/Card";
import { Badge } from "@/app/components/ui/Badge";
import { Navbar } from "@/app/components/sections/Navbar";
import { Footer } from "@/app/components/sections/Footer";
import { ServiceFaq } from "@/app/components/sections/ServiceFaq";
import { ServiceStructuredData } from "@/app/components/seo/ServiceStructuredData";

const primaryButtonClass =
  "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]/40 bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] hover:brightness-105";

const secondaryButtonClass =
  "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]/40 bg-[rgb(var(--muted))] text-[rgb(var(--foreground))] border border-[rgb(var(--border))] hover:brightness-105";

export function ServiceLanding({
  locale,
  dict,
  content,
}: {
  locale: Locale;
  dict: LocaleDict;
  content: ServiceContent;
}) {
  const matchedPlan = plans.find((p) => p.id === content.planId);

  return (
    <main className="bg-[rgb(var(--background))]">
      <ServiceStructuredData locale={locale} content={content} />
      <Navbar locale={locale} dict={dict} />

      <section className="relative overflow-hidden bg-[rgb(var(--background))]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-[-120px] h-[420px] w-[420px] rounded-full bg-[rgb(var(--primary))]/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-[-120px] h-[380px] w-[380px] rounded-full bg-[rgb(var(--muted))] blur-3xl"
        />

        <Container className="relative py-12 sm:py-16 lg:py-20">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[rgb(var(--muted-foreground))]"
          >
            <Link
              href={`/${locale}`}
              className="hover:text-[rgb(var(--foreground))] hover:underline"
            >
              {content.breadcrumbHome}
            </Link>
            <span aria-hidden>/</span>
            <span className="text-[rgb(var(--foreground))]">
              {content.breadcrumbCurrent}
            </span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-[rgb(var(--primary))]">
              {content.badge}
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block">{content.h1A}</span>{" "}
              <span className="block text-[rgb(var(--primary))]">
                {content.h1B}
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[rgb(var(--muted-foreground))] sm:text-lg">
              {content.intro}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primaryButtonClass} w-full sm:w-auto`}
              >
                {content.primaryCta}
              </a>
              <Link
                href={`/${locale}#contact`}
                className={`${secondaryButtonClass} w-full sm:w-auto`}
              >
                {content.secondaryCta}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[rgb(var(--background))]">
        <Container className="py-14 sm:py-18">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {content.modelTitle}
            </h2>
            <p className="mt-3 text-[rgb(var(--muted-foreground))]">
              {content.modelSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {content.modelCards.map((card) => (
              <Card key={card.title} className="p-6">
                <h3 className="text-lg font-bold tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted-foreground))]">
                  {card.desc}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[rgb(var(--background))]">
        <Container className="py-14 sm:py-18">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {content.audienceTitle}
              </h2>
              <p className="mt-3 text-[rgb(var(--muted-foreground))]">
                {content.audienceSubtitle}
              </p>

              <ul className="mt-6 grid gap-3 text-sm">
                {content.audienceItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[rgb(var(--primary))]/15 text-xs font-bold">
                      ✓
                    </span>
                    <span className="leading-relaxed text-[rgb(var(--foreground))]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {content.processTitle}
              </h2>
              <p className="mt-3 text-[rgb(var(--muted-foreground))]">
                {content.processSubtitle}
              </p>

              <div className="mt-6 grid gap-4">
                {content.processSteps.map((step) => (
                  <Card key={step.number} className="p-5">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-[rgb(var(--primary))]/15 text-xs font-extrabold text-[rgb(var(--primary))]">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-base font-bold tracking-tight">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[rgb(var(--muted-foreground))]">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[rgb(var(--background))]">
        <Container className="py-14 sm:py-18">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {content.approachTitle}
              </h2>
              <p className="mt-3 text-[rgb(var(--muted-foreground))]">
                {content.approachSubtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[rgb(var(--muted-foreground))]">
                {content.approachBody}
              </p>

              <h3 className="mt-8 text-lg font-extrabold tracking-tight">
                {content.techniquesTitle}
              </h3>
              <ul className="mt-4 grid gap-3 text-sm">
                {content.techniques.map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[rgb(var(--primary))]/15">
                      ✓
                    </span>
                    <span className="text-[rgb(var(--foreground))]">{tech}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-lg font-extrabold tracking-tight">
                {content.credentialsTitle}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {content.credentials.map((cred) => (
                  <Card key={`${cred.label}-${cred.value}`} className="p-4">
                    <div className="text-xl font-extrabold tracking-tight">
                      {cred.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[rgb(var(--muted-foreground))]">
                      {cred.label}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {matchedPlan && (
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {content.packageSectionTitle}
                </h2>
                <p className="mt-3 text-[rgb(var(--muted-foreground))]">
                  {content.packageSectionSubtitle}
                </p>

                <Card className="mt-6 border-[rgb(var(--primary))] p-6 shadow-lg">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold">
                      {matchedPlan.title[locale]}
                    </h3>
                    {matchedPlan.popular && (
                      <Badge className="border-[rgb(var(--primary))] bg-[rgb(var(--primary))]/15 text-[rgb(var(--foreground))]">
                        {dict.plans.popular}
                      </Badge>
                    )}
                  </div>

                  <div className="mt-4 flex items-end gap-2">
                    <div className="text-4xl font-extrabold tracking-tight">
                      {matchedPlan.price}
                    </div>
                    {matchedPlan.period?.[locale] && (
                      <div className="pb-1 text-sm text-[rgb(var(--muted-foreground))]">
                        /{matchedPlan.period[locale]}
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted-foreground))]">
                    {matchedPlan.desc[locale]}
                  </p>

                  <ul className="mt-5 grid gap-2 text-sm">
                    {matchedPlan.bullets[locale].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[rgb(var(--primary))]/20 text-[rgb(var(--foreground))]">
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {matchedPlan.footnote?.[locale] && (
                    <p className="mt-4 text-xs text-[rgb(var(--muted-foreground))]">
                      {matchedPlan.footnote[locale]}
                    </p>
                  )}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${primaryButtonClass} w-full`}
                    >
                      {content.packagePrimaryCta}
                    </a>
                    <Link
                      href={`/${locale}#plans`}
                      className={`${secondaryButtonClass} w-full`}
                    >
                      {content.packageSecondaryCta}
                    </Link>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-[rgb(var(--background))]">
        <Container className="py-14 sm:py-18">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
              {content.faqTitleA}{" "}
              <span className="text-[rgb(var(--primary))]">
                {content.faqTitleB}
              </span>
            </h2>
            <p className="mt-3 text-center text-[rgb(var(--muted-foreground))]">
              {content.faqSubtitle}
            </p>

            <ServiceFaq items={content.faqItems} />
          </div>
        </Container>
      </section>

      <section className="bg-[rgb(var(--background))]">
        <Container className="pb-16 sm:pb-20">
          <Card className="p-8 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {content.ctaBoxTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--muted-foreground))] sm:text-base">
                  {content.ctaBoxDesc}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${primaryButtonClass} whitespace-nowrap`}
                >
                  {content.ctaWhatsapp}
                </a>
                <Link
                  href={`/${locale}#contact`}
                  className={`${secondaryButtonClass} whitespace-nowrap`}
                >
                  {content.ctaContact}
                </Link>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[rgb(var(--border))] pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
              <Link
                href={`/${locale}`}
                className="font-semibold text-[rgb(var(--primary))] hover:underline"
              >
                ← {content.backHomeLabel}
              </Link>

              <div className="flex flex-wrap items-center gap-2 text-[rgb(var(--muted-foreground))]">
                <span>{content.otherServiceLabel}</span>
                <Link
                  href={content.otherServiceHref}
                  className="font-semibold text-[rgb(var(--foreground))] hover:text-[rgb(var(--primary))] hover:underline"
                >
                  {content.otherServiceTitle} →
                </Link>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      <Footer locale={locale} dict={dict} />
    </main>
  );
}
