import type { Metadata } from "next";
import { Fraunces, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "One Enactus Weekend 2026 | It starts with US",
  description:
    "08 to 10 May 2026, Berlin. 200 of Germany's most entrepreneurial students gather for a weekend dedicated to the people behind the projects. Entrepreneurship. Action. Us.",
  openGraph: {
    title: "One Enactus Weekend 2026",
    description:
      "It starts with US. A weekend for the people behind the projects. 08 to 10 May 2026, Berlin.",
    type: "website",
    locale: "en_US",
  },
  metadataBase: new URL("https://enactus-oew.hylox.org"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrument.variable} ${mono.variable}`}
    >
      <body className="grain">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
