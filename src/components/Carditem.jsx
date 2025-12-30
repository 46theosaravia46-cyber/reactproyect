import PropTypes from "prop-types";
import "../styles/cards.css";

function CardItem({ img, title, text }) {
  return (
    <div className="card-item">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

CardItem.propTypes = {
  img: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
};

export default CardItem;
