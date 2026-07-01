import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import FeaturedProducts from "../components/home/FeaturedProducts";
import CategorySection from "../components/home/CategorySection";
import LuxuryCollections from "../components/home/LuxuryCollections";

function Home() {
  return (
    <>
      <Hero />

      <LuxuryCollections />

      

      <FeaturedProducts />

      <Footer />
    </>
  );
}

export default Home;
