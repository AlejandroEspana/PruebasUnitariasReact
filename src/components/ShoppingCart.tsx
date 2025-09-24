import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

const PRODUCTS: Product[] = [
  { id: 1, name: "Manzana", price: 2 },
  { id: 2, name: "Banana", price: 1 },
  { id: 3, name: "Naranja", price: 3 },
];

export default function ShoppingCart() {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  // ✅ Elimina solo la PRIMERA coincidencia
  const removeFromCart = (id: number) => {
    const index = cart.findIndex((p) => p.id === id);
    if (index !== -1) {
      setCart(cart.filter((_, i) => i !== index));
    }
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Carrito de Compras</h1>

      <h2 className="text-lg font-semibold mb-2">Productos</h2>
      <ul className="space-y-2 mb-4">
        {PRODUCTS.map((product) => (
          <li key={product.id} className="flex items-center justify-between">
            <span>
              {product.name} - ${product.price}
            </span>
            <button
              onClick={() => addToCart(product)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
            >
              Agregar al carrito
            </button>
          </li>
        ))}
      </ul>

      <h2 className="text-lg font-semibold mb-2">Carrito</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">El carrito está vacío</p>
      ) : (
        <ul className="space-y-2">
          {cart.map((item, index) => (
            <li key={index} className="flex items-center justify-between">
              <span>
                {item.name} - ${item.price}
              </span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 font-bold">Total: ${total}</div>
    </div>
  );
}
