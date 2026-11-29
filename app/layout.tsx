import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./magic-bento.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ThemeToaster from "@/components/ThemeToaster";
import { personalInfo } from "@/data/portfolioData";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap"
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" }
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content"
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-gabrielyandev.vercel.app"),
  title: "Gabriel Yan | Sistemas Web Sob Medida, PWAs & Landing Pages de Alta Conversão",
  description:
    "Desenvolvedor Full-Stack especializado em sistemas web corporativos, dashboards interativos, PWAs com suporte a APK Android e landing pages de alta conversão. Solicite seu orçamento.",
  authors: [{ name: "Gabriel Yan", url: "https://github.com/gabrielyandev" }],
  alternates: {
    canonical: "/"
  },
  keywords: [
    "Gabriel Yan",
    "Desenvolvedor Full-Stack",
    "Sistemas Web Sob Medida",
    "Desenvolvimento de Software",
    "PWAs",
    "Capacitor Android",
    "Laravel",
    "Vue.js",
    "Next.js",
    "React",
    "Landing Pages de Alta Conversão",
    "Contratar Desenvolvedor Web"
  ],
  icons: {
    icon: "/assets/favicon.png",
    shortcut: "/assets/favicon.ico",
    apple: "/assets/favicon.png"
  },
  openGraph: {
    title: "Gabriel Yan | Sistemas Web Sob Medida, PWAs & Landing Pages",
    description:
      "Desenvolvedor Full-Stack especializado em sistemas web corporativos, dashboards interativos, PWAs e landing pages de alta conversão. Solicite uma proposta comercial.",
    url: "https://portfolio-gabrielyandev.vercel.app/",
    siteName: "Gabriel Yan - Engenharia de Software & Desenvolvimento Web",
    images: [
      {
        url: "/assets/img/projects/taskhub-kanban.png",
        width: 1200,
        height: 630,
        alt: "Cases de Sistemas Web por Gabriel Yan"
      }
    ],
    locale: "pt_BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Yan | Sistemas Web Sob Medida, PWAs & Landing Pages",
    description:
      "Desenvolvedor Full-Stack especializado em sistemas corporativos, dashboards, PWAs e landing pages de conversão.",
    images: ["/assets/img/projects/taskhub-kanban.png"]
  }
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var active=(t==='light'||t==='dark')?t:'dark';document.documentElement.setAttribute('data-theme',active);var c=active==='light'?'#fafafa':'#09090b';var metas=document.querySelectorAll('meta[name="theme-color"]');metas.forEach(function(m){m.setAttribute('content',c);});}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  alternateName: personalInfo.handle,
  url: "https://portfolio-gabrielyandev.vercel.app",
  jobTitle: personalInfo.role,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salvador",
    addressRegion: "BA",
    addressCountry: "BR"
  },
  sameAs: [personalInfo.github, personalInfo.linkedin],
  knowsAbout: [
    "Full-Stack Web Development",
    "PHP",
    "Laravel",
    "React",
    "Next.js",
    "TypeScript",
    "Vue.js",
    "Progressive Web Apps",
    "MySQL",
    "PostgreSQL"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={plusJakartaSans.className}>
        <a href="#conteudo-principal" className="skip-to-content">
          Pular para o conteúdo principal
        </a>
        <Navbar />
        <main id="conteudo-principal">{children}</main>
        <Footer />
        <ScrollToTop />
        <ThemeToaster />
      </body>
    </html>
  );
}
