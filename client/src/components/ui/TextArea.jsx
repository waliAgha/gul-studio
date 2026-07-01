function Textarea({ label, ...props }) {
  return (
    <div className="space-y-2">
      {label && <label className="font-medium text-stone-700">{label}</label>}

      <textarea
        {...props}
        rows={5}
        className="
        w-full
        border
        border-stone-300
        rounded-lg
        p-3
        outline-none
        resize-none
        focus:border-black
        "
      />
    </div>
  );
}

export default Textarea;
