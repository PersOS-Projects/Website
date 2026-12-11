import { PageHeading } from "../../sections";

export const metadata = {
  title: "متن‌باز — Pers OS",
  description: "ما نرم‌افزار متن‌باز را دوست داریم.",
  alternates: { canonical: "/fa/oss", languages: { en: "/en/oss", fa: "/fa/oss", "x-default": "/en/oss" } }
};

export default function OpenSourcePage() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="نرم‌افزار آزاد / جامعه" title={<>ما متن‌باز را{" "}<span className="oss-heart oss-heart-mascot"><img src="/images/oss-heart-mascot.webp" width="480" height="480" alt="دوست داریم" /></span></>} description="پرس او‌اس قدردان پروژه‌ها، مشارکت‌کنندگان و جامعه‌هایی است که لینوکس را ممکن می‌سازند." />
      <div className="oss-initiative-mark">
        <img src="/images/oss-initiative-logo.webp" width="320" height="320" alt="نشان ابتکار متن‌باز" decoding="async" />
      </div>
      <div className="cards resource-cards">
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/arch.svg" width="24" height="24" alt="" /></span><h3>Arch Linux</h3><p>پایهٔ پرس او‌اس؛ توزیعی با انتشار غلتان، سادگی و انعطاف‌پذیری.</p><a className="button secondary" href="https://archlinux.org/">Arch Linux ↗</a></article>
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/kernel.svg" width="24" height="24" alt="" /></span><h3>هستهٔ لینوکس</h3><p>هستهٔ متن‌بازی که اکوسیستم لینوکس بر آن استوار است.</p><a className="button secondary" href="https://www.kernel.org/">هستهٔ لینوکس ↗</a></article>
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/community.svg" width="24" height="24" alt="" /></span><h3>جامعه‌های میزکار</h3><p>قدردان محیط‌های میزکار، مدیران پنجره و برنامه‌های متن‌بازی هستیم که به کاربران لینوکس آزادی انتخاب می‌دهند.</p><a className="button secondary" href="/fa/features">ویژگی‌ها</a></article>
      </div>
      <div className="release oss-project">
        <div><p className="eyebrow">Pers OS Projects</p><h2>با نگاه به جامعه ساخته شده.</h2><p>وب‌سایت تحت مجوز MIT است. مخزن سیستم‌عامل پرس او‌اس فعلاً خصوصی است و دسترسی به کد و بیلدها محدود به اعضای مجاز است.</p></div>
        <div className="actions"><a className="button primary" href="/fa/license">مجوز MIT</a><a className="button secondary" href="/fa/builds">بیلدها</a></div>
      </div>
    </section>
  );
}
