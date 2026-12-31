import StructuredData from "@/components/StructuredData";
import "@fontsource-variable/manrope";
import "./globals.css";
import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";
import PageEffects from "@/components/PageEffects";
import FloatingContact from "@/components/FloatingContact";
import SocialOrbit from "@/components/SocialOrbit";
import { services, live, wa } from "@/data/site";
export const metadata = {
  robots: { index: live, follow: live },
  icons: { icon: "/image/trimarga-symbol.webp" },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#101010]">
        <a
          className="skip fixed -top-24 z-50 bg-white p-3.5 focus:top-2.5"
          href="#main"
        >
          Skip to content
        </a>
        <StructuredData />
        <Navbar />
        <main id="main">{children}</main>
        <div id="footScope">
          <Footer />
        </div>
        <SocialOrbit />
        <FloatingContact services={services} wa={wa} />
        <PageEffects />
      </body>
    </html>
  );
}
