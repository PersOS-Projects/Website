import { PageHeading } from "../../sections";

export const metadata = {
  title: "مجوز — Pers OS",
  description: "اطلاعات مجوز MIT برای وب‌سایت پرس او‌اس.",
  alternates: { canonical: "/fa/license", languages: { en: "/en/license", fa: "/fa/license", "x-default": "/en/license" } }
};

const license = "MIT License\n\nCopyright (c) 2026 PersOS Projects\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n";

export default function LicensePage() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="حقوقی / MIT" title="مجوز MIT." description="کد منبع وب‌سایت پرس او‌اس تحت مجوز MIT منتشر شده است." />
      <div className="license-panel">
        <pre className="license-text" dir="ltr" lang="en">{license}</pre>
        <p className="section-intro">این مجوز شامل کد اصلی وب‌سایت است. سیستم‌عامل، بسته‌ها، نشان‌ها و دارایی‌های شخص ثالث ممکن است شرایط مجوز جداگانه‌ای داشته باشند. مخزن پرس او‌اس فعلاً خصوصی است.</p>
        <div className="section-actions"><a className="button secondary" href="/fa/oss">متن‌باز ←</a></div>
      </div>
    </section>
  );
}
