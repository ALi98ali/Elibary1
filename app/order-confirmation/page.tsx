"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Download, Home } from "lucide-react"

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">Thank you for your purchase from My Dad's Library</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Order ID</p>
              <p className="font-mono text-lg">{orderId}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Order Date</p>
              <p>{new Date().toLocaleDateString()}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Status</p>
              <p className="text-green-600 font-medium">Confirmed</p>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-2">What's Next?</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• You'll receive an email confirmation shortly</li>
                <li>• Physical books will be shipped within 2-3 business days</li>
                <li>• eBooks are available for download immediately</li>
                <li>• Track your order in your dashboard</li>
              </ul>
            </div>

            <div className="flex gap-4 pt-4">
              <Button asChild className="flex-1">
                <Link href="/dashboard">
                  <Download className="h-4 w-4 mr-2" />
                  View Downloads
                </Link>
              </Button>

              <Button variant="outline" asChild className="flex-1 bg-transparent">
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
