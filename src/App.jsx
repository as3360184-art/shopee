import "./App.css";
import { useState } from "react";
import PopularProducts from "./PopularProducts";
import ProductDetails from "./ProductDetails";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  return (
    <div className="website">

      {/* Header */}
      <header>
        <h1>Shopee</h1>

        <input type="text" placeholder="Search products..." />

        <button>Search</button>

        <span>Login</span>
        <span>Cart 🛒</span>
      </header>

      {/* Categories */}
      <nav>
        <span>Mobiles</span>
        <span>Fashion</span>
        <span>Shoes</span>
        <span>Electronics</span>
        <span>Watches</span>
      </nav>

      {/* Banner */}
      <section className="banner">
        <h1>Big Shopping Sale!</h1>
        <h2>Up To 50% OFF</h2>
        <button>Shop Now</button>
      </section>

      {/* Products */}
      <section className="products">

        {selectedProduct === null ?(

        <PopularProducts onProductClick={setSelectedProduct} />
        ):(
          <ProductDetails product={selectedProduct} onBack={() => setSelectedProduct(null)} />
        )}
      
      

      </section>

      <footer>
        <p>&copy; 2027 Shopee. All rights reserved.</p>
        <p>Contact Us-8953691081</p>
      </footer  >

    </div>
  );
}

export default App;