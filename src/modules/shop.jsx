import Products from './../components/shop/products'
function Shop({ products, categories }){
    return (
        <>
        <Products initialProducts={products} categories={categories} />;
        </>
    )
}
export default Shop
