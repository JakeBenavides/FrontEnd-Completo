import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/Home/Home';
import Shop from './Components/Shop/Shop';
import Cart from './Components/Cart/Cart';
import Checkout from './Components/Checkout/Checkout';
import LoginRegister from './Components/LoginRegister/LoginRegister';
import UserProfile from './Components/UserProfile/UserProfile';
import { UserProvider } from './Context/UserContext';
import { ProductProvider } from './Context/ProductContext';

function App() {
  return (
    <UserProvider>
      <ProductProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<LoginRegister />} />
              <Route path="/profile" element={<UserProfile />} />
            </Routes>
          </div>
        </Router>
      </ProductProvider>
    </UserProvider>
  );
}

export default App;