import "./site.css";
import PointerGlow from "./pointer-glow";

export const metadata = {
  metadataBase: new URL("https://persos.top"),
  title: "Pers OS — Make Linux yours",
  description: "Pers OS is an Arch Linux–based distribution. Explore the project, its Arch foundation, and release information.",
  openGraph: { type: "website", siteName: "Pers OS", title: "Pers OS — Make Linux yours", description: "An Arch Linux–based distribution." }
};

function Brand() {
  return <a className="brand" href="/" aria-label="Pers OS home"><img className="mark" src="/pers-os-mark.png" width="32" height="32" alt="" /> Pers<span>OS</span></a>;
}

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <PointerGlow />
        <a className="skip" href="#main">Skip to content</a>
        <header className="shell header" id="top">
          <Brand />
          <nav aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/features">Features</a>
            <a href="/about">About</a>
            <a href="/resources">Resources</a>
            <a href="/oss">Open Source</a>
            <a href="/builds">Builds</a>
            <a className="nav-button" href="/download">Get Pers OS</a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="shell footer">
          <Brand />
          <div className="footer-links"><a href="/features">Features</a><a href="/license">MIT License</a><a href="/oss">Open Source</a><a href="/builds">Builds</a><a href="#top">Back to top ↑</a></div>
        </footer>
        <img className="corner-mascot" src="/images/pers-corner-mascot.webp" width="560" height="840" alt="" aria-hidden="true" decoding="async" />
      </body>
    </html>
  );
}
