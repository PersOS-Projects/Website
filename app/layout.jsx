import "./site.css";
import PointerGlow from "./pointer-glow";

export const metadata = {
  metadataBase: new URL("https://persos.top"),
  title: "Pers OS — Make Linux yours",
  description: "Pers OS is an Arch Linux–based distribution. Explore the project, its Arch foundation, and release information.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Pers OS", title: "Pers OS — Make Linux yours", description: "An Arch Linux–based distribution." }
};

export default function Layout({ children }) {
  return <html lang="en"><body><PointerGlow />{children}</body></html>;
}
