"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Mail } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{t("home.title")}</h3>
            <p className="text-gray-300 mb-4">{t("home.subtitle")}</p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <Facebook className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
              <Twitter className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
              <Instagram className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
              <Mail className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t("footer.quick.links")}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/books" className="text-gray-300 hover:text-white">
                  {t("nav.books")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white">
                  {t("nav.contact")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white">
                  {t("footer.about")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t("footer.categories")}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/books?category=History" className="text-gray-300 hover:text-white">
                  {t("category.history")}
                </Link>
              </li>
              <li>
                <Link href="/books?category=Memoir" className="text-gray-300 hover:text-white">
                  {t("category.memoir")}
                </Link>
              </li>
              <li>
                <Link href="/books?category=Religion" className="text-gray-300 hover:text-white">
                  {t("category.religion")}
                </Link>
              </li>
              <li>
                <Link href="/books?category=Biography" className="text-gray-300 hover:text-white">
                  {t("category.biography")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()} {t("home.title")}. {t("footer.all.rights")}.
          </p>
        </div>
      </div>
    </footer>
  )
}
