import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { QueryProvider } from "@/shared/components/query/QueryProvider";
import { ThemeProvider } from "@/shared/components/theme/ThemeProvider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const cairo = Cairo({ variable: "--font-cairo", subsets: ["latin", "arabic"], display: "swap" });

export const metadata: Metadata = {
  title: "Green Campus | BATU",
  description: "Track your green points, recycling activity and library exchanges.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${cairo.variable}`}
    >
      <body>
        <ThemeProvider>
          <QueryProvider>{children}</QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
