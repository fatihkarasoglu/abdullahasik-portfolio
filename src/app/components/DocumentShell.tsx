import "@/app/globals.css";
import { ThemeProvider } from "next-themes";
import { Inter, Manrope, Space_Grotesk, DM_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Locale } from "@/app/i18n/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  weight: ["500", "700"],
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function DocumentShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang={locale}>
      <body
        className={`
    ${inter.variable}
    ${manrope.variable}
    ${spaceGrotesk.variable}
    ${dmSans.variable}
    antialiased
  `}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  );
}
