import { useState } from "react";

function UpdateProductModal({ open, product, onClose, onConfirm }) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  if (open && product) {
    if (name !== product.name) setName(product.name);
    if (price !== product.price) setPrice(product.price);
    if (stock !== product.stock) setStock(product.stock);
  }

  if (!open || !product) return null;

  const submit = () => {
    onConfirm({
      ...product,
      name: name.trim(),
      price: Number(price),
      stock: Number(stock),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[clamp(320px,90vw,520px)] rounded-2xl bg-white shadow-2xl p-[clamp(16px,3vw,24px)]"
      >
        <h3 className="text-xl font-semibold mb-4">Update product</h3>

        <div className="grid gap-3">
          <Field label="Name" value={name} onChange={setName} />
          <Field label="Price" type="number" value={price} onChange={setPrice} />
          <Field label="Stock" type="number" value={stock} onChange={setStock} />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            className="px-5 py-2 rounded-xl bg-blue-600 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateProductModal;

function Field({ label, value, onChange, type = "text", placeholder }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[13px] font-semibold text-gray-700">
        {label}
      </label>

      <div className="relative">
        <input
          type={type}
          value={value}
          placeholder={placeholder || `Enter ${label.toLowerCase()}...`}
          onChange={(e) => onChange(e.target.value)}
          className="
            w-full px-4 py-3 rounded-xl
            border border-gray-200 bg-white
            shadow-sm
            text-gray-800 placeholder:text-gray-400
            outline-none
            transition
            focus:border-blue-500 focus:ring-4 focus:ring-blue-100
            hover:border-gray-300
          "
        />
      </div>
    </div>
  );
}

