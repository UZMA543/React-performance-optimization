import React, { useState, useMemo, useCallback } from "react";
import ProductList from "./components/Productlist.jsx";

const productsData = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 30000 },
  { id: 3, name: "Tablet", price: 20000 },
  // socho yeh list bahut badi hai
];

const App = () => {
  const [count, setCount] = useState(0);
  const [products] = useState(productsData);

  //  useMemo: total price sirf tab calculate hoga
  // jab products list change hogi
  const totalPrice = useMemo(() => {
    console.log("Total price recalculating...");
    return products.reduce((sum, product) => sum + product.price, 0);
  }, [products]);

  //  useCallback: function ka reference same rahega
  const handleSelectProduct = useCallback((product) => {
    console.log("Selected product:", product.name);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Total Price: ₹{totalPrice}</h2>

      <button onClick={() => setCount(count + 1)}>
        Counter: {count}
      </button>

      <ProductList
        products={products}
        onSelectProduct={handleSelectProduct}
      />
    </div>
  );
};

export default App;

