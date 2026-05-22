import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Revit & BIM Vault",
  description: "Premium Revit MEP knowledge base — commands, shortcuts, Dynamo, and automation for BIM teams.",
  keywords: ["Revit", "BIM", "MEP", "Dynamo", "Autodesk"],
  openGraph: {
    title: "Revit & BIM Vault",
    description: "Master Revit MEP like a pro.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="noise" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <ThemeToggle />
          {children}
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}