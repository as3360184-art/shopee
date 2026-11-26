import "./App.css";
import "./ProductDetails.css";
import { useEffect, useState } from "react";

function PopularProducts({ onProductClick }) {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/BestDeals")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log(error);
        
      });

  }, []);

  return (
<>

    <h1>Best Deals</h1>
    <div className="best-deals">
      

      {products.map((item) => (
        <div className="card" key={item.Id} onClick={() => onProductClick(item)}>
          <h2>{item.Name}</h2>
          <p>{item.Description}</p>
          <p>₹{item.Price}</p>
          <p style={{ fontSize: "104px" }}>{item.Icon}</p>
        </div>
      ))}

    </div>
    </>
  );
}

export default PopularProducts;
