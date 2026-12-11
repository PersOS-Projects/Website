import { PageHeading } from "../../sections";

export const metadata = {
  title: "بیلدها — Pers OS",
  description: "تاریخچه ساخت رسمی پرس او‌اس.",
  alternates: { canonical: "/fa/builds", languages: { en: "/en/builds", fa: "/fa/builds", "x-default": "/en/builds" } }
};

export default function BuildsPage() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="بیلدهای رسمی" title="بیلدهای پرس او‌اس." description="فرایند ساخت و مخزن کد پروژه را دنبال کنید." />
      <div className="cards resource-cards build-cards">
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/build.svg" width="24" height="24" alt="" /></span><h3>تاریخچهٔ ساخت ISO</h3><p>بیلدهای رسمی خودکار از طریق GitHub Actions مدیریت می‌شوند. مخزن خصوصی است و فقط اعضای دارای دسترسی می‌توانند بیلدها و فایل‌های خروجی را مشاهده کنند.</p><a className="button secondary" href="https://github.com/PersOS-Projects/Pers-OS/actions">مشاهدهٔ GitHub Actions ↗</a></article>
        <article><span className="card-icon" aria-hidden="true"><img src="/icons/repository.svg" width="24" height="24" alt="" /></span><h3>مخزن کد</h3><p>به مخزن رسمی پرس او‌اس سر بزنید. دسترسی در حال حاضر محدود به اعضای مجاز است.</p><a className="button secondary" href="https://github.com/PersOS-Projects/Pers-OS">مخزن پرس او‌اس ↗</a></article>
      </div>
      <div className="section-actions"><a className="button secondary" href="/fa/oss">متن‌باز ←</a></div>
    </section>
  );
}
