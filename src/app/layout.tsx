import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "McAdam Landscape Professionals | Transforming Chicago's Outdoor Spaces Since 1979",
  description: "Family-owned full-service landscape design, installation, and maintenance company serving Chicago's western suburbs for over 47 years. Residential, commercial, and municipal landscaping.",
  keywords: ["landscaping", "landscape design", "Forest Park IL", "Chicago landscaping", "lawn care", "hardscape", "garden center"],
  openGraph: {
    title: "McAdam Landscape Professionals",
    description: "Transforming Chicago's Outdoor Spaces Since 1979",
    url: "https://mcadamlandscape.com",
    siteName: "McAdam Landscape Professionals",
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth overflow-x-hidden">
      <body className="min-h-full flex flex-col font-body text-charcoal bg-white overflow-x-hidden">
        <div className="w-full overflow-x-hidden">
          {children}
        </div>
      </body>
    </html>
  )
}
