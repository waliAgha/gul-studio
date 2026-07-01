function Input({ label, ...props }) {
  return (
    <div className="space-y-2">
      {label && <label className="font-medium text-stone-700">{label}</label>}

      <input
        {...props}
        className="
        w-full
        border
        border-stone-300
        rounded-lg
        p-3
        outline-none
        focus:border-black
        "
      />
    </div>
  );
}

export default Input;
