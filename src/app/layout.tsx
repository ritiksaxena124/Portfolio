import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://ritiksaxena.is-a.dev";
const GITHUB_AVATAR = "https://avatars.githubusercontent.com/u/51539117?v=4";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ritik Saxena — Software Engineer & Product Builder",
    template: "%s | Ritik Saxena",
  },
  description:
    "Software engineer working across full-stack development, backend architecture, and AI-powered applications. Former Visual Designer at Layer5 and LFX '23 Mentor & Mentee.",
  keywords: [
    "Ritik Saxena",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Backend Architecture",
    "AI Systems",
    "Layer5",
    "Meshery",
    "LFX",
  ],
  authors: [{ name: "Ritik Saxena", url: SITE_URL }],
  creator: "Ritik Saxena",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Ritik Saxena — Software Engineer & Product Builder",
    description:
      "Software engineer working across full-stack development, backend architecture, and AI-powered applications.",
    siteName: "Ritik Saxena",
    images: [
      {
        url: GITHUB_AVATAR,
        width: 460,
        height: 460,
        alt: "Ritik Saxena",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Ritik Saxena — Software Engineer & Product Builder",
    description:
      "Software engineer working across full-stack development, backend architecture, and AI-powered applications.",
    images: [GITHUB_AVATAR],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ritik Saxena",
  jobTitle: "Software Engineer",
  url: SITE_URL,
  image: GITHUB_AVATAR,
  worksFor: {
    "@type": "Organization",
    name: "Meetri Infotech",
  },
  sameAs: [
    "https://github.com/ritiksaxena124",
    "https://www.linkedin.com/in/ritiksaxena/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" id="top" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col bg-background text-foreground selection:bg-foreground/10 selection:text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-14 bg-gradient-to-t from-background/85 via-background/40 to-transparent backdrop-blur-[6px] [mask-image:linear-gradient(to_top,black_30%,transparent_100%)]"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
