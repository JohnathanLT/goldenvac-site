import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { FloatingWhatsApp, SiteFooter, SiteHeader } from "@/components/sections";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  title: { default: "Golden-Vac Equipamentos | Caminhões combinados, sucção e hidrojateamento em Goiânia", template: "%s | Golden-Vac Equipamentos" },
  description: "Fabricação, reforma e manutenção de equipamentos para saneamento e limpeza urbana. Equipamentos sob medida para saneamento, com engenharia dedicada, direto da fábrica Golden-Vac em Goiânia.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: site.name, title: "Golden-Vac Equipamentos", description: site.slogan, url: site.url, images: [{ url: site.openGraphImage, width: 1920, height: 1280, alt: "Equipamento Golden-Vac" }] },
  twitter: { card: "summary_large_image", title: "Golden-Vac Equipamentos", description: "Equipamentos sob medida para saneamento, direto da fábrica Golden-Vac em Goiânia.", images: [site.openGraphImage] },
  robots: { index: true, follow: true },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
 const schema={"@context":"https://schema.org","@type":"LocalBusiness",name:site.name,legalName:site.legalName,taxID:site.cnpj,url:site.url,email:site.emails.map(item=>item.address),telephone:site.phones.map(p=>`+${p.number}`),address:{"@type":"PostalAddress",addressLocality:site.city.split(" - ")[0],addressRegion:site.city.split(" - ")[1],addressCountry:"BR"},openingHours:"Mo-Fr 08:00-18:00",geo:{"@type":"GeoCoordinates",latitude:site.coordinates.latitude,longitude:site.coordinates.longitude},hasMap:site.mapsLink};
 return <html lang="pt-BR"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><SiteHeader/>{children}<SiteFooter/><FloatingWhatsApp/></body></html>;
}
