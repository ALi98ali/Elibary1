"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { mockBooks } from "@/data/mockData"
import { useUser } from "@clerk/nextjs"
import { useCart } from "@/contexts/CartContext"
// LoginModal import removed (legacy modal no longer used)
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"
import {
  BookOpen,
  Star,
  Shield,
  Bell,
  Download,
  Cloud,
  Smartphone,
  Monitor,
  Tablet,
  Calendar,
  ShoppingCart,
} from "lucide-react"


export default function BookPage() {
  const params = useParams()
  const { user, isSignedIn } = useUser()
  const { addToCart } = useCart()
  const { t } = useLanguage()
  const router = useRouter()

  const book = mockBooks.find((b) => b.id === params.id)

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{t("book.not.found")}</h1>
          <p className="text-gray-600">{t("book.not.found.text")}</p>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!isSignedIn) {
      router.push("/login")
      return
    }
    addToCart(book)
    alert("Book added to your reading list!")
  }

  const handleReadNow = () => {
    if (!isSignedIn) {
      router.push("/login")
      return
    }
    alert("Opening digital reader...")
  }

  const isComingSoon = book.releaseStatus === "coming-soon"

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
            {/* Book Image */}
            <div className="flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative w-80 h-96 rounded-2xl overflow-hidden shadow-2xl">
                  <Image src={book.image || "/placeholder.svg"} alt={book.title} fill className="object-cover" />
                  {isComingSoon && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-6">
                      <Badge className="bg-amber-500 text-white border-0 shadow-lg text-sm px-3 py-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        {t("book.coming.soon")}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Book Details */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    <BookOpen className="h-3 w-3 mr-1" />
                    Digital Book
                  </Badge>
                  <Badge variant="outline" className="border-gray-300">
                    {book.category}
                  </Badge>
                  {isComingSoon && (
                    <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                      <Calendar className="h-3 w-3 mr-1" />
                      {t("book.coming.soon")}
                    </Badge>
                  )}
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">{book.title}</h1>
                <p className="text-2xl text-gray-600 mb-6">
                  {t("common.by")} <span className="font-semibold">{book.author}</span>
                </p>

                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600 text-lg">(4.8 out of 5 stars)</span>
                </div>
              </div>

              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ${book.price}
              </div>

              {isComingSoon && book.releaseDate && (
                <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl">
                  <h3 className="font-semibold text-amber-800 mb-2 text-lg flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    {t("book.available.soon")}
                  </h3>
                  <p className="text-amber-700 text-lg">
                    <strong>{t("book.release.date")}:</strong> {new Date(book.releaseDate).toLocaleDateString()}
                  </p>
                </div>
              )}

              <div className="space-y-4">
                {!isComingSoon && (
                  <>
                    <Button
                      onClick={handleAddToCart}
                      className="w-full text-lg py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300"
                      size="lg"
                    >
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      {t("book.add.cart")}
                    </Button>
                    <Button
                      onClick={handleReadNow}
                      variant="outline"
                      className="w-full text-lg py-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                      size="lg"
                    >
                      <BookOpen className="h-5 w-5 mr-2" />
                      {t("book.read.now")}
                    </Button>
                  </>
                )}

                {isComingSoon && book.preOrder && (
                  <Button
                    onClick={handleAddToCart}
                    className="w-full text-lg py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all duration-300"
                    size="lg"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {t("book.pre.order")}
                  </Button>
                )}

                {isComingSoon && !book.preOrder && (
                  <Button
                    variant="outline"
                    className="w-full text-lg py-4 bg-white/80 backdrop-blur-sm border-2 border-amber-300 text-amber-700 hover:bg-amber-50 hover:border-amber-400"
                    size="lg"
                  >
                    <Bell className="h-5 w-5 mr-2" />
                    {t("book.notify.me")}
                  </Button>
                )}
              </div>

              {/* Digital Features */}
              <div className="grid grid-cols-2 gap-6 py-6 border-t border-gray-200">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                  <Download className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                  <p className="font-medium text-gray-900 mb-1">{t("elibrary.instant.download")}</p>
                  <p className="text-sm text-gray-600">Available immediately</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
                  <Shield className="h-8 w-8 mx-auto mb-3 text-emerald-600" />
                  <p className="font-medium text-gray-900 mb-1">{t("elibrary.unlimited.access")}</p>
                  <p className="text-sm text-gray-600">Yours forever</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                  <Cloud className="h-8 w-8 mx-auto mb-3 text-purple-600" />
                  <p className="font-medium text-gray-900 mb-1">{t("elibrary.cloud.access")}</p>
                  <p className="text-sm text-gray-600">Sync across devices</p>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
                  <div className="flex justify-center gap-1 mb-3">
                    <Smartphone className="h-4 w-4 text-orange-600" />
                    <Tablet className="h-4 w-4 text-orange-600" />
                    <Monitor className="h-4 w-4 text-orange-600" />
                  </div>
                  <p className="font-medium text-gray-900 mb-1">Multi-Device</p>
                  <p className="text-sm text-gray-600">Phone, tablet, computer</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 space-y-3">
                <p className="text-gray-600">
                  <span className="font-semibold text-gray-900">{t("common.format")}:</span> Premium Digital eBook
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold text-gray-900">Access:</span> Lifetime ownership
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold text-gray-900">Delivery:</span> Instant download
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 p-8 lg:p-12 bg-gradient-to-br from-gray-50 to-blue-50">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{t("book.description")}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{book.description}</p>
          </div>
        </div>
      </div>

      {/* Legacy LoginModal removed. Clerk handles all authentication flows. */}
    </div>
  )
}
