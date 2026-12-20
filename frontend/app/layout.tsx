import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import CustomCursor from "@/components/CustomCursor";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteDescription =
  "Manan Ashraf, a full-stack web developer specializing in management systems and web automation. Turning ideas into reliable, well-built products.";

export const metadata: Metadata = {
  // Lets Next.js turn relative URLs (like the generated /opengraph-image)
  // into the absolute URLs that LinkedIn and other link previews require.
  metadataBase: new URL("https://dev-by-manan.netlify.app"),
  title: "Dev by Manan — Full-Stack Web Developer",
  description: siteDescription,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Dev by Manan",
    title: "Manan Ashraf: Full-Stack Developer",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Manan Ashraf: Full-Stack Developer",
    description: siteDescription,
  },
};

// Matches the mobile browser chrome (address bar) to whichever theme is
// active, instead of leaving it at the OS default.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0e" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body`}>
        <ThemeProvider>
          {/* Visually hidden until focused — lets keyboard/screen-reader
              users jump straight past the nav instead of tabbing through
              every link on every page load. WCAG 2.4.1 "Bypass Blocks". */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-signal-fill focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
