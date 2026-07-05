function StatCard({ title, value, color = "bg-white", icon }) {
  return (
    <div className={`rounded-xl shadow-sm border p-4 sm:p-6 ${color}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-xs sm:text-sm">{title}</p>

          <h2 className="text-xl sm:text-3xl font-bold mt-1 sm:mt-2">
            {value}
          </h2>
        </div>

        <div className="text-2xl sm:text-4xl">{icon}</div>
      </div>
    </div>
  );
}

export default StatCard;
