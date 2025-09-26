import React from "react";
import { Clock, Eye } from "lucide-react";
import { Transaction } from "../types";
import { formatCurrency } from "../utils/calculations";

interface TransactionHistoryProps {
  transactions: Transaction[];
  onViewReceipt: (transaction: Transaction) => void;
}

export default function TransactionHistory({
  transactions,
  onViewReceipt,
}: TransactionHistoryProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-gray-50 rounded-xl p-8 text-center">
        <Clock className="mx-auto h-16 w-16 text-gray-400 mb-4" />
        <p className="text-gray-600 text-lg">取引履歴がありません</p>
        <p className="text-gray-500 text-sm mt-2">最初の取引を行ってください</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Clock className="h-5 w-5" />
          取引履歴
        </h2>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  取引ID: {transaction.receipt.id}
                </p>
                <p className="text-gray-600 text-sm">
                  {transaction.timestamp.toLocaleString("ja-JP")}
                </p>
                <p className="text-gray-600 text-sm">
                  {transaction.receipt.items.length}品目
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-blue-600">
                  {formatCurrency(transaction.receipt.total)}
                </p>
                <button
                  onClick={() => onViewReceipt(transaction)}
                  className="mt-2 flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm"
                >
                  <Eye className="h-4 w-4" />
                  レシート表示
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
