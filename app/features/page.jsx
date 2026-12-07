import { PageHeading, FeatureCards, WorkspaceVisual } from "../sections";

export const metadata = {
  title: "Features — Pers OS",
  description: "Discover the tools and principles behind Pers OS.",
  alternates: { canonical: "/features" }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Built for your workflow" title="Make it yours." description="Discover the tools and principles behind Pers OS." />
      <FeatureCards />
      <WorkspaceVisual />
      <div className="section-actions"><a className="button secondary" href="/about">Learn about Pers OS</a></div>
    </section>
  );
}
