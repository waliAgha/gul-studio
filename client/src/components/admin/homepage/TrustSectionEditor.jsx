import { useEffect, useState } from "react";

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
    const res = await fetch("http://localhost:5000/api/homepage/trust");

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

    await fetch("http://localhost:5000/api/homepage/trust", {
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
      <button onClick={goBack} className="text-gray-500 mb-6">
        ← Homepage CMS
      </button>

      <h1 className="text-4xl font-semibold mb-10">Trust Section</h1>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Editor */}

        <div className="space-y-6">
          <input
            className="border p-3 rounded-lg w-full"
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
            <div key={index} className="border rounded-xl p-5 space-y-3">
              <input
                className="border p-3 rounded w-full"
                placeholder="Card Title"
                value={card.title}
                onChange={(e) => updateCard(index, "title", e.target.value)}
              />

              <textarea
                rows="3"
                className="border p-3 rounded w-full"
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
            className="w-full bg-black text-white py-4 rounded-xl"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {/* Preview */}

        <div>
          <h2 className="text-3xl font-semibold mb-8">{trust.title}</h2>

          <div className="space-y-6">
            {trust.cards.map((card, index) => (
              <div
                key={index}
                className="border rounded-xl p-6 bg-white shadow-sm"
              >
                <h3 className="font-semibold text-xl">{card.title}</h3>

                <p className="text-gray-600 mt-2">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustSectionEditor;
