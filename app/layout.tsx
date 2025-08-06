import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/contexts/CartContext"
import { LanguageProvider } from "@/contexts/LanguageContext"
import { AdminProvider } from "@/contexts/AdminContext"
import { ToastProvider } from "@/contexts/ToastContext"
import { Toaster } from "@/components/ui/toaster"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ClerkProvider } from "@clerk/nextjs"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "My Dad's Library - Online Bookstore",
  description: "Discover amazing books from our curated collection",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClerkProvider>
          <ToastProvider>
            <LanguageProvider>
              <CartProvider>
                <AdminProvider>
                  <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <main className="flex-1">{children}</main>
                    <Footer />
                  </div>
                </AdminProvider>
              </CartProvider>
            </LanguageProvider>
          </ToastProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
