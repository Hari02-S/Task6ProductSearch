import React, { useState, useEffect } from "react";
import "./App.css";


function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}


function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    return localStorage.getItem(key) || initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, storedValue);
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useLocalStorage("search", "");
  const [cart, setCart] = useState([]);

  const debouncedSearch = useDebounce(search, 500);

 
  useEffect(() => {
    const data = [
      {
        id: 1,
        name: "Laptop",
        price: 50000,
        image: "/images/laptop.avif"
      },
      {
        id: 2,
        name: "Phone",
        price: 20000,
        image: "/images/phone.jpg"
      },
      {
        id: 3,
        name: "Headphones",
        price: 2000,
        image: "/images/headphones.avif"
      },
      {
        id: 4,
        name: "Keyboard",
        price: 1500,
        image: "/images/keyboard.jpg"
      },
      {
        id: 5,
        name: "Mouse",
        price: 800,
        image: "/images/mouse.jpg"
      }
    ];

    setProducts(data);
  }, []);

  
  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );


  const addToCart = (product) => {
    setCart([...cart, product]);
  };


  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  
  const clearSearch = () => setSearch("");

  return (
    <div className="App">
      <h1> Product Search App</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={clearSearch}>Clear</button>

      {/* Cart */}
      <h3>Cart Items: {cart.length}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>

      {/* Products */}
      <div className="container">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div key={item.id} className="card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <h2 className="no-result">No Results Found</h2>
        )}
      </div>
    </div>
  );
}

export default App;