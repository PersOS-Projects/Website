import { PageHeading, FoundationCards } from "../sections";

export const metadata = {
  title: "About — Pers OS",
  description: "Pers OS is an Arch Linux-based distribution built around flexibility and choice.",
  alternates: { canonical: "/en/about", languages: { en: "/en/about", fa: "/fa/about", "x-default": "/en/about" } }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="The project" title="Start with Arch." description="Pers OS is an Arch Linux-based distribution built around flexibility and choice." />
      <FoundationCards />
      <div className="section-actions"><a className="button secondary" href="/en/resources">Helpful resources</a></div>
    </section>
  );
}
