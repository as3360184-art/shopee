
import "./ProductDetails.css";

function ProductDetails({ product, onBack }) {

  return (
    <div className="product-details">

      <button onClick={onBack}>
        ← Back to Products
      </button>

      <h1>Product Details</h1>

      <div className="product-info">

        <div className="product-image">
          {product.Icon}
        </div>

        <div className="product-content">

          <h2>{product.Name}</h2>

          <p>{product.Description}</p>

          <h3>₹{product.Price}</h3>

          <p>Brand: {product.Brand || "Shopee"}</p>

          <p>Category: {product.Category || "General"}</p>

          <p>Availability: In Stock</p>

          <p>Delivery: Free Delivery</p>

          <p>Return Policy: 7 Days Return</p>

          <p>Warranty: 1 Year Warranty</p>

          <div className="product-buttons">
            <button>Add to Cart</button>
            <button>Buy Now</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
