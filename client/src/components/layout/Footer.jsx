import { BRAND } from "../../constants/brand";

function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold">{BRAND.name}</h2>

        <p className="mt-4">Luxury Ready-To-Wear Fashion</p>

        <div className="mt-8 space-y-2">
          <p>{BRAND.email}</p>

          <p>{BRAND.whatsapp}</p>

          <p>{BRAND.address}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
