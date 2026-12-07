import { PageHeading } from "../sections";

export const metadata = {
  title: "Builds — Pers OS",
  description: "Find official Pers OS builds, release links, and build status on GitHub.",
  alternates: { canonical: "/builds" }
};

const releaseUrl = process.env.NEXT_PUBLIC_PERSOS_RELEASE_URL;

export default function BuildsPage() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Official builds / CI" title="Pers OS builds." description="Find official ISO builds and follow the project's build pipeline." />
      <div className="cards resource-cards">
        <article><span aria-hidden="true">◫</span><h3>Release downloads</h3><p>{releaseUrl ? "Official release downloads are available through the configured release page." : "No public download link is configured yet. Check back when a public release is available."}</p>{releaseUrl ? <a className="button primary" href={releaseUrl}>View releases</a> : <a className="button secondary" href="/download">Download information</a>}</article>
        <article><span aria-hidden="true">›_</span><h3>ISO build history</h3><p>Official automated builds are managed through GitHub Actions. The repository is private, so authorized collaborators must sign in to view build runs and artifacts.</p><a className="button secondary" href="https://github.com/PersOS-Projects/Pers-OS/actions">View GitHub Actions ↗</a></article>
        <article><span aria-hidden="true">◇</span><h3>Source repository</h3><p>Visit the official Pers OS project. Access is currently restricted to authorized collaborators.</p><a className="button secondary" href="https://github.com/PersOS-Projects/Pers-OS">Pers OS repository ↗</a></article>
      </div>
      <div className="section-actions"><a className="button secondary" href="/oss">Open source →</a></div>
    </section>
  );
}
