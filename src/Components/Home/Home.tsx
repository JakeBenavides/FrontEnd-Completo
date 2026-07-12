import React, { useContext } from 'react';
import Navbar from '../Navbar/Navbar';
import Banner from '../Banner/Banner';
import Carousel from '../Carousel/Carousel';
import Footer from '../Footer/Footer';
import { Context as ProductContextData } from '../../Context/ProductContext';

const Home = () => {
  const { allProducts } = useContext(ProductContextData);

  return (
    <div>
      <Navbar />
      <Banner />
      <Carousel />
      <h2 style={{ textAlign: 'center' }}>Productos ({allProducts.length})</h2>
      <Footer />
    </div>
  );
};

export default Home;