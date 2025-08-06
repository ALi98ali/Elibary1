"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import type { Book } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"
import { useCart } from "@/contexts/CartContext"
import { AddToCartButton, WishlistButton } from "@/components/RealTimeFeedback"
import { BookOpen, Calendar, Bell, ShoppingCart, Heart } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"


interface BookCardProps {
  book: Book
  showAddToCart?: boolean
  variant?: "default" | "upcoming"
  isInWishlist?: boolean
}

export default function BookCard({ book, showAddToCart = false, variant = "default", isInWishlist: isInWishlistProp }: BookCardProps) {
  const { t } = useLanguage()
  const { addToCart } = useCart()
  const { toast } = useToast()
  const { isSignedIn, user } = useUser()
  const [isInWishlist, setIsInWishlist] = useState(!!isInWishlistProp)
  const router = useRouter()
  const isComingSoon = book.releaseStatus === "coming-soon"

  // Keep local state in sync with prop
  useEffect(() => {
    setIsInWishlist(!!isInWishlistProp)
  }, [isInWishlistProp])

  const handleAddToCart = async (): Promise<boolean> => {
    if (!isSignedIn) {
      router.push("/login")
      return false
    }
    // Clerk's user object does not have a 'verified' property. If you want to check email verification, use user.primaryEmailAddress?.verification?.status === 'verified'
    // If you want to enforce email verification, uncomment below:
    // if (user && user.primaryEmailAddress?.verification?.status !== 'verified') {
    //   toast({
    //     title: "Verify your email",
    //     description: "Please verify your email before adding books to your cart.",
    //     variant: "destructive",
    //   })
    //   return false
    // }
    try {
      addToCart(book)
      toast({
        title: "Success",
        description: `${book.title} added to your reading list`,
      })
      return true
    } catch (error) {
      console.error('Failed to add to cart:', error)
      toast({
        title: "Error",
        description: "Failed to add book to reading list",
        variant: "destructive",
      })
      return false
    }
  }

  const handleToggleWishlist = async (): Promise<boolean> => {
    if (!isSignedIn) {
      router.push("/login")
      return false
    }

    try {
      if (isInWishlist) {
        // Remove from wishlist
        const response = await fetch(`/api/wishlist?bookId=${book.id}`, {
          method: 'DELETE',
        })

        if (response.ok) {
          setIsInWishlist(false)
          toast({
            title: "Removed from wishlist",
            description: `${book.title} removed from your wishlist`,
          })
          return true
        } else {
          const error = await response.json()
          throw new Error(error.error)
        }
      } else {
        // Add to wishlist
        const response = await fetch('/api/wishlist', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ bookId: book.id }),
        })

        if (response.ok) {
          setIsInWishlist(true)
          toast({
            title: "Added to wishlist",
            description: `${book.title} added to your wishlist`,
          })
          return true
        } else {
          const error = await response.json()
          throw new Error(error.error)
        }
      }
    } catch (error) {
      console.error('Failed to update wishlist:', error)
      toast({
        title: "Error",
        description: "Failed to update wishlist",
        variant: "destructive",
      })
      return false
    }
  }

  const handleReadNow = () => {
    if (!isSignedIn) {
      router.push("/login")
      return
    }
    // Navigate to reading interface
    window.location.href = `/library/${book.id}`
  }

  if (variant === "upcoming") {
    return (
      <div className="group relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-amber-100">
        <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-bl-2xl rtl:rounded-bl-none rtl:rounded-br-2xl flex items-center justify-center">
          <Calendar className="h-6 w-6 text-white" />
        </div>

        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="relative w-20 h-28 flex-shrink-0">
              <Image
                src={book.image || "/placeholder.svg"}
                alt={book.title}
                fill
                className="object-cover rounded-lg shadow-sm"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-3">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-2 leading-tight">{book.title}</h3>
                <p className="text-amber-700 text-sm font-medium">
                  {t("common.by")} {book.author}
                </p>
              </div>

              {book.releaseDate && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-amber-800 font-medium">
                    {new Date(book.releaseDate).toLocaleDateString()}
                  </span>
                </div>
              )}

              <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">{book.description}</p>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xl font-bold text-amber-700">${book.price}</span>
                <div className="flex gap-2">
                  {book.preOrder ? (
                    <AddToCartButton
                      onAddToCart={handleAddToCart}
                      disabled={!isSignedIn}
                      className="bg-amber-600 hover:bg-amber-700 text-white text-xs px-3 py-1.5"
                    >
                      <ShoppingCart className="h-3 w-3 mr-1" />
                      {t("book.pre.order")}
                    </AddToCartButton>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent text-xs px-3 py-1.5"
                    >
                      <Bell className="h-3 w-3 mr-1" />
                      {t("book.notify.me")}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
      <div className="relative h-56 overflow-hidden flex-shrink-0">
        <Image
          src={book.image || "/placeholder.svg"}
          alt={book.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3">
          <Badge className="bg-blue-100 text-blue-800 border-blue-200 shadow-sm text-xs">
            <BookOpen className="h-3 w-3 mr-1" />
            {t("digital")}
          </Badge>
        </div>
        {isComingSoon && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-4">
            <Badge className="bg-amber-500 text-white border-0 shadow-lg text-xs">
              <Calendar className="h-3 w-3 mr-1" />
              {t("book.coming.soon")}
            </Badge>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors leading-tight min-h-[3.5rem]">
              {book.title}
            </h3>
            <p className="text-gray-600 text-sm mb-2">
              {t("common.by")} <span className="font-medium">{book.author}</span>
            </p>
          </div>

          <p className="text-gray-700 text-sm line-clamp-2 leading-relaxed min-h-[2.5rem]">{book.description}</p>

          <div className="flex items-center justify-between py-2">
            <span className="text-2xl font-bold text-blue-600">${book.price}</span>
            <Badge variant="outline" className="text-xs font-medium">
              {book.category}
            </Badge>
          </div>

          {isComingSoon && book.releaseDate && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-amber-800 text-sm flex items-center">
                <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>
                  <strong>{t("book.release.date")}:</strong> {new Date(book.releaseDate).toLocaleDateString()}
                </span>
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
          <Link href={`/books/${book.id}`} className="flex-1">
            <Button variant="outline" className="w-full bg-transparent hover:bg-gray-50 border-gray-200 text-sm py-2">
              {t("common.view.details")}
            </Button>
          </Link>

          {showAddToCart && !isComingSoon && (
            <AddToCartButton
              onAddToCart={handleAddToCart}
              disabled={!isSignedIn}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm py-2"
            >
              <BookOpen className="h-4 w-4 mr-1" />
              {t("book.add.cart")}
            </AddToCartButton>
          )}

          {showAddToCart && isComingSoon && book.preOrder && (
            <AddToCartButton
              onAddToCart={handleAddToCart}
              disabled={!isSignedIn}
              className="flex-1 bg-amber-600 hover:bg-amber-700 text-sm py-2"
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              {t("book.pre.order")}
            </AddToCartButton>
          )}

          {showAddToCart && isComingSoon && !book.preOrder && (
            <Button
              variant="outline"
              className="flex-1 border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent text-sm py-2"
            >
              <Bell className="h-4 w-4 mr-1" />
              {t("book.notify.me")}
            </Button>
          )}
        </div>

        {/* Wishlist button */}
        {showAddToCart && (
          <div className="mt-2">
            <Button
              variant="outline"
              onClick={handleToggleWishlist}
              className={`w-full text-sm py-2 transition-colors ${
                isInWishlist
                  ? 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Heart className={`h-4 w-4 mr-2 ${isInWishlist ? 'fill-current' : ''}`} />
              {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
