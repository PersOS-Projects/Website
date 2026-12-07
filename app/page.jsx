import TypeTitle from "./type-title";

export const metadata = { alternates: { canonical: "/en", languages: { en: "/en", fa: "/fa", "x-default": "/en" } } };

const releaseUrl = process.env.NEXT_PUBLIC_PERSOS_RELEASE_URL;

export default function Home() {
  return (
    <>
      <section className="hero shell clean-home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> An Arch Linux distribution</p>
            <TypeTitle />
            <p className="intro">Pers OS is built on Arch Linux for people who want to understand their system and shape it around the way they work.</p>
            <div className="actions">
              {releaseUrl ? <a className="button primary" href={releaseUrl}>Download</a> : <button className="button primary download-disabled" disabled>Download</button>}
              <a className="button secondary" href="/en/features">Explore features</a>
              <a className="button secondary" href="/en/about">About Pers OS</a>
            </div>
            {!releaseUrl && <p className="download-note">No public release available yet.</p>}
          </div>
          <figure className="showcase">
            <div className="art" aria-hidden="true">
              <div className="desktop-bar">
                <span className="workspace-dots"><i /><i /><i /></span>
                <span>Pers OS</span>
                <span>~/</span>
              </div>
              <div className="orbit" /><div className="orbit orbit-inner" />
              <img className="peak" src="/pers-os-peak.png" width="640" height="640" alt="" fetchPriority="high" />
              <div className="terminal">
                <p>pers@linux <span>~</span></p>
                <p><span>$</span> cat /etc/os-release</p>
                <p>NAME="Pers OS"</p>
                <p>ID_LIKE=arch</p>
              </div>
            </div>
            <figcaption>Pers OS desktop concept</figcaption>
          </figure>
        </section>
      <section className="shell home-features" aria-labelledby="home-features-title">
        <p className="eyebrow">Why Pers OS?</p>
        <h2 id="home-features-title">Your system. Your choice.</h2>
        <div className="home-feature-grid">
          <article><span className="card-icon" aria-hidden="true"><img src="/icons/desktop.svg" width="24" height="24" alt="" /></span><h3>Desktop freedom</h3><p>Choose from multiple desktop experiences and shape your workspace around you.</p></article>
          <article><span className="card-icon" aria-hidden="true"><img src="/icons/refresh.svg" width="24" height="24" alt="" /></span><h3>Rolling updates</h3><p>Built on Arch Linux, with packages that evolve continuously.</p></article>
          <article><span className="card-icon" aria-hidden="true"><img src="/icons/settings.svg" width="24" height="24" alt="" /></span><h3>Make it personal</h3><p>Use the Arch ecosystem to install the tools you need and customize your system.</p></article>
        </div>
      </section>
    </>
  );
}
