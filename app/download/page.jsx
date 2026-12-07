import { PageHeading, DownloadPanel } from "../sections";

export const metadata = {
  title: "Download — Pers OS",
  description: "Find the latest Pers OS release and installation information.",
  alternates: { canonical: "/download" }
};

export default function Page() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Releases" title="Download Pers OS." description="Find the latest Pers OS release and installation information." />
      <DownloadPanel />
      <div className="cards"><article><span aria-hidden="true">1</span><h3>Get the image</h3><p>Use the project release link when an ISO is available.</p></article><article><span aria-hidden="true">2</span><h3>Prepare your USB</h3><p>Back up your files before creating your installation media.</p></article><article><span aria-hidden="true">3</span><h3>Explore your system</h3><p>Follow the release instructions and check the available documentation.</p></article></div>
      <div className="section-actions"><a className="button primary" href="/builds">Find official builds</a><a className="button secondary" href="/resources">Documentation and resources</a></div>
    </section>
  );
}
