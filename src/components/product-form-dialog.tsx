"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: "Active" | "Draft" | "Archived"
  description?: string
}

interface ProductFormDialogProps {
  product?: Product // Optional: if provided, it's an edit operation
  onSave: (product: Product) => void
  children: React.ReactNode // To allow a button or other trigger
}

export function ProductFormDialog({ product, onSave, children }: ProductFormDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState<Product>(
    product || {
      id: "",
      name: "",
      category: "",
      price: 0,
      stock: 0,
      status: "Draft",
      description: "",
    }
  )

  useEffect(() => {
    if (product) {
      setFormData(product)
    } else {
      // Reset form when dialog is opened for new product
      setFormData({
        id: "",
        name: "",
        category: "",
        price: 0,
        stock: 0,
        status: "Draft",
        description: "",
      })
    }
  }, [product, isOpen]) // Reset when product prop changes or dialog opens/closes

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: id === "price" || id === "stock" ? Number(value) : value,
    }))
  }

  const handleSelectChange = (id: keyof Product, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const handleSubmit = () => {
    // In a real app, you'd generate a unique ID for new products
    const productToSave = product ? formData : { ...formData, id: `prod_${Date.now()}` }
    onSave(productToSave)
    setIsOpen(false) // Close dialog after saving
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Produk" : "Tambah Produk Baru"}</DialogTitle>
          <DialogDescription>
            {product ? "Buat perubahan pada produk Anda di sini." : "Tambahkan detail produk baru Anda di sini."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nama
            </Label>
            <Input id="name" value={formData.name} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Kategori
            </Label>
            <Input id="category" value={formData.category} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right">
              Harga
            </Label>
            <Input id="price" type="number" value={formData.price} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="stock" className="text-right">
              Stok
            </Label>
            <Input id="stock" type="number" value={formData.stock} onChange={handleChange} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              Status
            </Label>
            <Select
              value={formData.status}
              onValueChange={(value) => handleSelectChange("status", value as Product["status"])}
            >
              <SelectTrigger id="status" className="col-span-3">
                <SelectValue placeholder="Pilih Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Aktif</SelectItem>
                <SelectItem value="Draft">Draf</SelectItem>
                <SelectItem value="Archived">Diarsipkan</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Deskripsi
            </Label>
            <Textarea id="description" value={formData.description} onChange={handleChange} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>
            Simpan Perubahan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
