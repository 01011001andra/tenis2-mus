import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ace Tennis Club — Premier Tennis Experience",
  description:
    "Join Ace Tennis Club for world-class courts, elite coaching, competitive programs, and an active tennis community. Book courts, train with pros, and elevate your game.",
  keywords: [
    "tennis club",
    "tennis coaching",
    "court booking",
    "tennis training",
    "membership",
  ],
  openGraph: {
    title: "Ace Tennis Club — Premier Tennis Experience",
    description:
      "World-class courts, elite coaching, and an active tennis community.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700;800;900&family=Barlow:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
