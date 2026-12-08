import React, { useState, useEffect } from 'react';
import './ImageSlider.css';

const ImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = (e) => {
    if (e) e.preventDefault();
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const prevSlide = (e) => {
    if (e) e.preventDefault();
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    if (!images || images.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [currentIndex, images.length]);

  if (!images || images.length === 0) {
    return <p className="text-center my-4">No images to display</p>;
  }

  return (
    <div className="container my-4">
      <div className="slideshow-container position-relative mx-auto rounded shadow overflow-hidden">
        
        {/* Removed key={currentIndex} so React doesn't destroy the element on timer tick */}
        <div className="mySlides fade-animation">
          <div className="numbertext">
            {currentIndex + 1} / {images.length}
          </div>
          
          <img
            src={images[currentIndex].url}
            alt={images[currentIndex].caption || 'Slide'}
            className="w-100 slide-image"
          />
          
          <div className="caption-text">
            {images[currentIndex].caption}
          </div>
        </div>

        <button 
          type="button"
          className="prev" 
          onClick={prevSlide} 
          aria-label="Previous Slide"
        >
          &#10094;
        </button>
        <button 
          type="button"
          className="next" 
          onClick={nextSlide} 
          aria-label="Next Slide"
        >
          &#10095;
        </button>
      </div>

      <div className="text-center mt-3">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            className={`dot border-0 ${currentIndex === index ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;