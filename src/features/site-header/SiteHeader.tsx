import { siteConfig } from "@/config/siteConfig";
import { NavBar } from "./NavBar";

export function SiteHeader() {
  return <NavBar siteName={siteConfig.name} whatsappUrl={siteConfig.links.whatsappChannel} />;
}
