import React from "react";
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { CartItem } from "../types";
import {
  formatCurrency,
  calculateSubtotal,
  calculateTax,
  calculateTotal,
} from "../utils/calculations";

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, newQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export default function Cart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartProps) {
  const subtotal = calculateSubtotal(items);
  const tax = calculateTax(subtotal);
  const total = calculateTotal(subtotal, tax);

  if (items.length === 0) {
    return (
      <div className="bg-gray-50 rounded-xl p-8 text-center">
        <ShoppingCart className="mx-auto h-16 w-16 text-gray-400 mb-4" />
        <p className="text-gray-600 text-lg">カートが空です</p>
        <p className="text-gray-500 text-sm mt-2">商品を選択してください</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <ShoppingCart className="h-5 w-5" />
          注文内容 ({items.length})
        </h2>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start gap-3">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  {item.product.name}
                </h3>
                <p className="text-blue-600 font-bold">
                  {formatCurrency(item.product.price)}
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center bg-gray-100 rounded-lg">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="p-2 hover:bg-gray-200 rounded-l-lg transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="p-2 hover:bg-gray-200 rounded-r-lg transition-colors"
                      disabled={item.quantity >= item.product.stock}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">
                  {formatCurrency(item.product.price * item.quantity)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-gray-50 rounded-b-xl">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-gray-600">
            <span>小計:</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>消費税 (10%):</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold text-gray-900 border-t border-gray-200 pt-2">
            <span>合計:</span>
            <span className="text-blue-600">{formatCurrency(total)}</span>
          </div>
        </div>

        <button
          onClick={onCheckout}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 active:scale-95 transition-all duration-150"
        >
          お会計に進む
        </button>
      </div>
    </div>
  );
}
