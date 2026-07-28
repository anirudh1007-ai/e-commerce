import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

export default function ProductForm({ categories, initialProduct, onSubmit, onCancel }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: initialProduct || { name: '', description: '', price: '', stock: '', image_url: '', category_id: '' },
  });

  useEffect(() => {
    reset(initialProduct || { name: '', description: '', price: '', stock: '', image_url: '', category_id: '' });
  }, [initialProduct, reset]);

  return (
    <form className="card grid gap-3 p-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
      <input className="input" placeholder="Name" {...register('name', { required: true })} />
      <input className="input" type="number" step="0.01" placeholder="Price" {...register('price', { required: true })} />
      <input className="input" type="number" placeholder="Stock" {...register('stock', { required: true })} />
      <select className="input" {...register('category_id')}>
        <option value="">No category</option>
        {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
      </select>
      <input className="input md:col-span-2" placeholder="Image URL" {...register('image_url')} />
      <textarea className="input md:col-span-2" placeholder="Description" rows="3" {...register('description')} />
      <div className="flex gap-2 md:col-span-2">
        <button className="btn" type="submit">{initialProduct ? 'Update' : 'Create'} product</button>
        {onCancel && <button className="btn-outline" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

