"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from 'lucide-react'
import { ProductFormDialog } from "./product-form-dialog"

interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: "Active" | "Draft" | "Archived"
  description?: string
}

interface ProductTableProps {
  products: Product[]
  onUpdateProduct: (product: Product) => void
  onDeleteProduct: (id: string) => void
}

export function ProductTable({ products, onUpdateProduct, onDeleteProduct }: ProductTableProps) {
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined)

  const handleEditClick = (product: Product) => {
    setEditingProduct(product)
  }

  const handleSaveProduct = (updatedProduct: Product) => {
    onUpdateProduct(updatedProduct)
    setEditingProduct(undefined) // Close the dialog
  }

  return (
    <div className="border rounded-lg w-full overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nama Produk</TableHead>
            <TableHead>Kategori</TableHead>
            <TableHead>Harga</TableHead>
            <TableHead>Stok</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">{product.name}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>${product.price.toFixed(2)}</TableCell>
              <TableCell>{product.stock}</TableCell>
              <TableCell>
                <Badge variant={product.status === "Active" ? "default" : "outline"}>
                  {product.status === "Active" ? "Aktif" : product.status === "Draft" ? "Draf" : "Diarsipkan"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => handleEditClick(product)}>Edit</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDeleteProduct(product.id)}>Hapus</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Dialog for editing product */}
      {editingProduct && (
        <ProductFormDialog product={editingProduct} onSave={handleSaveProduct}>
          {/* This button is hidden, as the dialog is controlled by state */}
          <Button className="hidden">Edit</Button>
        </ProductFormDialog>
      )}
    </div>
  )
}
