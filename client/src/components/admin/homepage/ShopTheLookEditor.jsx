import { useEffect, useState } from "react";
import { API_URL } from "../../../config";
import { getImageUrl } from "../../../utils/getImageUrl";

function ShopTheLookEditor({ goBack }) {
  const [saving, setSaving] = useState(false);

  const [products, setProducts] = useState([]);

  const [shop, setShop] = useState({
    title: "",
    description: "",
    productIds: [],
  });

  useEffect(() => {
    loadProducts();
    loadSection();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/api/products`);

      const data = await res.json();

      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadSection = async () => {
    try {
      const res = await fetch(`${API_URL}/api/homepage/shop`);

      const data = await res.json();

      if (data.data) {
        setShop(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setShop({
      ...shop,
      [e.target.name]: e.target.value,
    });
  };

  const toggleProduct = (id) => {
    const exists = shop.productIds.includes(id);

    if (exists) {
      setShop({
        ...shop,
        productIds: shop.productIds.filter((p) => p !== id),
      });
    } else {
      setShop({
        ...shop,
        productIds: [...shop.productIds, id],
      });
    }
  };

  const saveSection = async () => {
    try {
      setSaving(true);

      await fetch(`${API_URL}/api/homepage/shop`, {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          data: shop,
        }),
      });

      alert("Shop The Look Updated");
    } catch (err) {
      console.error(err);

      alert("Failed");
    } finally {
      setSaving(false);
    }
  };

  const selectedProducts = products.filter((p) =>
    shop.productIds.includes(p.id),
  );

  return (
    <div>
      <button
        onClick={goBack}
        className="text-sm sm:text-base text-gray-500 hover:text-black mb-4 sm:mb-5"
      >
        ← Homepage CMS
      </button>

      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 sm:mb-8">
        Shop The Look
      </h1>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
        {/* Left */}

        <div className="space-y-4 sm:space-y-6">
          <input
            name="title"
            placeholder="Title"
            value={shop.title}
            onChange={handleChange}
            className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            value={shop.description}
            onChange={handleChange}
            className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
          />

          <div>
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Select Products
            </h2>

            <div className="space-y-3 max-h-[400px] sm:max-h-[500px] overflow-y-auto border rounded-xl p-3 sm:p-4">
              {products.map((product) => (
                <label
                  key={product.id}
                  className="flex items-center gap-3 sm:gap-4 border rounded-lg p-2.5 sm:p-3 cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={shop.productIds.includes(product.id)}
                    onChange={() => toggleProduct(product.id)}
                    className="shrink-0"
                  />

                  <img
                    src={getImageUrl(product.image)}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded object-cover shrink-0"
                    alt={product.title}
                  />

                  <div className="min-w-0">
                    <h3 className="font-medium text-sm sm:text-base truncate">
                      {product.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-500">
                      Rs. {product.price}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={saveSection}
            className="w-full bg-black text-white py-3 sm:py-4 rounded-xl text-sm sm:text-base"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {/* Right */}

        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold">
            {shop.title || "Shop The Look"}
          </h2>

          <p className="text-sm sm:text-base text-gray-500 mt-2 sm:mt-3 mb-5 sm:mb-8">
            {shop.description}
          </p>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {selectedProducts.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl overflow-hidden bg-white"
              >
                <img
                  src={getImageUrl(product.image)}
                  className="h-36 sm:h-56 w-full object-cover"
                  alt={product.title}
                />

                <div className="p-3 sm:p-4">
                  <h3 className="font-semibold text-sm sm:text-base truncate">
                    {product.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    {product.category?.name}
                  </p>

                  <p className="font-bold mt-1 sm:mt-2 text-sm sm:text-base">
                    Rs. {Number(product.price).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShopTheLookEditor;
