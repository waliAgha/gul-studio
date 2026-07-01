function Card({ children }) {
  return (
    <div
      className="
      bg-white
      rounded-xl
      border
      border-stone-200
      shadow-sm
      p-8
      "
    >
      {children}
    </div>
  );
}

export default Card;
