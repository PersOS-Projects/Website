import { FeatureCards, FoundationCards, DownloadPanel, WorkspaceVisual } from "./sections";
import TypeTitle from "./type-title";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> An Arch Linux distribution</p>
            <TypeTitle />
            <p className="intro">Pers OS is built on Arch Linux for people who want to understand their system and shape it around the way they work.</p>
            <div className="actions">
              <a className="button primary" href="/download">Get Pers OS</a>
              <a className="button secondary" href="/about">Explore the project</a>
            </div>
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
          <div className="hero-strip" aria-label="Pers OS overview">
            <div><span>Foundation</span><strong>Arch Linux</strong></div>
            <div><span>Update model</span><strong>Rolling release</strong></div>
            <div><span>Package ecosystem</span><strong>Pacman</strong></div>
          </div>
        </section>
      <section id="features" className="shell section" aria-labelledby="features-title">
        <div className="section-header"><div><p className="eyebrow">01 / The experience</p><h2 id="features-title">Built for your workflow.</h2></div><p className="section-intro">The freedom to create a desktop that works the way you do.</p></div>
        <FeatureCards />
        <WorkspaceVisual />
        <div className="section-actions"><a className="button secondary" href="/features">Explore features →</a></div>
      </section>
      <section className="band">
        <div className="shell section">
          <p className="eyebrow">02 / The foundation</p>
          <h2>Start with Arch.</h2>
          <p className="section-intro">Pers OS builds on Arch Linux. If you’re new to Arch, these are the ideas and tools you’ll see throughout its ecosystem.</p>
          <FoundationCards />
          <div className="section-actions"><a className="button secondary" href="/about">About Pers OS →</a></div>
        </div>
      </section>
      <section className="shell section">
        <DownloadPanel />
        <div className="section-actions"><a className="button secondary" href="/download">Download page →</a></div>
      </section>
      <section className="shell resources">
        <div><p className="eyebrow">03 / Learn more</p><h2>Arch Linux resources</h2></div>
        <a href="/resources">Explore resources →</a>
      </section>
    </>
  );
}
