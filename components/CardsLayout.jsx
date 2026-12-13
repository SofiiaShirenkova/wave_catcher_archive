import Card from './Card';

export default async function CardsLayout() {
    return (
        <div className="grid  grid-cols-1 md:grid-cols-3 gap-10">
            <Card />
        </div>
    )
}
