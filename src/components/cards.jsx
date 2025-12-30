import CardItem from "./CardItem";
import "../styles/cards.css";

function Cards() {

  const cardsData = [
    {
      img: "/src/assets/img/card1.jpg",
      title: "Gantz Team",
      text: "Reclutamiento y misiones del escuadrón."
    },
    {
      img: "/src/assets/img/card2.jpg",
      title: "Aliens",
      text: "Información de objetivos y criaturas."
    },
    {
      img: "/src/assets/img/card3.jpg",
      title: "Ranking",
      text: "Sistema de puntos y recompensas."
    }
  ];

  return (
    <div className="cards-container">
      {cardsData.map((card, index) => (
        <CardItem
          key={index}
          img={card.img}
          title={card.title}
          text={card.text}
        />
      ))}
    </div>
  );
}

export default Cards;
