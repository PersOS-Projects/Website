import { PageHeading } from "../sections";

export const metadata = {
  title: "Open Source — Pers OS",
  description: "We ❤️ Open Source. Learn about the open-source projects behind Pers OS.",
  alternates: { canonical: "/en/oss", languages: { en: "/en/oss", fa: "/fa/oss", "x-default": "/en/oss" } }
};

export default function OpenSourcePage() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Free software / Community" title={<><span className="oss-heart-phrase">We <span className="oss-heart oss-heart-mascot"><img src="/images/oss-heart-mascot.webp" width="480" height="480" alt="love" /></span></span>{" "}Open Source.</>} description="Pers OS celebrates the projects, contributors, and communities that make Linux possible." />
      <div className="oss-initiative-mark">
        <img src="/images/oss-initiative-logo.webp" width="320" height="320" alt="Open Source Initiative logo" decoding="async" />
      </div>
      <div className="cards resource-cards">
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/arch.svg" width="24" height="24" alt="" /></span><h3>Arch Linux</h3><p>The foundation of Pers OS: a rolling-release distribution built around simplicity and flexibility.</p><a className="button secondary" href="https://archlinux.org/">Arch Linux ↗</a></article>
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/kernel.svg" width="24" height="24" alt="" /></span><h3>Linux kernel</h3><p>The open-source kernel powering the Linux ecosystem.</p><a className="button secondary" href="https://www.kernel.org/">Linux kernel ↗</a></article>
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/community.svg" width="24" height="24" alt="" /></span><h3>Desktop communities</h3><p>We appreciate the many open-source desktop environments, window managers, and applications that give Linux users freedom of choice.</p><a className="button secondary" href="/en/features">Explore features</a></article>
      </div>
      <div className="release oss-project">
        <div><p className="eyebrow">Pers OS Projects</p><h2>Built with community in mind.</h2><p>The website uses the MIT License. The Pers OS operating system repository is currently private; access to its source and builds is limited to authorized collaborators.</p></div>
        <div className="actions"><a className="button primary" href="/en/license">MIT License</a><a className="button secondary" href="/en/builds">Builds</a></div>
      </div>
    </section>
  );
}
