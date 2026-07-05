function SectionCard({ title, description, image, onEdit }) {
  return (
    <div className="bg-white rounded-2xl border hover:shadow-lg transition overflow-hidden">
      <div className="h-32 sm:h-48 bg-gray-100">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="p-4 sm:p-6">
        <h2 className="text-lg sm:text-2xl font-semibold">{title}</h2>

        <p className="text-sm sm:text-base text-gray-500 mt-1 sm:mt-2">
          {description}
        </p>

        <button
          onClick={onEdit}
          className="mt-4 sm:mt-6 w-full sm:w-auto bg-black text-white px-6 py-2.5 sm:py-3 rounded-lg hover:bg-neutral-800 text-sm sm:text-base"
        >
          Edit Section
        </button>
      </div>
    </div>
  );
}

export default SectionCard;
