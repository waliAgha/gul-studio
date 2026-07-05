import { useEffect, useState } from "react";
import { FiTruck, FiRefreshCcw, FiShield, FiAward } from "react-icons/fi";
import { API_URL } from "../../config";

function TrustSection() {
  const [trust, setTrust] = useState({
    cards: [
      { title: "Free Shipping", description: "On Orders Above Rs. 5000" },
      { title: "Easy Returns", description: "7 Days Return Policy" },
      { title: "Secure Payments", description: "100% Safe Checkout" },
      { title: "Premium Quality", description: "Luxury Fabrics" },
    ],
  });

  useEffect(() => {
    loadTrust();
  }, []);

  const loadTrust = async () => {
    try {
      const res = await fetch(`${API_URL}/api/homepage/trust`);

      const result = await res.json();

      if (result.data) {
        setTrust(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const icons = [
    <FiTruck size={24} />,
    <FiRefreshCcw size={24} />,
    <FiShield size={24} />,
    <FiAward size={24} />,
  ];

  return (
    <section className="border-y bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
          {trust.cards?.map((item, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center text-[#B79B6C] mb-2 sm:mb-4">
                {icons[index]}
              </div>

              <h3 className="font-semibold text-sm sm:text-lg">{item.title}</h3>

              <p className="text-gray-500 text-xs sm:text-sm mt-1 sm:mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
