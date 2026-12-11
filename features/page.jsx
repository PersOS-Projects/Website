import { PageHeading, FeatureCards, WorkspaceVisual } from "../sections";
import DesktopOptions from "../desktop-options";

export const metadata = {
  title: "Features — Pers OS",
  description: "Discover the tools and principles behind Pers OS.",
  alternates: { canonical: "/en/features", languages: { en: "/en/features", fa: "/fa/features", "x-default": "/en/features" } }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Built for your workflow" title="Make it yours." description="Discover the tools and principles behind Pers OS." />
      <DesktopOptions />
      <FeatureCards />
      <WorkspaceVisual />
      <div className="section-actions"><a className="button secondary" href="/en/about">Learn about Pers OS</a></div>
    </section>
  );
}
