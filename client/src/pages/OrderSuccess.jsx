import { Link, useLocation } from 'react-router-dom';

export default function OrderSuccess() {
  const order = useLocation().state?.order;
  return (
    <div className="card mx-auto max-w-xl p-8 text-center">
      <div className="mb-3 text-5xl">✅</div>
      <h1 className="text-3xl font-black">Order placed!</h1>
      {order && <p className="mt-2 text-gray-500">Your order ID is #{order.id}.</p>}
      <Link className="btn mt-6" to="/orders">View my orders</Link>
    </div>
  );
}

