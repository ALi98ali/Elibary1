"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface Order {
  id: string
  userId: string
  status: string
  transactionId?: string
  createdAt: string
  total: number
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true)
      try {
        const res = await fetch("/api/orders")
        const data = await res.json()
        setOrders(data.orders)
      } catch {
        // handle error
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.includes(search) || order.transactionId?.includes(search)
    const matchesStatus = !statusFilter || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statuses = ["", "paid", "pending", "failed", "cancelled"]

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Orders</h1>
      <div className="flex gap-4 mb-4">
        <Input placeholder="Search by Order ID or Transaction" value={search} onChange={e => setSearch(e.target.value)} />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border px-2 py-1 rounded">
          {statuses.map(s => <option key={s} value={s}>{s ? s.charAt(0).toUpperCase() + s.slice(1) : "All"}</option>)}
        </select>
      </div>
      <Card>
        <CardContent>
          {loading ? <div>Loading...</div> : filteredOrders.length === 0 ? <div>No orders found.</div> : (
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-2">Order ID</th>
                  <th className="text-left py-2">User</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-left py-2">Total</th>
                  <th className="text-left py-2">Transaction</th>
                  <th className="text-left py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order.id} className="border-b">
                    <td className="py-2 font-mono">{order.id}</td>
                    <td className="py-2">{order.userId}</td>
                    <td className="py-2"><Badge variant={order.status === "paid" ? "default" : "secondary"}>{order.status}</Badge></td>
                    <td className="py-2">${order.total.toFixed(2)}</td>
                    <td className="py-2 font-mono">{order.transactionId || "-"}</td>
                    <td className="py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
