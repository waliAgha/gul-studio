function StatCard({ title, value, color = "bg-white", icon }) {
  return (
    <div className={`rounded-xl shadow-sm border p-6 ${color}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>

          <h2 className="text-3xl font-bold mt-2">{value}</h2>
        </div>

        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}

export default StatCard;
