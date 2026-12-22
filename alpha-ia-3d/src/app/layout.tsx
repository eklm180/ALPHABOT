import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";
import { site } from "@/config/site";
import { RiskBar } from "@/components/RiskBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Ambient } from "@/components/Ambient";
import { MarketTicker } from "@/components/MarketTicker";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { MarketBackdrop } from "@/components/fx/MarketBackdrop";

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: `${site.name} — ${site.slogan}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    title: `${site.name} — ${site.slogan}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        {/* Filet de sécurité : si le JavaScript ne démarre pas, le contenu animé reste visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "setTimeout(function(){if(!window.__alphaReady)document.documentElement.classList.add('no-anim')},2500)",
          }}
        />
      </head>
      <body>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-12 focus:z-[80] focus:rounded-lg focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-ink">
          Aller au contenu
        </a>
        <MarketBackdrop />
        <RiskBar />
        <SiteHeader />
        <MarketTicker />
        <main id="contenu" className="relative z-[1]">{children}</main>
        <SiteFooter />
        <Ambient />
        <SmoothScroll />
      </body>
    </html>
  );
}
