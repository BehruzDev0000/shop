function ProductSearch({ value, onChange }) {
  return (
    <div className="relative w-full">
      <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-blue-200"
      />
    </div>
  );
}

export default ProductSearch;
