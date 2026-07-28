import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useCartStore } from '../store/cartStore';

export default function Checkout() {
  const { register, handleSubmit } = useForm();
  const { items, totalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();

  async function onSubmit(data) {
    const payload = {
      shipping_address: data.shipping_address,
      items: items.map((item) => ({ product_id: item.id, quantity: item.quantity })),
    };
    const { data: order } = await api.post('/orders', payload);
    clearCart();
    toast.success(`Order #${order.id} placed`);
    navigate('/order-success', { state: { order } });
  }

  return (
    <form className="mx-auto max-w-2xl space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-3xl font-black">Checkout</h1>
      <textarea className="input" rows="5" placeholder="Shipping address" {...register('shipping_address', { required: true, minLength: 10 })} />
      <div className="card flex items-center justify-between p-4">
        <span className="font-semibold">Total</span>
        <span className="text-xl font-bold">₹{totalPrice().toFixed(2)}</span>
      </div>
      <button className="btn w-full" disabled={!items.length}>Place order</button>
    </form>
  );
}

