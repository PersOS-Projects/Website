import "./site.css";
import SiteFrame from "./site-frame";

export const metadata = {
  metadataBase: new URL("https://persos.top"),
  title: "Pers OS — Make Linux yours",
  description: "Pers OS is an Arch Linux–based distribution. Explore the project, its Arch foundation, and release information.",
  openGraph: { type: "website", siteName: "Pers OS", title: "Pers OS — Make Linux yours", description: "An Arch Linux–based distribution." }
};

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><body><SiteFrame>{children}</SiteFrame></body></html>;
}
