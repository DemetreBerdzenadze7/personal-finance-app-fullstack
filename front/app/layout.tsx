import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import Providers from "@/components/layout/Providers";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Finance", template: "%s | Finance" },
  description:
    "Track transactions, set budgets, and add to savings pots easily.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${publicSans.variable} antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
