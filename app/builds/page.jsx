import { PageHeading } from "../sections";

export const metadata = {
  title: "Builds — Pers OS",
  description: "Follow official Pers OS build history and the source repository.",
  alternates: { canonical: "/en/builds", languages: { en: "/en/builds", fa: "/fa/builds", "x-default": "/en/builds" } }
};

export default function BuildsPage() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Official builds / CI" title="Pers OS builds." description="Follow the project’s build pipeline and source repository." />
      <div className="cards resource-cards build-cards">
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/build.svg" width="24" height="24" alt="" /></span><h3>ISO build history</h3><p>Official automated builds are managed through GitHub Actions. The repository is private, so authorized collaborators must sign in to view build runs and artifacts.</p><a className="button secondary" href="https://github.com/PersOS-Projects/Pers-OS/actions">View GitHub Actions ↗</a></article>
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/repository.svg" width="24" height="24" alt="" /></span><h3>Source repository</h3><p>Visit the official Pers OS project. Access is currently restricted to authorized collaborators.</p><a className="button secondary" href="https://github.com/PersOS-Projects/Pers-OS">Pers OS repository ↗</a></article>
      </div>
      <div className="section-actions"><a className="button secondary" href="/en/oss">Open source →</a></div>
    </section>
  );
}
