import { Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCartStore();
  return (
    <div className="card flex gap-4 p-4">
      <img className="h-24 w-24 rounded-lg object-cover" src={item.image_url || 'https://placehold.co/200'} alt={item.name} />
      <div className="flex-1">
        <h3 className="font-bold">{item.name}</h3>
        <p className="text-sm text-gray-500">₹{Number(item.price).toFixed(2)}</p>
        <input className="input mt-3 w-24" type="number" min="1" value={item.quantity} onChange={(e) => updateQty(item.id, Number(e.target.value))} />
      </div>
      <button className="text-red-600" onClick={() => removeItem(item.id)} aria-label="Remove">
        <Trash2 />
      </button>
    </div>
  );
}

