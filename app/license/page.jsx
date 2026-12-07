import { PageHeading } from "../sections";

export const metadata = {
  title: "License — Pers OS",
  description: "MIT license information for the Pers OS website.",
  alternates: { canonical: "/license" }
};

const license = "MIT License\n\nCopyright (c) 2026 PersOS Projects\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n";

export default function LicensePage() {
  return (
    <section className="shell route-page">
      <PageHeading eyebrow="Legal / MIT" title="MIT License." description="The Pers OS website source code is licensed under the MIT License." />
      <div className="license-panel">
        <pre className="license-text">{license}</pre>
        <p className="section-intro">This license covers the website's original source code. The operating system, included packages, logos, and third-party assets may have their own licensing terms. The Pers OS repository is currently private.</p>
        <div className="section-actions"><a className="button secondary" href="https://github.com/PersOS-Projects/Website/blob/main/LICENSE">View on GitHub ↗</a><a className="button secondary" href="/oss">Open source →</a></div>
      </div>
    </section>
  );
}
