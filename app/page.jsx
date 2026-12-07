const wiki = "https://wiki.archlinux.org/";
const releaseUrl = process.env.NEXT_PUBLIC_PERSOS_RELEASE_URL;

function Mark() {
  return <img className="mark" src="/pers-os-mark.png" width="32" height="32" alt="" />;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="shell header" id="top">
        <a className="brand" href="#top"><Mark /> Pers<span>OS</span></a>
        <nav aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#resources">Resources</a>
          <a className="nav-button" href="#download">Get Pers OS</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> An Arch Linux distribution</p>
            <h1 id="hero-title">Make Linux <em>yours.</em></h1>
            <p className="intro">Pers OS is built on Arch Linux for people who want to understand their system and shape it around the way they work.</p>
            <div className="actions">
              <a className="button primary" href="#download">Get Pers OS</a>
              <a className="button secondary" href="#about">Explore the project</a>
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
        </section>
        <section id="features" className="shell section" aria-labelledby="features-title">
          <h2 id="features-title">Pers OS features</h2>
          <div className="cards feature-cards">
            <article>
              <span aria-hidden="true">›_</span>
              <h3>Power</h3>
              <p>Shape your system around your workflow. Choose the desktop, tools, and packages you want from the Arch ecosystem.</p>
            </article>
            <article>
              <span aria-hidden="true">◇</span>
              <h3>Security</h3>
              <p>Use Pacman to verify package signatures and install available security fixes through regular system updates.</p>
            </article>
            <article>
              <span aria-hidden="true">ϟ</span>
              <h3>Fast</h3>
              <p>Keep your setup lean by choosing a lightweight desktop and running only the services you need.</p>
            </article>
          </div>
        </section>
        <section id="about" className="band">
          <div className="shell section">
            <p className="eyebrow">The foundation</p>
            <h2>Start with Arch.</h2>
            <p className="section-intro">Pers OS builds on Arch Linux. If you’re new to Arch, these are the ideas and tools you’ll see throughout its ecosystem.</p>
            <div className="cards">
              <article><span aria-hidden="true">◫</span><h3>Rolling releases</h3><p>Arch publishes updates continuously, so packages move forward without a major-version upgrade cycle.</p></article>
              <article><span aria-hidden="true">›_</span><h3>Pacman</h3><p>Arch’s package manager installs, removes, and updates software from the command line.</p></article>
              <article><span aria-hidden="true">≡</span><h3>ArchWiki</h3><p>Read practical documentation on hardware, networking, desktop environments, and Linux administration.</p></article>
            </div>
          </div>
        </section>
        <section id="download" className="shell section">
          <div className="release">
            <div>
              <p className="eyebrow">Releases</p>
              <h2>Get Pers OS.</h2>
              <p>{releaseUrl ? "Find the latest Pers OS release and its installation information." : "There’s no Pers OS download listed here yet. Check this page for release and installation information."}</p>
            </div>
            {releaseUrl ? <a className="button primary" href={releaseUrl}>View releases</a> : <span className="release-status">Download unavailable</span>}
          </div>
        </section>
        <section id="resources" className="shell resources">
          <h2>Arch Linux resources</h2>
          <a href={wiki}>ArchWiki</a>
          <a href="https://archlinux.org/packages/">Arch package search</a>
        </section>
      </main>
      <footer className="shell footer">
        <a className="brand" href="#top"><Mark /> Pers<span>OS</span></a>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
