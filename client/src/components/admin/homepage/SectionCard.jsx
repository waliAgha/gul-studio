function SectionCard({ title, description, image, onEdit }) {
  return (
    <div className="bg-white rounded-2xl border hover:shadow-lg transition overflow-hidden">
      <div className="h-48 bg-gray-100">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="p-6">
        <h2 className="text-2xl font-semibold">{title}</h2>

        <p className="text-gray-500 mt-2">{description}</p>

        <button
          onClick={onEdit}
          className="mt-6 bg-black text-white px-6 py-3 rounded-lg hover:bg-neutral-800"
        >
          Edit Section
        </button>
      </div>
    </div>
  );
}

export default SectionCard;
