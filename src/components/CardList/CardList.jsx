import Card from '../Card/Card';
import './CardList.css';

function CardList({ cards }) {
  return (
    <div className="card-list">
      <h1 className="card-list-title">Наші картки</h1>
      <div className="cards-container">
        {cards.map(card => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
          />
        ))}
      </div>
    </div>
  );
}

export default CardList;