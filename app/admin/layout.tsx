"use client"

import type React from "react"
import { useAdmin } from "@/contexts/AdminContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import AdminSidebar from "@/components/admin/AdminSidebar"
import AdminHeader from "@/components/admin/AdminHeader"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdminAuthenticated } = useAdmin()
  const router = useRouter()

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push("/admin/login")
    }
  }, [isAdminAuthenticated, router])

  if (!isAdminAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <AdminHeader />
          <main className="flex-1 p-6">{children}</main>
        </div>
      </div>
    </div>
  )
}
