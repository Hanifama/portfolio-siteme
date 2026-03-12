import { Bebas_Neue, Poppins, Allura } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-body",
});

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${bebas.variable} ${poppins.variable} ${allura.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
