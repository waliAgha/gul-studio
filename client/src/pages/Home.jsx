import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import FadeInSection from "../components/common/FadeInSection";

import Hero from "../components/home/Hero";
import FeaturedCollections from "../components/home/FeaturedCollections";
import TrustSection from "../components/home/TrustSection";
import BrandStory from "../components/home/BrandStory";
import ShopTheLook from "../components/home/ShopTheLook";
import NewArrivals from "../components/home/NewArrivals";
import Newsletter from "../components/home/Newsletter";
import EditorialLookBook from "../components/home/EditorialLookBook";

function Home() {
  return (
    <>
      <Hero />

      <TrustSection />

      <FadeInSection>
        <FeaturedCollections />
      </FadeInSection>

      <FadeInSection delay={0.1}>
        <NewArrivals />
      </FadeInSection>

      <FadeInSection delay={0.3}>
        <ShopTheLook />
      </FadeInSection>

      <FadeInSection delay={0.4}>
        <BrandStory />
      </FadeInSection>

      <FadeInSection delay={0.6}>
        <EditorialLookBook />
      </FadeInSection>

      <FadeInSection delay={0.5}>
        <Newsletter />
      </FadeInSection>

      <Footer />
    </>
  );
}

export default Home;
