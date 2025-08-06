"use client"

import { useState, useEffect } from "react"
import { useToast } from "@/contexts/ToastContext"
interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  image?: string;
  releaseStatus: string;
}
import BookForm from "./BookForm"
import { useLanguage } from "@/contexts/LanguageContext"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Plus, Search, Edit, Trash2, Eye, Calendar, Filter, Download } from "lucide-react"
import Image from "next/image"

  const [showForm, setShowForm] = useState(false)
  const [editBook, setEditBook] = useState<any>(null)
  const [formLoading, setFormLoading] = useState(false)
  const { t } = useLanguage()
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const { showToast } = useToast()

  const fetchBooks = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/books")
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to fetch books")
      setBooks(data.books)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const filteredBooks = books.filter((book: any) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return
    try {
      const res = await fetch(`/api/books/${id}`, { method: "DELETE" })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Delete failed")
      fetchBooks()
      showToast({ message: "Book deleted successfully!", type: "success" })
    } catch (err: any) {
      showToast({ message: err.message, type: "error" })
    }
  }

  const handleAdd = () => {
    setEditBook(null)
    setShowForm(true)
  }

  const handleEdit = (book: any) => {
    setEditBook(book)
    setShowForm(true)
  }

  const handleSave = async (data: any) => {
    setFormLoading(true)
    try {
      let res, result
      if (editBook) {
        res = await fetch(`/api/books/${editBook.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })
        result = await res.json()
        if (!res.ok) throw new Error(result.error || "Update failed")
        showToast({ message: "Book updated successfully!", type: "success" })
      } else {
        res = await fetch(`/api/books`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })
        result = await res.json()
        if (!res.ok) throw new Error(result.error || "Create failed")
        showToast({ message: "Book added successfully!", type: "success" })
      }
      setShowForm(false)
      setEditBook(null)
      fetchBooks()
    } catch (err: any) {
      showToast({ message: err.message, type: "error" })
    } finally {
      setFormLoading(false)
    }
  }
  const categories = ["All", "History", "Memoir", "Religion", "Biography", "Philosophy", "Literature", "Coming Soon"]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Books Management</h1>
          <p className="text-gray-600">Manage your digital library collection</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Book
        </Button>
      </div>

      {/* Filters */}
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search books or authors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/70"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value === "All" ? "" : e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/70"
            >
              {categories.map((category) => (
                <option key={category} value={category === "All" ? "" : category}>
                  {category}
                </option>
              ))}
            </select>
            <Button variant="outline" className="bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 text-center text-gray-500">Loading books...</div>
        ) : error ? (
          <div className="col-span-3 text-center text-red-500">{error}</div>
        ) : filteredBooks.length === 0 ? (
          <div className="col-span-3 text-center text-gray-500">No books found.</div>
        ) : (
          filteredBooks.map((book: any) => (
            <Card key={book.id} className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="relative w-16 h-20 flex-shrink-0">
                    <Image
                      src={book.image || "/placeholder.svg"}
                      alt={book.title}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">{book.title}</h3>
                      <Badge
                        variant={book.releaseStatus === "available" ? "default" : "secondary"}
                        className="text-xs ml-2"
                      >
                        {book.releaseStatus === "available" ? "Live" : "Coming Soon"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{book.author}</p>
                    <p className="text-lg font-bold text-blue-600 mb-3">${book.price}</p>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 text-xs py-1 bg-transparent">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 text-xs py-1 bg-transparent" onClick={() => handleEdit(book)}>
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700 text-xs py-1 bg-transparent"
                        onClick={() => handleDelete(book.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-4 text-center">
            <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-900">{books.length}</p>
            <p className="text-sm text-blue-600">Total Books</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
          <CardContent className="p-4 text-center">
            <Calendar className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-emerald-900">
              {books.filter((b) => b.releaseStatus === "available").length}
            </p>
            <p className="text-sm text-emerald-600">Published</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <CardContent className="p-4 text-center">
            <Calendar className="h-8 w-8 text-amber-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-amber-900">
              {books.filter((b) => b.releaseStatus === "coming-soon").length}
            </p>
            <p className="text-sm text-amber-600">Coming Soon</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-4 text-center">
            <Download className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-900">2.4K</p>
            <p className="text-sm text-purple-600">Total Downloads</p>
          </CardContent>
        </Card>
      </div>
    {showForm && (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
          <BookForm
            initialData={editBook}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditBook(null) }}
            loading={formLoading}
          />
        </div>
      </div>
    )}
    </div>
  )
}
