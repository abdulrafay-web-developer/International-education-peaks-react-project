import React, { useState, useEffect } from "react";
import "./Gallery.css";

function Gallery() {
  const images = [
    "./images/stdent 1.webp",
    "./images/stdent 2.webp",
    "./images/student 3.webp",
    "./images/student 4.jpg",
    "./images/student 5.jpg",
    "./images/student 6.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Next Image
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  // Previous Image
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 3000); // change image every 3 seconds

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section className="gallery">
      <div className="image-container">
        <button className="btn prev" onClick={prevImage}>
          &lt;
        </button>

        <div className="images">
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`student-image ${index + 1}`}
              className={`image ${index === currentIndex ? "active" : ""}`}
            />
          ))}
        </div>

        <button className="btn next" onClick={nextImage}>
          &gt;
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="navigation">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
