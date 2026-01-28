function DeleteModal({ open, title = "Delete product?", text = "This action can’t be undone.", onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[clamp(320px,90vw,520px)] rounded-2xl bg-white shadow-2xl p-[clamp(16px,3vw,24px)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center">
              <i className="bi bi-exclamation-triangle-fill text-red-600 text-[18px]" />
            </div>

            <div>
              <h3 className="text-[clamp(18px,2vw,20px)] font-semibold text-gray-900">{title}</h3>
              <p className="mt-1 text-[14px] text-gray-600">{text}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-gray-100 transition flex items-center justify-center"
            aria-label="Close"
            title="Close"
          >
            <i className="bi bi-x-lg text-gray-600" />
          </button>
        </div>

        <div className="my-5 h-px bg-gray-200" />

        <div className="flex items-center justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>

          <button onClick={onConfirm} className="px-5 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition shadow-md">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
