import { Product } from "../types";

export const products: Product[] = [
  {
    id: "1",
    name: "コーヒー（HOT）",
    price: 300,
    category: "飲み物",
    image:
      "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 50,
  },
  {
    id: "2",
    name: "サンドイッチ",
    price: 450,
    category: "食べ物",
    image:
      "https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 25,
  },
  {
    id: "3",
    name: "アイスティー",
    price: 280,
    category: "飲み物",
    image:
      "https://images.pexels.com/photos/1869598/pexels-photo-1869598.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 30,
  },
  {
    id: "4",
    name: "チョコケーキ",
    price: 520,
    category: "デザート",
    image:
      "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 15,
  },
  {
    id: "5",
    name: "フルーツジュース",
    price: 350,
    category: "飲み物",
    image:
      "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 40,
  },
  {
    id: "6",
    name: "パスタ",
    price: 680,
    category: "食べ物",
    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 20,
  },
  {
    id: "7",
    name: "カプチーノ",
    price: 380,
    category: "飲み物",
    image:
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 35,
  },
  {
    id: "8",
    name: "サラダ",
    price: 420,
    category: "食べ物",
    image:
      "https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=400",
    stock: 18,
  },
];

export const categories = ["すべて", "飲み物", "食べ物", "デザート"];
