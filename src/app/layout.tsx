import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Thai, Kanit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-ibm-plex-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม (PAPC)",
  description:
    "สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม — สมัคร ต่ออายุ ติดตามสถานะการรับรอง ประกาศ ระเบียบ ประชุมวิชาการ และข่าวประชาสัมพันธ์",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${kanit.variable} ${ibmPlexSansThai.variable} ${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-[#f9fafb] font-sans text-[#1f2937] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
