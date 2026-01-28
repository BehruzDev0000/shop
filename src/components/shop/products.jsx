import { useState } from "react";
import ProductItem from "./productItem";
import ProductsOption from "./productsOption";
import ProductSearch from "./search";

import DeleteModal from "./modals/delete";
import CreateProductModal from "./modals/create";
import UpdateProductModal from "./modals/update";

function Products({ initialProducts, categories }) {
  const [list, setList] = useState(initialProducts);

  const [activeCategory, setActiveCategory] = useState(0);
  const [query, setQuery] = useState("");

  const [openDelete, setOpenDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [openCreate, setOpenCreate] = useState(false);

  const [openUpdate, setOpenUpdate] = useState(false);
  const [editing, setEditing] = useState(null);

  let view = list;

  if (activeCategory !== 0) {
    view = view.filter((product) => product.categoryId === activeCategory);
  }

  const searchText = query.trim().toLowerCase();
  if (searchText) {
    view = view.filter((product) => product.name.toLowerCase().includes(searchText));
  }

  const askDelete = (id) => {
    setDeleteId(id);
    setOpenDelete(true);
  };

  const confirmDelete = () => {
    setList((prev) => {
      const index = prev.findIndex((p) => p.id === deleteId);
      if (index === -1) return prev;

      const copy = [...prev];
      copy.splice(index, 1); 
      return copy;
    });
    setOpenDelete(false);
    setDeleteId(null);
  };

  const confirmCreate = (payload) => {
    setList((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((product) => product.id)) + 1 : 1;
      return [{ id: nextId, ...payload }, ...prev];
    });
    setOpenCreate(false);
  };

  const askUpdate = (product) => {
    setEditing(product);
    setOpenUpdate(true);
  };

  const confirmUpdate = (updated) => {
    setList((prev) => prev.map((product) => (product.id === updated.id ? updated : product)));
    setOpenUpdate(false);
    setEditing(null);
  };

  return (
    <>
      <div className="mx-auto w-[1200px] mt-6 flex items-center gap-4">
        <ProductSearch value={query} onChange={setQuery} />

        <button
          onClick={() => setOpenCreate(true)}
          className="shrink-0 px-5 py-3 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition"
        >
          <i className="bi bi-plus-lg mr-2" />
          Create
        </button>
      </div>

      <div className="mt-4">
        <ProductsOption
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
      </div>

      <div className="mx-auto w-[1200px] py-4 flex flex-wrap gap-4">
        {view.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            onUpdate={askUpdate}
            onDelete={askDelete}
          />
        ))}

        {view.length === 0 && (
          <div className="w-full bg-white rounded-2xl p-10 text-center text-gray-500 shadow-sm border border-gray-100">
            No products found.
          </div>
        )}
      </div>

      <DeleteModal
        open={openDelete}
        title="Delete this product?"
        text="This product will be permanently removed."
        onClose={() => setOpenDelete(false)}
        onConfirm={confirmDelete}
      />

      <CreateProductModal
        open={openCreate}
        categories={categories.filter((c) => c.id !== 0)}
        onClose={() => setOpenCreate(false)}
        onConfirm={confirmCreate}
      />

      <UpdateProductModal
        open={openUpdate}
        product={editing}
        onClose={() => {
          setOpenUpdate(false);
          setEditing(null);
        }}
        onConfirm={confirmUpdate}
      />
    </>
  );
}

export default Products;
