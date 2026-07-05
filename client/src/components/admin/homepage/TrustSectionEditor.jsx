import { useEffect, useState } from "react";
import { API_URL } from "../../../config";

function TrustSectionEditor({ goBack }) {
  const [saving, setSaving] = useState(false);

  const [trust, setTrust] = useState({
    title: "",
    cards: [
      { title: "", description: "" },
      { title: "", description: "" },
      { title: "", description: "" },
    ],
  });

  useEffect(() => {
    loadTrust();
  }, []);

  const loadTrust = async () => {
    const res = await fetch(`${API_URL}/api/homepage/trust`);

    const data = await res.json();

    if (data.data) {
      setTrust(data.data);
    }
  };

  const updateCard = (index, field, value) => {
    const cards = [...trust.cards];

    cards[index][field] = value;

    setTrust({
      ...trust,
      cards,
    });
  };

  const saveTrust = async () => {
    setSaving(true);

    await fetch(`${API_URL}/api/homepage/trust`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        data: trust,
      }),
    });

    setSaving(false);

    alert("Trust Section Updated");
  };

  return (
    <div>
      <button
        onClick={goBack}
        className="text-sm sm:text-base text-gray-500 mb-4 sm:mb-6"
      >
        ← Homepage CMS
      </button>

      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 sm:mb-10">
        Trust Section
      </h1>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
        {/* Editor */}

        <div className="space-y-4 sm:space-y-6">
          <input
            className="border p-2.5 sm:p-3 rounded-lg w-full text-sm sm:text-base"
            placeholder="Section Title"
            value={trust.title}
            onChange={(e) =>
              setTrust({
                ...trust,
                title: e.target.value,
              })
            }
          />

          {trust.cards.map((card, index) => (
            <div key={index} className="border rounded-xl p-4 sm:p-5 space-y-3">
              <input
                className="border p-2.5 sm:p-3 rounded w-full text-sm sm:text-base"
                placeholder="Card Title"
                value={card.title}
                onChange={(e) => updateCard(index, "title", e.target.value)}
              />

              <textarea
                rows="3"
                className="border p-2.5 sm:p-3 rounded w-full text-sm sm:text-base"
                placeholder="Description"
                value={card.description}
                onChange={(e) =>
                  updateCard(index, "description", e.target.value)
                }
              />
            </div>
          ))}

          <button
            onClick={saveTrust}
            className="w-full bg-black text-white py-3 sm:py-4 rounded-xl text-sm sm:text-base"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {/* Preview */}

        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-5 sm:mb-8">
            {trust.title}
          </h2>

          <div className="space-y-4 sm:space-y-6">
            {trust.cards.map((card, index) => (
              <div
                key={index}
                className="border rounded-xl p-4 sm:p-6 bg-white shadow-sm"
              >
                <h3 className="font-semibold text-lg sm:text-xl">
                  {card.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-600 mt-2">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustSectionEditor;
