import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZenFlow - Meditation & Relaxation",
  description: "Find your inner peace with guided meditations and ambient sounds",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
