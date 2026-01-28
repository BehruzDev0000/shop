import { useState } from "react";

function CreateProductModal({ open, categories, onClose, onConfirm }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [categoryId, setCategoryId] = useState(categories?.[0]?.id ?? 1);

  if (!open) return null;

  const submit = () => {
    onConfirm({
      name: name.trim(),
      price: Number(price),
      stock: Number(stock),
      image: image.trim() || "https://via.placeholder.com/300x300?text=Product",
      categoryId: Number(categoryId),
    });

    setName("");
    setPrice("");
    setStock("");
    setImage("");
    setCategoryId(categories?.[0]?.id ?? 1);
  };

  return (
    <ModalShell title="Create product" icon="bi-plus-lg" onClose={onClose}>
      <div className="grid gap-3">
        <Field label="Name" value={name} onChange={setName} />
        <Field label="Price" type="number" value={price} onChange={setPrice} />
        <Field label="Stock" type="number" value={stock} onChange={setStock} />
        <Field label="Image URL" value={image} onChange={setImage} placeholder="https://..." />

        <div>
          <label className="text-sm font-semibold text-gray-700">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-200"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <ModalActions onClose={onClose} onConfirm={submit} confirmText="Create" confirmClass="bg-blue-600 hover:bg-blue-700" />
    </ModalShell>
  );
}

export default CreateProductModal;

function ModalShell({ title, icon, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={onClose} role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />
      <div onClick={(e) => e.stopPropagation()} className="relative w-[clamp(320px,90vw,520px)] rounded-2xl bg-white shadow-2xl p-[clamp(16px,3vw,24px)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center">
              <i className={`bi ${icon} text-blue-600 text-[18px]`} />
            </div>
            <h3 className="text-[clamp(18px,2vw,20px)] font-semibold text-gray-900">{title}</h3>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full hover:bg-gray-100 transition flex items-center justify-center" aria-label="Close">
            <i className="bi bi-x-lg text-gray-600" />
          </button>
        </div>

        <div className="my-5 h-px bg-gray-200" />
        {children}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder }) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-200"
      />
    </div>
  );
}

function ModalActions({ onClose, onConfirm, confirmText, confirmClass }) {
  return (
    <>
      <div className="my-5 h-px bg-gray-200" />
      <div className="flex items-center justify-end gap-3">
        <button onClick={onClose} className="px-5 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition">
          Cancel
        </button>
        <button onClick={onConfirm} className={`px-5 py-2 rounded-xl text-white transition shadow-md ${confirmClass}`}>
          {confirmText}
        </button>
      </div>
    </>
  );
}
