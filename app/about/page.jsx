import { PageHeading, FoundationCards } from "../sections";

export const metadata = {
  title: "About — Pers OS",
  description: "Pers OS is an Arch Linux-based distribution built around flexibility and choice.",
  alternates: { canonical: "/about" }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="The project" title="Start with Arch." description="Pers OS is an Arch Linux-based distribution built around flexibility and choice." />
      <FoundationCards />
      <div className="section-actions"><a className="button secondary" href="/resources">Helpful resources</a><a className="button primary" href="/download">Get Pers OS</a></div>
    </section>
  );
}
