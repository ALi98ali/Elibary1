"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { testimonials, categories } from "@/data/mockData"
import BookCard from "@/components/BookCard"
import { useWishlistBookIds } from "@/hooks/use-wishlist-book-ids"
import AnimatedHeroSlider from "@/components/AnimatedHeroSlider"
import { Button } from "@/components/ui/button"
import { Star, BookOpen, Cloud, Shield, Sparkles, Calendar, ArrowRight } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

function HomePage() {
  const { t } = useLanguage()
  const { wishlistBookIds } = useWishlistBookIds()
  const [books, setBooks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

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

  const featuredBooks = books.filter((book) => book.featured && book.releaseStatus === "available").slice(0, 4)
  const upcomingBooks = books.filter((book) => book.releaseStatus === "coming-soon").slice(0, 3)

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-xl">Loading books...</div>
  }
  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-xl text-red-600">{error}</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Animated Hero Slider */}
      <AnimatedHeroSlider />

      {/* Digital Library Features */}
      <section className="py-16 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Digital Library?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the future of reading with our premium digital collection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 border border-blue-100">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">{t("elibrary.instant.download")}</h3>
              <p className="text-gray-600 leading-relaxed">
                Start reading immediately after purchase. No waiting, no delays.
              </p>
            </div>

            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 transition-all duration-300 border border-emerald-100">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Cloud className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">{t("elibrary.cloud.access")}</h3>
              <p className="text-gray-600 leading-relaxed">
                Access your library from any device, anywhere in the world.
              </p>
            </div>

            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300 border border-purple-100">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">{t("elibrary.unlimited.access")}</h3>
              <p className="text-gray-600 leading-relaxed">
                Own your books forever. No subscriptions, no expiration dates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t("home.featured")}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{t("home.featured.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} showAddToCart isInWishlist={wishlistBookIds.includes(book.id)} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/books">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/80 backdrop-blur-sm hover:bg-white border-gray-200 shadow-lg"
              >
                {t("common.view.all")}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Releases */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 rounded-full px-4 py-2 mb-4">
              <Calendar className="h-4 w-4 text-amber-700" />
              <span className="text-sm font-medium text-amber-800">New Arrivals</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t("upcoming.releases")}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{t("upcoming.subtitle")}</p>
          </div>

          <div className="space-y-6">
            {upcomingBooks.map((book) => (
              <BookCard key={book.id} book={book} variant="upcoming" showAddToCart isInWishlist={wishlistBookIds.includes(book.id)} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/books?category=Coming Soon">
              <Button
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg"
              >
                <Calendar className="h-5 w-5 mr-2" />
                View All Upcoming
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t("home.categories")}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t("home.categories.subtitle")}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories
              .filter((cat) => cat !== "Coming Soon")
              .map((category) => (
                <Link
                  key={category}
                  href={`/books?category=${category}`}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-blue-50 hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 text-center border border-gray-100 hover:border-blue-200 hover:shadow-lg"
                >
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                    {category}
                  </h3>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl blur-2xl opacity-20"></div>
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Digital Library Curator"
                width={500}
                height={500}
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">{t("home.about.title")}</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>{t("home.about.text1")}</p>
                <p>{t("home.about.text2")}</p>
                <p className="font-medium text-gray-800">{t("home.about.text3")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{t("home.testimonials")}</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">{t("home.testimonials.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-blue-100 mb-6 text-lg leading-relaxed">"{t(testimonial.text)}"</p>
                <p className="font-semibold text-white">— {t(testimonial.name)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
