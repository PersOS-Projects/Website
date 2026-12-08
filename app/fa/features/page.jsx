import { PageHeading, FeatureCards, WorkspaceVisual } from "../../persian-sections";
import DesktopOptions from "../../desktop-options";

export const metadata = {
  title: "ویژگی‌ها — Pers OS",
  description: "با امکانات و اصول پرس او‌اس آشنا شوید.",
  alternates: { canonical: "/fa/features", languages: { en: "/en/features", fa: "/fa/features", "x-default": "/en/features" } }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="برای شیوهٔ کار شما" title="به سلیقهٔ خودت بساز." description="با امکانات و اصول پرس او‌اس آشنا شوید." />
      <DesktopOptions language="fa" />
      <FeatureCards />
      <WorkspaceVisual />
      <div className="section-actions"><a className="button secondary" href="/fa/about">دربارهٔ پرس او‌اس</a></div>
    </section>
  );
}
