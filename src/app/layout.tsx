import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maruf-portfolio-mu.vercel.app"),
  title: "Maruf Khan",
  description:
    "React Native and MERN Stack developer with hands-on production experience building large-scale mobile applications used by thousands of users.",
  icons: {
    icon: "/images/avatar2.jpeg",
  },
  openGraph: {
    title: "Maruf Khan",
    description:
      "React Native and MERN Stack developer with hands-on production experience building large-scale mobile applications used by thousands of users.",
    images: ["/seo/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
