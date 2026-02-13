import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Open Spots — Find & Book Fitness Classes",
  description:
    "Find and book available fitness classes near you. No waitlists, no noise — just open spots ready to book.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <Header />
          <main className="min-h-screen pb-16 md:pb-0">{children}</main>
          <MobileNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
