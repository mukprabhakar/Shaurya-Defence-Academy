import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Noto_Sans_Devanagari, Oswald, Rajdhani } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { published, readContent } from "@/lib/content/store";
import { KEYWORDS, jsonLd, siteSchema, twitterHandle } from "@/lib/seo";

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

const hindi = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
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
  const xHandle = twitterHandle(settings.socialTwitter);
  const image = {
    url: "/images/brand/og.png",
    width: 1200,
    height: 630,
    alt: `${settings.name} — ${settings.tagline}`,
  };

  return {
    metadataBase: new URL(settings.url),
    title: { default: title, template: `%s | ${settings.name}` },
    description: settings.description,
    applicationName: settings.name,
    keywords: KEYWORDS,
    authors: [{ name: settings.name, url: settings.url }],
    creator: settings.name,
    publisher: settings.name,
    category: "education",
    classification: "Defence education and training",
    alternates: { canonical: "/" },
    formatDetection: { email: false, address: false, telephone: false },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: settings.url,
      siteName: settings.name,
      title,
      description: settings.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: settings.description,
      images: [image.url],
      ...(xHandle ? { site: xHandle, creator: xHandle } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    referrer: "origin-when-cross-origin",
    appleWebApp: {
      capable: true,
      title: settings.shortName,
      statusBarStyle: "black-translucent",
    },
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

  const schema = siteSchema(settings);

  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${body.variable} ${label.variable} ${hindi.variable}`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T7JR5742"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T7JR5742"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-forest focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
        >
          Skip to content
        </a>
        <SiteChrome
          settings={settings}
          categories={published(content.categories)}
          exams={published(content.exams).map(({ slug, name, category }) => ({
            slug,
            name,
            category,
          }))}
        >
          {children}
        </SiteChrome>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      </body>
    </html>
  );
}
