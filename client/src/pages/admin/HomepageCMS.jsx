import SectionCard from "../../components/admin/homepage/SectionCard";

import { useState } from "react";

import AdminLayout from "../../components/admin/AdminLayout";

import HeroEditor from "../../components/admin/homepage/HeroEditor";
import BrandStoryEditor from "../../components/admin/homepage/BrandStoryEditor";
import TrustSectionEditor from "../../components/admin/homepage/TrustSectionEditor";
import ShopTheLookEditor from "../../components/admin/homepage/ShopTheLookEditor";
import AnnouncementEditor from "../../components/admin/homepage/AnnouncementEditor";

function HomepageCMS() {
  const [activeSection, setActiveSection] = useState(null);

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 sm:mb-10">
          Homepage CMS
        </h1>

        {!activeSection && (
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
            <SectionCard
              title="Hero Banner"
              description="Main banner displayed on homepage."
              image="/homepage-thumbnail.jpg"
              onEdit={() => setActiveSection("hero")}
            />

            <SectionCard
              title="Announcement Bar"
              description="Top bar announcement shown above the navbar."
              image="/homepage-thumbnail.jpg"
              onEdit={() => setActiveSection("announcement")}
            />

            <SectionCard
              title="Brand Story"
              description="Tell visitors about the brand."
              image="/homepage-thumbnail.jpg"
              onEdit={() => setActiveSection("brand")}
            />

            <SectionCard
              title="Shop The Look"
              description="Lifestyle promotional section."
              image="/homepage-thumbnail.jpg"
              onEdit={() => setActiveSection("shop")}
            />

            <SectionCard
              title="Trust Section"
              description="Delivery • COD • Premium Quality"
              image="/homepage-thumbnail.jpg"
              onEdit={() => setActiveSection("trust")}
            />

            <SectionCard
              title="Newsletter"
              description="Email subscription section."
              image="/homepage-thumbnail.jpg"
              onEdit={() => alert("Coming Soon")}
            />

            <SectionCard
              title="Instagram Gallery"
              description="Homepage social gallery."
              image="/homepage-thumbnail.jpg"
              onEdit={() => alert("Coming Soon")}
            />
          </div>
        )}

        {activeSection === "hero" && (
          <HeroEditor goBack={() => setActiveSection(null)} />
        )}

        {activeSection === "announcement" && (
          <AnnouncementEditor goBack={() => setActiveSection(null)} />
        )}

        {activeSection === "brand" && (
          <BrandStoryEditor goBack={() => setActiveSection(null)} />
        )}

        {activeSection === "trust" && (
          <TrustSectionEditor goBack={() => setActiveSection(null)} />
        )}

        {activeSection === "shop" && (
          <ShopTheLookEditor goBack={() => setActiveSection(null)} />
        )}
      </div>
    </AdminLayout>
  );
}

export default HomepageCMS;
