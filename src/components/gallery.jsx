import "../styles/gallery.css";

function Gallery() {
  const images = [
    "/src/assets/img/card1.jpg",
    "/src/assets/img/card2.jpg",
    "/src/assets/img/card3.jpg"
  ];

  return (
    <div className="gallery-container">
      {images.map((src, i) => (
        <img key={i} src={src} alt={`img-${i}`} />
      ))}
    </div>
  );
}

export default Gallery;
