import { useEffect, useState } from "react";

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
      const res = await fetch("http://localhost:5000/api/products");

      const data = await res.json();

      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadSection = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/homepage/shop");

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

      await fetch("http://localhost:5000/api/homepage/shop", {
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
      <button onClick={goBack} className="text-gray-500 hover:text-black mb-5">
        ← Homepage CMS
      </button>

      <h1 className="text-4xl font-semibold mb-8">Shop The Look</h1>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left */}

        <div className="space-y-6">
          <input
            name="title"
            placeholder="Title"
            value={shop.title}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            value={shop.description}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
          />

          <div>
            <h2 className="text-xl font-semibold mb-4">Select Products</h2>

            <div className="space-y-3 max-h-[500px] overflow-y-auto border rounded-xl p-4">
              {products.map((product) => (
                <label
                  key={product.id}
                  className="flex items-center gap-4 border rounded-lg p-3 cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={shop.productIds.includes(product.id)}
                    onChange={() => toggleProduct(product.id)}
                  />

                  <img
                    src={product.image}
                    className="w-16 h-16 rounded object-cover"
                    alt={product.title}
                  />

                  <div>
                    <h3 className="font-medium">{product.title}</h3>

                    <p className="text-sm text-gray-500">Rs. {product.price}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={saveSection}
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {/* Right */}

        <div>
          <h2 className="text-3xl font-semibold">
            {shop.title || "Shop The Look"}
          </h2>

          <p className="text-gray-500 mt-3 mb-8">{shop.description}</p>

          <div className="grid grid-cols-2 gap-6">
            {selectedProducts.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl overflow-hidden bg-white"
              >
                <img
                  src={product.image}
                  className="h-56 w-full object-cover"
                  alt={product.title}
                />

                <div className="p-4">
                  <h3 className="font-semibold">{product.title}</h3>

                  <p className="text-gray-500 mt-1">{product.category?.name}</p>

                  <p className="font-bold mt-2">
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
