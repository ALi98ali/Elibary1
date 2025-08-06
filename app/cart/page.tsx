"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/contexts/CartContext"

import { useUser } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShoppingBag, Minus, Plus, Trash2 } from "lucide-react"


export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart()
  // Removed legacy login modal state
  const { isSignedIn } = useUser()

  const handleCheckout = () => {
    if (!isSignedIn) {
      // Clerk handles sign-in, show nothing or redirect if needed
      return
    }
    // Redirect to checkout
    window.location.href = "/checkout"
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-8">Add some books to get started!</p>
            <Link href="/books">
              <Button size="lg">Browse Books</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <Button variant="outline" onClick={clearCart}>
            Clear Cart
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            {items.map((item) => (
              <div key={item.book.id} className="flex items-center py-6 border-b border-gray-200 last:border-b-0">
                <div className="flex-shrink-0 w-20 h-24 relative">
                  <Image
                    src={item.book.image || "/placeholder.svg"}
                    alt={item.book.title}
                    fill
                    className="object-cover rounded"
                  />
                </div>

                <div className="ml-6 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{item.book.title}</h3>
                  <p className="text-gray-600">by {item.book.author}</p>
                  <p className="text-blue-600 font-semibold">${item.book.price}</p>
                </div>

                <div className="flex items-center space-x-3">
                  <Button variant="outline" size="sm" onClick={() => updateQuantity(item.book.id, item.quantity - 1)}>
                    <Minus className="h-4 w-4" />
                  </Button>

                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.book.id, Number.parseInt(e.target.value) || 1)}
                    className="w-16 text-center"
                    min="1"
                  />

                  <Button variant="outline" size="sm" onClick={() => updateQuantity(item.book.id, item.quantity + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeFromCart(item.book.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="ml-6 text-right">
                  <p className="text-lg font-semibold text-gray-900">${(item.book.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-gray-900">Total:</span>
              <span className="text-2xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
            </div>

            <Button onClick={handleCheckout} className="w-full" size="lg">
              Proceed to Checkout
            </Button>

            <div className="mt-4 text-center">
              <Link href="/books" className="text-blue-600 hover:underline">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Clerk handles all authentication modals and flows. */}
    </div>
  )
}
