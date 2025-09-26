import React from "react";
import { Product } from "../types";
import { formatCurrency } from "../utils/calculations";

interface ProductGridProps {
  products: Product[];
  selectedCategory: string;
  onAddToCart: (product: Product) => void;
  searchQuery: string;
}

export default function ProductGrid({
  products,
  selectedCategory,
  onAddToCart,
  searchQuery,
}: ProductGridProps) {
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "すべて" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && product.stock > 0;
  });

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredProducts.map((product) => (
        <div
          key={product.id}
          onClick={() => onAddToCart(product)}
          className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
        >
          <div className="aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
              {product.name}
            </h3>
            <div className="flex justify-between items-center">
              <p className="text-lg font-bold text-blue-600">
                {formatCurrency(product.price)}
              </p>
              <span className="text-xs text-gray-500">
                在庫x: {product.stock}
              </span>
            </div>
            <span className="inline-block mt-2 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              {product.category}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
