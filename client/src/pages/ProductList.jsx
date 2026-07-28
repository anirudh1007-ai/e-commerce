import { useEffect, useState } from 'react';
import api from '../api/axios';
import Spinner from '../components/common/Spinner';
import ProductGrid from '../components/products/ProductGrid';
import ProductSearch from '../components/products/ProductSearch';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', category: '', sort: 'newest', page: 1 });

  useEffect(() => {
    api.get('/products/categories').then(({ data }) => setCategories(data));
  }, []);

  useEffect(() => {
    setLoading(true);
    api.get('/products', { params: filters })
      .then(({ data }) => setProducts(data.products))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-black">Products</h1>
        <p className="text-gray-500">Search, filter, and sort the product catalog.</p>
      </div>
      <ProductSearch filters={filters} setFilters={setFilters} categories={categories} />
      {loading ? <Spinner /> : <ProductGrid products={products} />}
    </>
  );
}

