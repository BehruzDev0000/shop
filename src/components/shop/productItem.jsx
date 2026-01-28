function ProductItem({ product, onDelete, onUpdate }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-4 w-[220px] flex flex-col">
      <div className="overflow-hidden rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[150px] object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="mt-3 flex-1">
        <h3 className="text-[16px] font-semibold text-gray-800">{product.name}</h3>

        <div className="flex justify-between items-center mt-3">
          <span className="text-[18px] font-bold text-green-600">${product.price}</span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onUpdate(product)}
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition"
              title="Update"
            >
              <i className="bi bi-pencil-square text-gray-700 text-[16px]" />
            </button>

            <button
              onClick={() => onDelete(product.id)}
              className="w-9 h-9 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition"
              title="Delete"
            >
              <i className="bi bi-trash-fill text-red-600 text-[16px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
