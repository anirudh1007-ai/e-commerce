import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import ProductForm from '../../components/admin/ProductForm';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const [{ data: productData }, { data: categoryData }] = await Promise.all([
      api.get('/products', { params: { limit: 100 } }),
      api.get('/products/categories'),
    ]);
    setProducts(productData.products);
    setCategories(categoryData);
  }

  useEffect(() => { load(); }, []);

  async function save(values) {
    const payload = { ...values, price: Number(values.price), stock: Number(values.stock), category_id: values.category_id ? Number(values.category_id) : null };
    if (editing) await api.put(`/products/${editing.id}`, payload);
    else await api.post('/products', payload);
    toast.success(`Product ${editing ? 'updated' : 'created'}`);
    setEditing(null);
    load();
  }

  async function remove(id) {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    toast.success('Product deleted');
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Manage Products</h1>
      <ProductForm categories={categories} initialProduct={editing} onSubmit={save} onCancel={() => setEditing(null)} />
      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50"><tr><th className="p-3">Name</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3">Actions</th></tr></thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="p-3 font-semibold">{product.name}</td>
                <td className="p-3">₹{Number(product.price).toFixed(2)}</td>
                <td className="p-3">{product.stock}</td>
                <td className="flex gap-2 p-3">
                  <button className="btn-outline py-1" onClick={() => setEditing(product)}>Edit</button>
                  <button className="btn-outline py-1 text-red-600" onClick={() => remove(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

