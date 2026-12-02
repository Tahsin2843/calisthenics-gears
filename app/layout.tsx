import type { Metadata } from "next"
import { Oswald, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import StoreProvider from "@/components/StoreProvider"
import Navbar from "@/components/Navbar"
import "./globals.css"
import AnnouncementBar from "@/components/home/AnnouncementBar"
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Forge Nation — Home Workout & Calisthenics Gear Bangladesh",
  description:
    "Heavy-duty calisthenics & home workout gear delivered across Bangladesh with Open-Box Cash on Delivery.",
  openGraph: {
    title: "Forge Nation — Home Workout & Calisthenics Gear Bangladesh",
    description:
      "Heavy-duty calisthenics & home workout gear delivered across Bangladesh with Open-Box Cash on Delivery.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forge Nation — Home Workout & Calisthenics Gear Bangladesh",
    description:
      "Heavy-duty calisthenics & home workout gear delivered across Bangladesh with Open-Box Cash on Delivery.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${oswald.variable} ${jakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="font-sans bg-[#131313] text-[#e5e2e1] antialiased min-h-screen flex flex-col selection:bg-[#ff5628] selection:text-[#2b0600]"
      >
        <StoreProvider>
          <Navbar />
          {children}
        </StoreProvider>
      </body>
    </html>
  )
}
