
export const metadata = {
  title: "لینوکس را از آن خود کن — Pers OS",
  description: "پرس او‌اس یک توزیع لینوکس بر پایه آرچ است.",
  alternates: { canonical: "/fa", languages: { en: "/en", fa: "/fa", "x-default": "/en" } }
};

const releaseUrl = process.env.NEXT_PUBLIC_PERSOS_RELEASE_URL;

export default function Home() {
  return (
    <>
      <section className="hero shell clean-home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> توزیع لینوکس بر پایهٔ آرچ</p>
            <h1 id="hero-title" className="persian-title">لینوکس را <em>از آن خود کن.</em></h1>
            <p className="intro">پرس او‌اس بر پایهٔ آرچ لینوکس ساخته شده است؛ برای کسانی که می‌خواهند سیستم خود را بهتر بشناسند و آن را مطابق شیوهٔ کارشان شخصی‌سازی کنند.</p>
            <div className="actions">
              {releaseUrl ? <a className="button primary" href={releaseUrl}>دانلود</a> : <button className="button primary download-disabled" disabled>دانلود</button>}
              <a className="button secondary" href="/fa/features">ویژگی‌ها</a>
              <a className="button secondary" href="/fa/about">دربارهٔ پرس او‌اس</a>
            </div>
            {!releaseUrl && <p className="download-note">هنوز نسخهٔ عمومی برای دانلود منتشر نشده است.</p>}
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
            <figcaption>طرح مفهومی میزکار پرس او‌اس</figcaption>
          </figure>
        </section>
      <section className="shell home-features" aria-labelledby="home-features-title">
        <p className="eyebrow">چرا پرس او‌اس؟</p>
        <h2 id="home-features-title">سیستم شما، انتخاب شما.</h2>
        <div className="home-feature-grid">
          <article><span className="card-icon" aria-hidden="true"><img src="/icons/desktop.svg" width="24" height="24" alt="" /></span><h3>آزادی انتخاب میزکار</h3><p>از میان <bdi>KDE Plasma</bdi>، <bdi>GNOME</bdi>، <bdi>Hyprland</bdi> (بتا)، <bdi>XFCE</bdi> و <bdi>COSMIC</bdi> انتخاب کنید.</p></article>
          <article><span className="card-icon" aria-hidden="true"><img src="/icons/refresh.svg" width="24" height="24" alt="" /></span><h3>به‌روزرسانی غلتان</h3><p>بر پایهٔ آرچ لینوکس، با بسته‌هایی که به‌طور پیوسته به‌روز می‌شوند.</p></article>
          <article><span className="card-icon" aria-hidden="true"><img src="/icons/settings.svg" width="24" height="24" alt="" /></span><h3>شخصی‌سازی</h3><p>از اکوسیستم آرچ برای نصب ابزارهای دلخواه و شخصی‌سازی سیستم استفاده کنید.</p></article>
        </div>
      </section>
    </>
  );
}
