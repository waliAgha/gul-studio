import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import FeaturedCollections from "../components/home/FeaturedCollections";
import TrustSection from "../components/home/TrustSection";
import BrandStory from "../components/home/BrandStory";
import ShopTheLook from "../components/home/ShopTheLook";
import NewArrivals from "../components/home/NewArrivals";
import Newsletter from "../components/home/Newsletter";

function Home() {
  return (
    <>
      <Hero />

      <TrustSection />

      <FeaturedCollections />

      <NewArrivals />

      <ShopTheLook />

      <BrandStory />

      <Newsletter />

      <Footer />
    </>
  );
}

export default Home;
