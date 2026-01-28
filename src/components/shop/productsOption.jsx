import ProductsOptionItem from "./productsOptionItem";

function ProductsOption({ categories, activeCategory, setActiveCategory }) {
  return (
    <div className="mx-auto flex items-center justify-center gap-4 w-[1200px] py-[15px] shadow-md bg-white rounded-2xl">
      {categories.map((category) => (
        <ProductsOptionItem
          key={category.id}
          text={category.name}
          active={activeCategory === category.id}
          onClick={() => setActiveCategory(category.id)}
        />
      ))}
    </div>
  );
}

export default ProductsOption;
