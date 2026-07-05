import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_URL } from "../../config";

function AnnouncementBar() {
  const [announcement, setAnnouncement] = useState({
    text: "",
    buttonText: "",
    buttonLink: "",
  });

  useEffect(() => {
    loadAnnouncement();
  }, []);

  const loadAnnouncement = async () => {
    try {
      const res = await fetch(
        `${API_URL}/api/homepage/announcement`,
      );

      const data = await res.json();

      if (data.data) {
        setAnnouncement(data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-black text-white">
      <div className="max-w-7xl mx-auto h-10 flex items-center justify-center px-4 text-xs uppercase tracking-[0.25em]">
        <span>{announcement.text}</span>

        <Link
          to={announcement.buttonLink}
          className="ml-6 underline underline-offset-4 hover:text-[#D6C6A8] transition"
        >
          {announcement.buttonText}
        </Link>
      </div>
    </div>
  );
}

export default AnnouncementBar;
