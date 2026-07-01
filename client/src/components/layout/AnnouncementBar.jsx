import { Link } from "react-router-dom";

function AnnouncementBar() {
  return (
    <div className="bg-black text-white">
      <div className="max-w-7xl mx-auto h-10 flex items-center justify-center px-4 text-xs uppercase tracking-[0.25em]">
        <span>Free Shipping on Orders Above Rs. 5,000</span>

        <Link
          to="/shop"
          className="ml-6 underline underline-offset-4 hover:text-[#D6C6A8] transition"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}

export default AnnouncementBar;
