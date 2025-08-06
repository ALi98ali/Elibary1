"use client"

import { useState, useEffect } from "react"
import { useUser } from "@clerk/nextjs"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/contexts/CartContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Trash2, BookOpen } from "lucide-react"
import { useToast } from "@/hooks/use-toast"


interface WishlistItem {
  id: string
  createdAt: string
  book: {
    id: string
    title: string
    author: string
    price: number
    category: string
    image: string
    releaseStatus: string
  }
}

export default function WishlistPage() {
  const { isSignedIn, user } = useUser()
  const { addToCart } = useCart()
  const { t } = useLanguage()
  const { toast } = useToast()
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isSignedIn) {
      fetchWishlist()
    } else {
      setLoading(false)
    }
  }, [isSignedIn])

  const fetchWishlist = async () => {
    try {
      const response = await fetch('/api/wishlist')
      if (response.ok) {
        const data = await response.json()
        setWishlistItems(data.wishlistItems)
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch wishlist",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch wishlist",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const removeFromWishlist = async (bookId: string) => {
    try {
      const response = await fetch(`/api/wishlist?bookId=${bookId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setWishlistItems(prev => prev.filter(item => item.book.id !== bookId))
        toast({
          title: "Removed from wishlist",
          description: "Book removed from your wishlist",
        })
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to remove from wishlist",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove from wishlist",
        variant: "destructive",
      })
    }
  }

  const handleAddToCart = (book: WishlistItem['book']) => {
    addToCart(book as any)
    toast({
      title: "Added to cart",
      description: `${book.title} added to your reading list`,
    })
  }

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <Heart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Sign in to view your wishlist</h1>
            <p className="text-gray-600 mb-8">Create an account or sign in to save your favorite books</p>
            <div className="space-x-4">
              <Link href="/login">
                <Button size="lg">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button variant="outline" size="lg">Create Account</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your wishlist...</p>
          </div>
        </div>
      </div>
    )
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <Heart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Your wishlist is empty</h1>
            <p className="text-gray-600 mb-8">Start adding books you'd like to read later</p>
            <Link href="/books">
              <Button size="lg">Browse Books</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }
}