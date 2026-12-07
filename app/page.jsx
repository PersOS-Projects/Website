import TypeTitle from "./type-title";

export const metadata = { alternates: { canonical: "/" } };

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
              <a className="button secondary" href="/features">Explore features</a>
              <a className="button secondary" href="/about">About Pers OS</a>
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
    </>
  );
}
