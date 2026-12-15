import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const body = Schibsted_Grotesk({ variable: "--font-body", subsets: ["latin"] });
const description =
  "Suket Nayak is a full-stack engineer working with React, Next.js, Node.js and MongoDB. Former software engineering intern at ISTRAC, ISRO.";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3000"}`),
  title: "Suket Nayak, Full-Stack Engineer",
  description,
  openGraph: { title: "Suket Nayak, Full-Stack Engineer", description, images: ["/orbitwatch.png"], type: "website" },
};

export const viewport: Viewport = { themeColor: "#010103" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
