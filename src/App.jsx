
import Shop from "./modules/shop";

function App() {
  const categories = [
    { id: 0, name: "All" },
    { id: 1, name: "Fruits" },
    { id: 2, name: "Energetics" },
    { id: 3, name: "Vegetables" }
  ];

  const products = [ { id: 1, name: 'Apple', categoryId: 1, price: 1.2, stock: 120, image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce' }, { id: 2, name: 'Banana', categoryId: 1, price: 0.8, stock: 200, image: 'https://i5.walmartimages.com/seo/Fresh-Banana-Each_5939a6fa-a0d6-431c-88c6-b4f21608e4be.f7cd0cc487761d74c69b7731493c1581.jpeg?odnHeight=2000&odnWidth=2000&odnBg=FFFFFF' }, { id: 3, name: 'Carrot', categoryId: 3, price: 0.5, stock: 150, image: 'https://www.freshveggies.sg/cdn/shop/products/Carrot-01-FreshVeggiesSGFreshVegetablesOnlineDeliveryinSingapore_1080x.jpg?v=1600701222' }, { id: 4, name: 'Broccoli', categoryId: 3, price: 1.1, stock: 90, image: 'https://www.dudafresh.com/hs-fs/hubfs/images-2017/p-main-broccoli.png?width=1200&name=p-main-broccoli.png' }, { id: 5, name: 'Red Bull Classic', categoryId: 2, price: 2.5, stock: 60, image: 'https://tb-static.uber.com/prod/image-proc/processed_images/981fc67308b904d30f25cfbd0e67d0c3/0e5313be7a8831b8ed60f8dab3c2df10.jpeg' }, { id: 6, name: 'Monster Energy Original', categoryId: 2, price: 2.3, stock: 75, image: 'https://i5.walmartimages.com/seo/Monster-Energy-Original-Energy-Drink-16-fl-oz-Aluminum-Can_cb7a67ae-366d-4234-8e23-656db9bb3b58.9a57934b5b40ba1a1ef3e59ad092fc3e.png?odnHeight=2000&odnWidth=2000&odnBg=FFFFFF' }, { id: 7, name: 'Burn Energy Drink', categoryId: 2, price: 2.0, stock: 85, image: 'https://m.media-amazon.com/images/I/41Vbhspe03L._SS400_.jpg' }, { id: 8, name: 'Adrenaline Rush', categoryId: 2, price: 1.9, stock: 110, image: 'https://arbuz.kz/image/s3/arbuz-kz-products/206432-napitok_energeticheskii_quot_adrenaline_rush_quot_0_25l.jpg?_c=1768821415' }, { id: 9, name: 'Flash Energy', categoryId: 2, price: 1.6, stock: 130, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgNGkn7LcR6UAFsKFj1lxxyND0fuERTMJDOddxVnYO1Q&s=10' }, { id: 10, name: 'Monster Ultra White', categoryId: 2, price: 2.4, stock: 70, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCvWgLRMHqbhHeV6MjQyXMcyB-DUR6bSR5wxSanWi0Uw&s=10' }, { id: 11, name: 'Red Bull Sugar Free', categoryId: 2, price: 2.6, stock: 55, image: 'https://target.scene7.com/is/image/Target/GUEST_44bf54eb-1c2a-4de3-9a64-ceb52e1a6960?wid=300&hei=300&fmt=pjpeg' }, { id: 12, name: 'Rockstar Energy', categoryId: 2, price: 2.2, stock: 95, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz7xGN-PvILv4VW-mOUyrK61NFOCH65-out7gvF4yiWA&s=10' } ];

  return <Shop products={products} categories={categories} />;
}

export default App;
