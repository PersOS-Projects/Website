import { PageHeading, FoundationCards } from "../../persian-sections";

export const metadata = {
  title: "درباره — Pers OS",
  description: "پرس او‌اس توزیعی بر پایه آرچ لینوکس است.",
  alternates: { canonical: "/fa/about", languages: { en: "/en/about", fa: "/fa/about", "x-default": "/en/about" } }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="پروژه" title="با آرچ شروع کن." description="پرس او‌اس توزیعی بر پایهٔ آرچ لینوکس است که با تمرکز بر آزادی انتخاب و انعطاف‌پذیری ساخته شده است." />
      <FoundationCards />
      <div className="section-actions"><a className="button secondary" href="/fa/resources">منابع مفید</a></div>
    </section>
  );
}
