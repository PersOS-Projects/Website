"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import PointerGlow from "./pointer-glow";

const pages = [
  ["", "Home", "خانه"],
  ["/features", "Features", "ویژگی‌ها"],
  ["/about", "About", "درباره"],
  ["/resources", "Resources", "منابع"],
  ["/oss", "Open Source", "متن‌باز"],
  ["/builds", "Builds", "بیلدها"]
];
const knownRoutes = new Set([...pages.map(page => page[0]), "/license"]);

export default function SiteFrame({ children }) {
  const pathname = usePathname() || "/";
  const lang = /^\/fa(?:\/|$)/.test(pathname) ? "fa" : "en";
  const fa = lang === "fa";
  const rawPath = pathname.replace(/^\/(en|fa)(?=\/|$)/, "").replace(/\/$/, "");
  const route = knownRoutes.has(rawPath) ? rawPath : "";
  const prefix = "/" + lang;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? "rtl" : "ltr";
  }, [lang, fa]);

  function Brand() {
    return <a className="brand" dir="ltr" href={prefix} aria-label={fa ? "صفحهٔ اصلی پرس او‌اس" : "Pers OS home"}><img className="mark" src="/pers-os-mark.png" width="32" height="32" alt="" /> Pers<span>OS</span></a>;
  }

  return (
    <div className="site-frame" lang={lang} dir={fa ? "rtl" : "ltr"}>
      <PointerGlow />
      <a className="skip" href="#main">{fa ? "رفتن به محتوا" : "Skip to content"}</a>
      <header className="shell header" id="top">
        <Brand />
        <nav aria-label={fa ? "منوی اصلی" : "Main navigation"}>
          {pages.map(([path, enLabel, faLabel]) => <a key={path} href={prefix + path} aria-current={route === path ? "page" : undefined}>{fa ? faLabel : enLabel}</a>)}
        </nav>
        <div className="language-switch" role="group" aria-label={fa ? "انتخاب زبان" : "Select language"} dir="ltr">
          <a href={"/en" + route} lang="en" hrefLang="en" aria-current={!fa ? "true" : undefined}>EN</a>
          <a href={"/fa" + route} lang="fa" hrefLang="fa" aria-current={fa ? "true" : undefined}>فارسی</a>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="shell footer">
        <Brand />
        <div className="footer-links"><a href={prefix + "/license"}>{fa ? "مجوز MIT" : "MIT License"}</a></div>
      </footer>
      <img className="corner-mascot" src="/images/pers-corner-mascot.webp" width="560" height="840" alt="" aria-hidden="true" decoding="async" />
    </div>
  );
}
