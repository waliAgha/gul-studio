import { FiTruck, FiRefreshCcw, FiShield, FiAward } from "react-icons/fi";

function TrustSection() {
  const items = [
    {
      icon: <FiTruck size={28} />,
      title: "Free Shipping",
      text: "On Orders Above Rs. 5000",
    },
    {
      icon: <FiRefreshCcw size={28} />,
      title: "Easy Returns",
      text: "7 Days Return Policy",
    },
    {
      icon: <FiShield size={28} />,
      title: "Secure Payments",
      text: "100% Safe Checkout",
    },
    {
      icon: <FiAward size={28} />,
      title: "Premium Quality",
      text: "Luxury Fabrics",
    },
  ];

  return (
    <section className="border-y bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10">
          {items.map((item, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center text-[#B79B6C] mb-4">
                {item.icon}
              </div>

              <h3 className="font-semibold text-lg">{item.title}</h3>

              <p className="text-gray-500 text-sm mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
