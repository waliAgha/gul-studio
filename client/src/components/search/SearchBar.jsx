import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { getProducts } from "../../services/productService";
import { getImageUrl } from "../../utils/getImageUrl";

function SearchBar({ open, onClose }) {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];

    return products.filter((product) =>
      product.title.toLowerCase().includes(query.toLowerCase()),
    );
  }, [products, query]);

  if (!open) return null;

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 bg-black/40 z-40" />

      <div className="fixed top-20 left-0 right-0 bg-white shadow-2xl z-50">
        <div className="max-w-4xl mx-auto p-8">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="
              w-full
              border-b
              border-gray-300
              text-3xl
              py-4
              outline-none
            "
          />

          <div className="mt-8 max-h-[500px] overflow-y-auto">
            {!query && (
              <p className="text-gray-400">Start typing to search...</p>
            )}

            {query && results.length === 0 && (
              <p className="text-gray-500">No products found.</p>
            )}

            {results.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="
                  flex
                  items-center
                  gap-5
                  py-4
                  border-b
                  hover:bg-stone-50
                  transition
                "
              >
                <img
                  src={getImageUrl(product.image)}
                  alt={product.title}
                  className="w-20 h-20 object-cover rounded"
                />

                <div className="flex-1">
                  <h3 className="font-medium text-lg">{product.title}</h3>

                  <p className="text-gray-500 mt-1">
                    Rs. {Number(product.price).toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default SearchBar;
