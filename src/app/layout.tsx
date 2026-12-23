import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./site.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const socialImage = new URL("/og.png", siteUrl).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Garden Bistrô Vegano",
  description:
    "Bistrô vegano com prato do dia no almoço, reservas pelo WhatsApp e experiências vegetais em Balneário Piçarras.",
  openGraph: {
    title: "Garden Bistrô Vegano",
    description:
      "Comida vegetal com sabor de verdade em Balneário Piçarras.",
    type: "website",
    url: siteUrl,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Garden Bistrô Vegano em Balneário Piçarras"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Garden Bistrô Vegano",
    description: "Comida vegetal com sabor de verdade em Balneário Piçarras.",
    images: [socialImage]
  },
  icons: {
    icon: "/assets/images/garden-logo.jpg"
  }
};

export const viewport: Viewport = {
  themeColor: "#173e2b"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#main-content">
          Pular para conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
