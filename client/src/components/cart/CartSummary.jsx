import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';

export default function CartSummary() {
  const totalItems = useCartStore((state) => state.totalItems());
  const totalPrice = useCartStore((state) => state.totalPrice());
  return (
    <aside className="card h-fit p-5">
      <h2 className="mb-4 text-xl font-bold">Order Summary</h2>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between"><span>Items</span><span>{totalItems}</span></div>
        <div className="flex justify-between text-lg font-bold"><span>Total</span><span>₹{totalPrice.toFixed(2)}</span></div>
      </div>
      <Link className="btn mt-5 w-full" to="/checkout">Checkout</Link>
    </aside>
  );
}

