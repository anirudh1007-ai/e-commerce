import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Spinner from '../components/common/Spinner';
import { useCartStore } from '../store/cartStore';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
  }, [id]);

  if (!product) return <Spinner />;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <img className="card h-96 w-full object-cover" src={product.image_url || 'https://placehold.co/800x600'} alt={product.name} />
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase text-accent">{product.category_name}</p>
        <h1 className="text-4xl font-black">{product.name}</h1>
        <p className="text-3xl font-bold">₹{Number(product.price).toFixed(2)}</p>
        <p className="text-gray-600">{product.description}</p>
        <p className="text-sm text-gray-500">{product.stock} in stock</p>
        <button className="btn" disabled={!product.stock} onClick={() => { addItem(product); toast.success('Added to cart'); }}>Add to cart</button>
      </div>
    </div>
  );
}

