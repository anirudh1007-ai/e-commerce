import { Link } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import { useCartStore } from '../store/cartStore';

export default function Cart() {
  const items = useCartStore((state) => state.items);
  if (!items.length) {
    return <div className="card p-8 text-center"><h1 className="text-2xl font-bold">Your cart is empty.</h1><Link className="btn mt-4" to="/products">Browse products</Link></div>;
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">{items.map((item) => <CartItem key={item.id} item={item} />)}</div>
      <CartSummary />
    </div>
  );
}

