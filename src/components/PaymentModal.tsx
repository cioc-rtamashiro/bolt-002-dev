import React, { useState } from "react";
import { X, CreditCard, Banknote, Smartphone, DollarSign } from "lucide-react";
import { PaymentMethod } from "../types";
import { formatCurrency } from "../utils/calculations";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onPayment: (method: PaymentMethod, cashReceived?: number) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  total,
  onPayment,
}: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("cash");
  const [cashReceived, setCashReceived] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const paymentMethods = [
    {
      id: "cash" as PaymentMethod,
      name: "現金",
      icon: Banknote,
      color: "bg-green-600",
    },
    {
      id: "credit" as PaymentMethod,
      name: "クレジットカード",
      icon: CreditCard,
      color: "bg-blue-600",
    },
    {
      id: "debit" as PaymentMethod,
      name: "デビットカード",
      icon: DollarSign,
      color: "bg-purple-600",
    },
    {
      id: "mobile" as PaymentMethod,
      name: "モバイル決済",
      icon: Smartphone,
      color: "bg-orange-600",
    },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);

    // 支払い処理をシミュレート
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const cashAmount =
      selectedMethod === "cash" ? parseFloat(cashReceived) || total : undefined;
    onPayment(selectedMethod, cashAmount);

    setIsProcessing(false);
    setCashReceived("");
  };

  const cashAmount = parseFloat(cashReceived) || 0;
  const change =
    selectedMethod === "cash" ? Math.max(0, cashAmount - total) : 0;
  const canPay = selectedMethod !== "cash" || cashAmount >= total;

  const quickCashAmounts = [
    Math.ceil(total / 1000) * 1000,
    Math.ceil(total / 1000) * 1000 + 1000,
    10000,
    5000,
  ].filter(
    (amount, index, arr) => amount >= total && arr.indexOf(amount) === index,
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">お支払い</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <div className="text-center">
            <p className="text-gray-600 mb-1">お支払い金額</p>
            <p className="text-3xl font-bold text-blue-600">
              {formatCurrency(total)}
            </p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">支払い方法を選択</h3>
          <div className="grid grid-cols-2 gap-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    selectedMethod === method.id
                      ? `${method.color} text-white border-transparent`
                      : "border-gray-200 hover:border-gray-300 text-gray-700"
                  }`}
                >
                  <Icon className="h-6 w-6 mx-auto mb-2" />
                  <p className="text-sm font-medium">{method.name}</p>
                </button>
              );
            })}
          </div>
        </div>

        {selectedMethod === "cash" && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              お預かり金額
            </label>
            <input
              type="number"
              value={cashReceived}
              onChange={(e) => setCashReceived(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-lg text-xl text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={formatCurrency(total)}
              min={total}
            />

            <div className="grid grid-cols-2 gap-2 mt-3">
              {quickCashAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setCashReceived(amount.toString())}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                >
                  {formatCurrency(amount)}
                </button>
              ))}
            </div>

            {change > 0 && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-green-700 font-medium">おつり:</span>
                  <span className="text-xl font-bold text-green-600">
                    {formatCurrency(change)}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        <button
          onClick={handlePayment}
          disabled={!canPay || isProcessing}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
            canPay && !isProcessing
              ? "bg-green-600 text-white hover:bg-green-700 active:scale-95"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              処理中...
            </div>
          ) : selectedMethod === "cash" ? (
            `${formatCurrency(total)} で決済`
          ) : (
            `${formatCurrency(total)} で決済`
          )}
        </button>
      </div>
    </div>
  );
}
