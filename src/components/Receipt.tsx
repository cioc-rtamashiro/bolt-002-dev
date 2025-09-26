import React from "react";
import { X, Printer, Download } from "lucide-react";
import { Receipt as ReceiptType } from "../types";
import { formatCurrency } from "../utils/calculations";

interface ReceiptProps {
  receipt: ReceiptType | null;
  onClose: () => void;
}

export default function Receipt({ receipt, onClose }: ReceiptProps) {
  if (!receipt) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // 実際のアプリケーションではPDFを生成
    const content = generateReceiptText(receipt);
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `receipt-${receipt.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const generateReceiptText = (receipt: ReceiptType): string => {
    let text = "================================\n";
    text += "           レシート\n";
    text += "================================\n\n";
    text += `取引ID: ${receipt.id}\n`;
    text += `日時: ${receipt.timestamp.toLocaleString("ja-JP")}\n\n`;

    receipt.items.forEach((item) => {
      text += `${item.product.name}\n`;
      text += `  ${formatCurrency(item.product.price)} × ${item.quantity} = ${formatCurrency(item.product.price * item.quantity)}\n\n`;
    });

    text += "--------------------------------\n";
    text += `小計: ${formatCurrency(receipt.subtotal)}\n`;
    text += `消費税: ${formatCurrency(receipt.tax)}\n`;
    text += `合計: ${formatCurrency(receipt.total)}\n\n`;

    text += `支払い方法: ${getPaymentMethodName(receipt.paymentMethod)}\n`;

    if (receipt.cashReceived && receipt.change !== undefined) {
      text += `お預かり: ${formatCurrency(receipt.cashReceived)}\n`;
      text += `おつり: ${formatCurrency(receipt.change)}\n`;
    }

    text += "\n================================\n";
    text += "    ご利用ありがとうございました\n";
    text += "================================";

    return text;
  };

  const getPaymentMethodName = (method: string): string => {
    const names = {
      cash: "現金",
      credit: "クレジットカード",
      debit: "デビットカード",
      mobile: "モバイル決済",
    };
    return names[method as keyof typeof names] || method;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">レシート</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="receipt-content bg-white border border-gray-300 p-6 rounded-lg font-mono text-sm">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold">CAFE RECEIPT</h3>
            <p className="text-gray-600">===================</p>
          </div>

          <div className="mb-4">
            <p className="text-gray-600">取引ID: {receipt.id}</p>
            <p className="text-gray-600">
              日時: {receipt.timestamp.toLocaleString("ja-JP")}
            </p>
          </div>

          <div className="border-t border-b border-gray-300 py-4 mb-4">
            {receipt.items.map((item, index) => (
              <div key={index} className="mb-3">
                <div className="flex justify-between">
                  <span className="font-semibold">{item.product.name}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>
                    {formatCurrency(item.product.price)} × {item.quantity}
                  </span>
                  <span className="font-semibold">
                    {formatCurrency(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1 mb-4">
            <div className="flex justify-between">
              <span>小計:</span>
              <span>{formatCurrency(receipt.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>消費税 (10%):</span>
              <span>{formatCurrency(receipt.tax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t border-gray-300 pt-2">
              <span>合計:</span>
              <span>{formatCurrency(receipt.total)}</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <span>支払い方法:</span>
              <span>{getPaymentMethodName(receipt.paymentMethod)}</span>
            </div>
            {receipt.cashReceived && (
              <>
                <div className="flex justify-between">
                  <span>お預かり:</span>
                  <span>{formatCurrency(receipt.cashReceived)}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>おつり:</span>
                  <span>{formatCurrency(receipt.change || 0)}</span>
                </div>
              </>
            )}
          </div>

          <div className="text-center border-t border-gray-300 pt-4">
            <p className="text-gray-600">ご利用ありがとうございました</p>
            <p className="text-gray-600">===================</p>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            <Printer className="h-5 w-5" />
            印刷
          </button>
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-600 text-white py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
          >
            <Download className="h-5 w-5" />
            ダウンロード
          </button>
        </div>
      </div>
    </div>
  );
}
