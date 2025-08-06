"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, ShoppingCart, TrendingUp, Calendar, DollarSign, Download, Shield } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const { t } = useLanguage()
  const [stats, setStats] = useState({
    totalBooks: 156,
    totalUsers: 1247,
    totalOrders: 892,
    revenue: 45678,
    newUsersToday: 23,
    ordersToday: 15,
    comingSoonBooks: 8,
    downloadCount: 3456,
    strategicStudies: 12,
    strategicRequests: 34,
  })

  const recentOrders = [
    { id: "ORD-001", user: "John Doe", book: "The Greatest Generation", amount: 24.99, status: "completed" },
    { id: "ORD-002", user: "Sarah Johnson", book: "Mere Christianity", amount: 19.99, status: "processing" },
    { id: "ORD-003", user: "Michael Chen", book: "Long Walk to Freedom", amount: 29.99, status: "completed" },
    { id: "ORD-004", user: "Emily Davis", book: "The Diary of a Young Girl", amount: 16.99, status: "completed" },
  ]

  const topBooks = [
    { title: "The Greatest Generation", downloads: 234, revenue: 5847.66 },
    { title: "Mere Christianity", downloads: 189, revenue: 3778.11 },
    { title: "Long Walk to Freedom", downloads: 156, revenue: 4678.44 },
    { title: "Man's Search for Meaning", downloads: 143, revenue: 3281.57 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome to your digital library administration panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Total Books</p>
                <p className="text-3xl font-bold text-blue-900">{stats.totalBooks}</p>
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-600 text-sm font-medium">Total Users</p>
                <p className="text-3xl font-bold text-emerald-900">{stats.totalUsers}</p>
                <p className="text-xs text-emerald-600">+{stats.newUsersToday} today</p>
              </div>
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">Total Orders</p>
                <p className="text-3xl font-bold text-purple-900">{stats.totalOrders}</p>
                <p className="text-xs text-purple-600">+{stats.ordersToday} today</p>
              </div>
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-600 text-sm font-medium">Revenue</p>
                <p className="text-3xl font-bold text-amber-900">${stats.revenue.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-600 text-sm font-medium">Strategic Studies</p>
                <p className="text-3xl font-bold text-indigo-900">{stats.strategicStudies}</p>
                <p className="text-xs text-indigo-600">{stats.strategicRequests} requests</p>
              </div>
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{order.book}</p>
                    <p className="text-sm text-gray-600">
                      {order.user} • {order.id}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${order.amount}</p>
                    <Badge variant={order.status === "completed" ? "default" : "secondary"} className="text-xs">
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Orders
            </Button>
          </CardContent>
        </Card>

        {/* Top Performing Books */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Top Performing Books
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topBooks.map((book, index) => (
                <div key={book.title} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{book.title}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        {book.downloads}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        {book.revenue.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View Analytics
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-16">
              <BookOpen className="h-5 w-5 mr-2" />
              Add New Book
            </Button>
            <Button variant="outline" className="h-16 bg-transparent">
              <Users className="h-5 w-5 mr-2" />
              Manage Users
            </Button>
            <Button variant="outline" className="h-16 bg-transparent">
              <Calendar className="h-5 w-5 mr-2" />
              Schedule Release
            </Button>
            <Link href="/admin/strategic-studies">
              <Button variant="outline" className="h-16 bg-transparent w-full">
                <Shield className="h-5 w-5 mr-2" />
                Strategic Studies
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
