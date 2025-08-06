"use client"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function BookForm({ initialData, onSave, onCancel, loading }: {
  initialData?: any,
  onSave: (data: any) => void,
  onCancel: () => void,
  loading: boolean
}) {
  const [form, setForm] = useState(initialData || {
    title: "",
    author: "",
    price: "",
    category: "",
    image: "",
    releaseStatus: "available"
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ ...form, price: parseFloat(form.price) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
      <Input name="author" value={form.author} onChange={handleChange} placeholder="Author" required />
      <Input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" required />
      <Input name="category" value={form.category} onChange={handleChange} placeholder="Category" required />
      <Input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />
      <select name="releaseStatus" value={form.releaseStatus} onChange={handleChange} className="border px-2 py-1 rounded w-full">
        <option value="available">Available</option>
        <option value="coming-soon">Coming Soon</option>
      </select>
      <div className="flex gap-2">
        <Button type="submit" disabled={loading} className="bg-blue-600 text-white">{loading ? "Saving..." : "Save"}</Button>
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}
