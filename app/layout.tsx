import type { Metadata, Viewport } from "next";
import { Inter, Oswald, Rajdhani } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { published, readContent } from "@/lib/content/store";
import { jsonLd } from "@/lib/seo";

const display = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const label = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-label",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readContent();
  const title = `${settings.name} — ${settings.tagline}`;

  return {
    metadataBase: new URL(settings.url),
    title: { default: title, template: `%s | ${settings.name}` },
    description: settings.description,
    keywords: [
      "defence academy",
      "NDA coaching",
      "CDS preparation",
      "Agniveer training",
      "SSB interview preparation",
      "CAPF Assistant Commandant",
      "Sainik School entrance",
      "RIMC entrance",
      "Indian Army preparation",
    ],
    authors: [{ name: settings.name }],
    creator: settings.name,
    publisher: settings.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: settings.url,
      siteName: settings.name,
      title,
      description: settings.description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: settings.description,
    },
    robots: { index: true, follow: true },
    category: "education",
  };
}

export const viewport: Viewport = {
  themeColor: "#142B1E",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await readContent();
  const { settings } = content;

  const organisation = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: settings.name,
    description: settings.description,
    url: settings.url,
    email: settings.email,
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      addressLocality: settings.addressLines[0],
    },
  };

  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${label.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-forest focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
        >
          Skip to content
        </a>
        <SiteChrome
          settings={settings}
          categories={published(content.categories)}
          exams={published(content.exams)}
        >
          {children}
        </SiteChrome>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organisation) }}
        />
      </body>
    </html>
  );
}
