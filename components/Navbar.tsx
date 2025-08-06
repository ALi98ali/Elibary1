"use client"

import Link from "next/link"
import { useState } from "react"
import { useCart } from "@/contexts/CartContext"
import { Menu, X, User, LogOut, BookOpen, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/LanguageContext"
import LanguageToggle from "@/components/LanguageToggle"
import { UserButton, SignedIn, SignedOut, SignInButton, SignUpButton, useUser, useClerk } from "@clerk/nextjs"

// Update the navigation array and add translation support
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { totalItems } = useCart()
  const { t, isRTL } = useLanguage()
  const { user, isSignedIn } = useUser()
  const { signOut } = useClerk()

  const navigation = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.books"), href: "/books" },
    { name: t("nav.strategic"), href: "/stratagic" },
    { name: t("nav.contact"), href: "/contact" },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t("home.title")}
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}

            <div className="flex items-center space-x-2">
              <Link href="/cart" className="relative p-2 group">
                <div className="relative">
                  <BookOpen className="h-6 w-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {totalItems}
                    </span>
                  )}
                </div>
              </Link>

              <SignedIn>
                <Link href="/wishlist" className="relative p-2 group">
                  <Heart className="h-6 w-6 text-gray-700 group-hover:text-red-500 transition-colors" />
                </Link>
              </SignedIn>
            </div>

            <LanguageToggle />

            <SignedIn>
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm">
                    <User className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    {user?.fullName || user?.username || user?.primaryEmailAddress?.emailAddress}
                  </Button>
                </Link>
                <UserButton afterSignOutUrl="/" />
              </div>
            </SignedIn>
            <SignedOut>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <SignInButton mode="modal">
                  <Button variant="ghost" size="sm">
                    {t("nav.login")}
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="sm">{t("nav.register")}</Button>
                </SignUpButton>
              </div>
            </SignedOut>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-blue-600 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/cart"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {t("nav.cart")} ({totalItems})
              </Link>
              <SignedIn>
                <Link
                  href="/wishlist"
                  className="text-gray-700 hover:text-red-600 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Wishlist
                </Link>
              </SignedIn>
              <div className="px-3 py-2">
                <LanguageToggle />
              </div>
              <SignedIn>
                <>
                  <Link
                    href="/dashboard"
                    className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("nav.dashboard")}
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setIsOpen(false);
                    }}
                    className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium w-full text-left"
                  >
                    {t("nav.logout")}
                  </button>
                </>
              </SignedIn>
              <SignedOut>
                <>
                  <Link
                    href="/login"
                    className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("nav.login")}
                  </Link>
                  <Link
                    href="/register"
                    className="text-gray-700 hover:text-blue-600 block px-3 py-2 text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("nav.register")}
                  </Link>
                </>
              </SignedOut>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
