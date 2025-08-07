"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ProductTable } from "@/components/product-table"
import { ProductFormDialog } from "@/components/product-form-dialog"

interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: "Active" | "Draft" | "Archived"
  description?: string
}

const initialProducts: Product[] = [
  {
    id: "prod_001",
    name: "Kemeja Katun Premium",
    category: "Pakaian",
    price: 150000,
    stock: 50,
    status: "Active",
    description: "Kemeja katun lembut dengan desain modern.",
  },
  {
    id: "prod_002",
    name: "Celana Jeans Slim Fit",
    category: "Pakaian",
    price: 220000,
    stock: 30,
    status: "Active",
    description: "Celana jeans nyaman dengan potongan slim fit.",
  },
  {
    id: "prod_003",
    name: "Sepatu Lari Ultraboost",
    category: "Sepatu",
    price: 800000,
    stock: 15,
    status: "Draft",
    description: "Sepatu lari ringan untuk performa maksimal.",
  },
  {
    id: "prod_004",
    name: "Tas Ransel Serbaguna",
    category: "Aksesoris",
    price: 180000,
    stock: 25,
    status: "Active",
    description: "Tas ransel dengan banyak kompartemen, cocok untuk sehari-hari.",
  },
  {
    id: "prod_005",
    name: "Headphone Nirkabel",
    category: "Elektronik",
    price: 500000,
    stock: 10,
    status: "Archived",
    description: "Headphone dengan kualitas suara superior dan konektivitas nirkabel.",
  },
]

export default function ProductManagementPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts)

  const handleAddProduct = (newProduct: Product) => {
    // In a real application, you would send this to your backend
    console.log("Menambahkan produk baru:", newProduct)
    setProducts((prev) => [...prev, newProduct])
  }

  const handleUpdateProduct = (updatedProduct: Product) => {
    // In a real application, you would send this update to your backend
    console.log("Memperbarui produk:", updatedProduct)
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    )
  }

  const handleDeleteProduct = (id: string) => {
    // In a real application, you would send this delete request to your backend
    console.log("Menghapus produk dengan ID:", id)
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Manajemen Produk</h1>
        <ProductFormDialog onSave={handleAddProduct}>
          <Button>Tambah Produk Baru</Button>
        </ProductFormDialog>
      </div>
      <ProductTable
        products={products}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    </div>
  )
}
