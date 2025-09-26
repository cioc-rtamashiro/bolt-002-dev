import React, { useState, useEffect } from "react";
import {
  Search,
  Menu,
  History,
  Store,
  X,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import {
  Product,
  CartItem,
  Receipt as ReceiptType,
  Transaction,
  PaymentMethod,
  User,
  AuthState,
} from "./types";
import { products as initialProducts, categories } from "./data/products";
import {
  calculateSubtotal,
  calculateTax,
  calculateTotal,
  generateReceiptId,
} from "./utils/calculations";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import PaymentModal from "./components/PaymentModal";
import Receipt from "./components/Receipt";
import TransactionHistory from "./components/TransactionHistory";
import Auth from "./components/Auth";

function App() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const [searchQuery, setSearchQuery] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentReceipt, setCurrentReceipt] = useState<ReceiptType | null>(
    null,
  );
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<"products" | "history">(
    "products",
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  });
  const [loginError, setLoginError] = useState<string>("");

  // ローカルストレージから認証状態を復元
  useEffect(() => {
    const savedAuth = localStorage.getItem("pos-auth");
    if (savedAuth) {
      try {
        const auth = JSON.parse(savedAuth);
        // セッションが24時間以内の場合のみ復元
        if (
          auth.loginTime &&
          new Date().getTime() - new Date(auth.loginTime).getTime() <
            24 * 60 * 60 * 1000
        ) {
          setAuthState({
            ...auth,
            loginTime: new Date(auth.loginTime),
            user: {
              ...auth.user,
              createdAt: new Date(auth.user.createdAt),
              lastLogin: auth.user.lastLogin
                ? new Date(auth.user.lastLogin)
                : undefined,
            },
          });
        } else {
          localStorage.removeItem("pos-auth");
        }
      } catch (error) {
        console.error("認証情報の復元に失敗:", error);
        localStorage.removeItem("pos-auth");
      }
    }
  }, []);

  // ローカルストレージから取引履歴を読み込み
  useEffect(() => {
    const savedTransactions = localStorage.getItem("pos-transactions");
    if (savedTransactions) {
      const parsed = JSON.parse(savedTransactions).map((t: Transaction) => ({
        ...t,
        timestamp: new Date(t.timestamp),
        receipt: {
          ...t.receipt,
          timestamp: new Date(t.receipt.timestamp),
        },
      }));
      setTransactions(parsed);
    }
  }, []);

  // 取引履歴をローカルストレージに保存
  useEffect(() => {
    localStorage.setItem("pos-transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.product.id === product.id,
      );
      if (existingItem) {
        if (existingItem.quantity >= product.stock) return prevItems;
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevItems, { product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId),
    );
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setShowPaymentModal(true);
  };

  const handlePayment = (
    paymentMethod: PaymentMethod,
    cashReceived?: number,
  ) => {
    const subtotal = calculateSubtotal(cartItems);
    const tax = calculateTax(subtotal);
    const total = calculateTotal(subtotal, tax);
    const change = cashReceived ? Math.max(0, cashReceived - total) : 0;

    const receipt: ReceiptType = {
      id: generateReceiptId(),
      items: [...cartItems],
      subtotal,
      tax,
      total,
      paymentMethod,
      timestamp: new Date(),
      cashReceived,
      change: paymentMethod === "cash" ? change : undefined,
    };

    // 在庫を更新
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        const cartItem = cartItems.find(
          (item) => item.product.id === product.id,
        );
        if (cartItem) {
          return { ...product, stock: product.stock - cartItem.quantity };
        }
        return product;
      }),
    );

    // 取引履歴に追加
    const transaction: Transaction = {
      id: receipt.id,
      receipt,
      timestamp: new Date(),
    };

    setTransactions((prev) => [transaction, ...prev]);
    setCurrentReceipt(receipt);
    setCartItems([]);
    setShowPaymentModal(false);
  };

  const handleViewReceipt = (transaction: Transaction) => {
    setCurrentReceipt(transaction.receipt);
  };

  const closeReceipt = () => {
    setCurrentReceipt(null);
  };

  const getTotalSales = () => {
    return transactions.reduce(
      (sum, transaction) => sum + transaction.receipt.total,
      0,
    );
  };

  // ログイン処理
  const handleLogin = (username: string, password: string) => {
    setLoginError("");

    // デモ用の認証ロジック（実際にはAPIと連携）
    const demoUsers: { [key: string]: { password: string; user: User } } = {
      admin: {
        password: "admin123",
        user: {
          id: "1",
          username: "admin",
          name: "管理者",
          role: "admin",
          email: "admin@pos.local",
          createdAt: new Date("2024-01-01"),
          lastLogin: new Date(),
        },
      },
      staff: {
        password: "staff123",
        user: {
          id: "2",
          username: "staff",
          name: "スタッフ",
          role: "staff",
          email: "staff@pos.local",
          createdAt: new Date("2024-01-01"),
          lastLogin: new Date(),
        },
      },
    };

    const userInfo = demoUsers[username];
    if (userInfo && userInfo.password === password) {
      const newAuthState = {
        user: userInfo.user,
        isAuthenticated: true,
        loginTime: new Date(),
      };
      setAuthState(newAuthState);
      localStorage.setItem("pos-auth", JSON.stringify(newAuthState));
      setLoginError("");
    } else {
      setLoginError("ユーザー名またはパスワードが正しくありません");
    }
  };

  // ログアウト処理
  const handleLogout = () => {
    setAuthState({
      user: null,
      isAuthenticated: false,
    });
    localStorage.removeItem("pos-auth");
    setCartItems([]);
    setSearchQuery("");
    setSelectedCategory("すべて");
  };

  // 未認証の場合はログイン画面を表示
  if (!authState.isAuthenticated) {
    return <Auth onLogin={handleLogin} error={loginError} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* モバイル用サイドバーオーバーレイ */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* サイドバー */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl transform transition-transform lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-900 text-white">
          <div className="flex items-center gap-3">
            <Store className="h-8 w-8" />
            <div>
              <h1 className="text-xl font-bold">POS System</h1>
              <p className="text-gray-300 text-sm">カフェレジ</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 hover:bg-gray-800 rounded"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* ユーザー情報表示 */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gray-200 rounded-full p-2">
                <UserIcon className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {authState.user?.name}
                </p>
                <p className="text-xs text-gray-500">
                  {authState.user?.role === "admin" ? "管理者" : "スタッフ"}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="h-4 w-4" />
              ログアウト
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-600 text-sm font-medium">本日の売上</p>
              <p className="text-2xl font-bold text-blue-700">
                ¥{getTotalSales().toLocaleString()}
              </p>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <button
              onClick={() => {
                setActiveTab("products");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === "products"
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Store className="h-5 w-5" />
              商品一覧
            </button>
            <button
              onClick={() => {
                setActiveTab("history");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === "history"
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <History className="h-5 w-5" />
              取引履歴 ({transactions.length})
            </button>
          </div>

          <div className="space-y-4">
            <Cart
              items={cartItems}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeFromCart}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="lg:ml-80">
        <div className="p-4 lg:p-8">
          {/* ヘッダー */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {activeTab === "products" ? "商品選択" : "取引履歴"}
                </h1>
                <p className="text-gray-600">
                  {activeTab === "products"
                    ? "販売する商品を選択してください"
                    : "過去の取引を確認できます"}
                </p>
              </div>
            </div>
          </div>

          {activeTab === "products" ? (
            <>
              {/* 検索・フィルタ */}
              <div className="mb-8 space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="商品を検索..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* 商品グリッド */}
              <ProductGrid
                products={products}
                selectedCategory={selectedCategory}
                onAddToCart={addToCart}
                searchQuery={searchQuery}
              />
            </>
          ) : (
            <TransactionHistory
              transactions={transactions}
              onViewReceipt={handleViewReceipt}
            />
          )}
        </div>
      </div>

      {/* モーダル */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        total={calculateTotal(
          calculateSubtotal(cartItems),
          calculateTax(calculateSubtotal(cartItems)),
        )}
        onPayment={handlePayment}
      />

      <Receipt receipt={currentReceipt} onClose={closeReceipt} />
    </div>
  );
}

export default App;
