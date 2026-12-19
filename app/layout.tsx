import type { Metadata } from "next";
import { Geist_Mono, Outfit, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Nithin Senthilvel | Software Engineer";
const description =
  "Boston University computer science student and software engineer interested in backend systems, AI infrastructure, and product development. Explore my education, experience, projects, and contact information.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Nithin Senthilvel",
  openGraph: {
    title,
    description,
    siteName: "Nithin Senthilvel",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(outfit.variable, geistMono.variable, "font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
