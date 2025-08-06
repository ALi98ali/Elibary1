"use client"

import { useAdmin } from "@/contexts/AdminContext"
import { useLanguage } from "@/contexts/LanguageContext"
import LanguageToggle from "@/components/LanguageToggle"
import { Button } from "@/components/ui/button"
import { Bell, LogOut, User } from "lucide-react"

export default function AdminHeader() {
  const { adminUser, adminLogout } = useAdmin()
  const { t } = useLanguage()

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Administration Panel</h2>
          <p className="text-gray-600">Manage your digital library</p>
        </div>

        <div className="flex items-center gap-4">
          <LanguageToggle />

          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </Button>

          <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900">{adminUser?.name}</p>
              <p className="text-gray-600 capitalize">{adminUser?.role}</p>
            </div>
          </div>

          <Button variant="ghost" size="sm" onClick={adminLogout} className="text-red-600 hover:text-red-700">
            <LogOut className="h-4 w-4 mr-2" />
            {t("nav.logout")}
          </Button>
        </div>
      </div>
    </header>
  )
}
