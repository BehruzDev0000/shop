function ProductsOptionItem({ text, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-6 py-2 rounded-full text-sm font-semibold
        transition-all duration-300 border
        ${
          active
            ? "bg-blue-500 text-white border-blue-500 shadow-md"
            : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
        }
      `}
    >
      {text}
    </button>
  );
}

export default ProductsOptionItem;
