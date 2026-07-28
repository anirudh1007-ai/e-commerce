import ProductCard from './ProductCard';

export default function ProductGrid({ products }) {
  if (!products.length) return <p className="rounded-lg bg-white p-8 text-center text-gray-500">No products found.</p>;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

