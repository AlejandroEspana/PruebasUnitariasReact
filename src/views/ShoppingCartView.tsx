import ShoppingCart from "../components/ShoppingCart";

export default function ShoppingCartView() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-lg w-full">
        <ShoppingCart />
      </div>
    </div>
  );
}
