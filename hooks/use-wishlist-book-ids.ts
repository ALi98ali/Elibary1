import { useEffect, useState } from "react"

export function useWishlistBookIds() {
  const [wishlistBookIds, setWishlistBookIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchWishlist() {
      try {
        const response = await fetch("/api/wishlist")
        if (response.ok) {
          const data = await response.json()
          setWishlistBookIds(data.wishlistItems.map((item: any) => item.book.id))
        }
      } finally {
        setLoading(false)
      }
    }
    fetchWishlist()
  }, [])

  return { wishlistBookIds, loading }
}
