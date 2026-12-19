import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/navbar-menu";
import { contact } from "@/lib/projects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Software and solutions engineer building integrations, automation, and data tools for healthcare operations.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jevonhill-portfolio.vercel.app"),
  title: {
    default: "Jevon Hill | Software & Solutions Engineer",
    template: "%s | Jevon Hill",
  },
  description,
  openGraph: {
    title: "Jevon Hill | Software & Solutions Engineer",
    description,
    url: "/",
    siteName: "Jevon Hill",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <Navbar />
        <main className="mx-auto max-w-3xl px-6">{children}</main>
        <footer className="mx-auto max-w-3xl px-6 mt-8">
          <div className="py-12 border-t border-border flex flex-col sm:flex-row gap-3 justify-between text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} Jevon Hill</span>
          <span className="flex gap-5">
            <a href={`mailto:${contact.email}`} className="hover:text-foreground transition-colors">
              Email
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
          </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
