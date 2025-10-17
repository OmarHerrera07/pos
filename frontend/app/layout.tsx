import type { Metadata } from "next";
import "./globals.css";
import { Outfit } from "next/font/google";
import Providers from "./provaiders";
const oufit = Outfit({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Pos - Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${oufit.className} bg-gray-200 antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
