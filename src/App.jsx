import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/navbar';
import HomePage from './page/homePage/homepage';
import About from './page/about/about';
import Menucard from './page/menucard/menucard';
import Contact from './page/contact/contact'
import Login from './components/auth/login'
import Footer from './components/footer/footer'
import './App.css';
import CheckoutPage from './page/checkpage/ChechkoutPage';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes >
        <Route path="/" element={<HomePage />} />
        <Route path="/menucard" element={<Menucard />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<CheckoutPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;