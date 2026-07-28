import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCartStore } from '../../store/cartStore';

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  return (
    <article className="card overflow-hidden">
      <Link to={`/products/${product.id}`}>
        <img className="h-48 w-full object-cover" src={product.image_url || 'https://placehold.co/600x400?text=Product'} alt={product.name} />
      </Link>
      <div className="space-y-3 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">{product.category_name || 'General'}</p>
          <Link to={`/products/${product.id}`} className="text-lg font-bold hover:text-accent">{product.name}</Link>
        </div>
        <p className="line-clamp-2 text-sm text-gray-500">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold">₹{Number(product.price).toFixed(2)}</span>
          <button className="btn py-1.5 text-sm" disabled={!product.stock} onClick={() => { addItem(product); toast.success('Added to cart'); }}>
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

