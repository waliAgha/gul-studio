import { useEffect, useState } from "react";

function AnnouncementEditor({ goBack }) {
  const [saving, setSaving] = useState(false);

  const [announcement, setAnnouncement] = useState({
    text: "",
    buttonText: "",
    buttonLink: "",
  });

  useEffect(() => {
    loadAnnouncement();
  }, []);

  const loadAnnouncement = async () => {
    const res = await fetch("http://localhost:5000/api/homepage/announcement");

    const data = await res.json();

    if (data.data) {
      setAnnouncement(data.data);
    }
  };

  const handleChange = (e) => {
    setAnnouncement({
      ...announcement,
      [e.target.name]: e.target.value,
    });
  };

  const save = async () => {
    try {
      setSaving(true);

      await fetch("http://localhost:5000/api/homepage/announcement", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: announcement,
        }),
      });

      alert("Announcement Updated");
    } catch (err) {
      console.log(err);
      alert("Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <button onClick={goBack} className="mb-5 text-gray-500 hover:text-black">
        ← Homepage CMS
      </button>

      <h1 className="text-4xl font-semibold mb-8">Announcement Bar</h1>

      <div className="space-y-6 max-w-3xl">
        <input
          name="text"
          value={announcement.text}
          onChange={handleChange}
          placeholder="Announcement Text"
          className="w-full border rounded-lg p-3"
        />

        <input
          name="buttonText"
          value={announcement.buttonText}
          onChange={handleChange}
          placeholder="Button Text"
          className="w-full border rounded-lg p-3"
        />

        <input
          name="buttonLink"
          value={announcement.buttonLink}
          onChange={handleChange}
          placeholder="/shop"
          className="w-full border rounded-lg p-3"
        />

        <button
          onClick={save}
          className="bg-black text-white px-8 py-4 rounded-lg"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}

export default AnnouncementEditor;
