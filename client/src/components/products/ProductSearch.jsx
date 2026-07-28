export default function ProductSearch({ filters, setFilters, categories }) {
  return (
    <div className="card mb-6 grid gap-3 p-4 md:grid-cols-4">
      <input className="input md:col-span-2" placeholder="Search products..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })} />
      <select className="input" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 1 })}>
        <option value="">All categories</option>
        {categories.map((category) => <option key={category.id} value={category.name}>{category.name}</option>)}
      </select>
      <select className="input" value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
        <option value="newest">Newest</option>
        <option value="price_asc">Price: low to high</option>
        <option value="price_desc">Price: high to low</option>
      </select>
    </div>
  );
}

