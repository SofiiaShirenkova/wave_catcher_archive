import Card from "./Card";

export default async function CardsLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-16 pt-15">
      <Card />
    </div>
  );
}
