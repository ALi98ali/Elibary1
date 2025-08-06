"use client"

import { useState, useEffect, useMemo } from "react"
import { useWishlistBookIds } from "@/hooks/use-wishlist-book-ids"
import { categories } from "@/data/mockData"
import BookCard from "@/components/BookCard"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

export default function BooksPage() {
  const { t } = useLanguage()

  const [books, setBooks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const booksPerPage = 8

  useEffect(() => {
    let isMounted = true
    async function fetchBooks() {
      try {
        const res = await fetch("/api/books")
        if (!res.ok) throw new Error("Failed to fetch books")
        const data = await res.json()
        if (isMounted) setBooks(data.books || [])
      } catch (err: any) {
        if (isMounted) setError(err.message || "Unknown error")
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    fetchBooks()
    return () => { isMounted = false }
  }, [])

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = !selectedCategory || book.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [books, searchTerm, selectedCategory])

  const totalPages = Math.ceil(filteredBooks.length / booksPerPage)
  const startIndex = (currentPage - 1) * booksPerPage
  const currentBooks = filteredBooks.slice(startIndex, startIndex + booksPerPage)

  const { wishlistBookIds, loading: wishlistLoading } = useWishlistBookIds()

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedCategory("")
    setCurrentPage(1)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl">Loading books...</div>
  }
  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-xl text-red-600">{error}</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("books.title")}</h1>
          <p className="text-lg text-gray-600">
            {t("books.subtitle")} {books.length}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder={t("books.search")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 rtl:pl-3 rtl:pr-10"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t("books.all.categories")}</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "Coming Soon" ? t("category.coming.soon") : category}
                </option>
              ))}
            </select>

            <Button variant="outline" onClick={clearFilters}>
              <Filter className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {t("books.clear.filters")}
            </Button>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2">
            {searchTerm && <Badge variant="secondary">Search: {searchTerm}</Badge>}
            {selectedCategory && <Badge variant="secondary">Category: {selectedCategory}</Badge>}
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            {t("books.showing")} {currentBooks.length} {t("books.of")} {filteredBooks.length} {t("books.books")}
          </p>
        </div>

        {/* Books Grid */}
        {currentBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {currentBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            showAddToCart
            isInWishlist={wishlistBookIds.includes(book.id)}
          />
        ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">{t("books.no.results")}</p>
            <Button variant="outline" onClick={clearFilters} className="mt-4 bg-transparent">
              {t("books.clear.filters")}
            </Button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 rtl:space-x-reverse">
            <Button
              variant="outline"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              {t("books.previous")}
            </Button>

            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i + 1}
                variant={currentPage === i + 1 ? "default" : "outline"}
                onClick={() => setCurrentPage(i + 1)}
                className="w-10"
              >
                {i + 1}
              </Button>
            ))}

            <Button
              variant="outline"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              {t("books.next")}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
