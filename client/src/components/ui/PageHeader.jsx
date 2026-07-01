import Button from "./Button";

function PageHeader({ title, buttonText, onClick }) {
  return (
    <div
      className="
      flex
      justify-between
      items-center
      mb-8
      "
    >
      <h1 className="text-4xl font-bold">{title}</h1>

      {buttonText && <Button onClick={onClick}>{buttonText}</Button>}
    </div>
  );
}

export default PageHeader;
