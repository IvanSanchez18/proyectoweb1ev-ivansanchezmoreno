import React, { useEffect, useState } from "react";
import "./newsCarousel.scss";

const newsCarousel = ({ data }) => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (!data || data.length === 0) return;
    const competitionImage = data[0].competition_image;
    const teamImages = data.map((d) => d.team_image);
    setImages([competitionImage, ...teamImages]);
  }, [data]);

  return (
    <div className="carousel">
      <div className="track">
        {images.map((url, i) => (
          <img key={i} src={url} alt={`img-${i}`} className="item" />
        ))}
        {images.map((url, i) => (
          <img key={`dup-${i}`} src={url} alt={`img-dup-${i}`} className="item" />
        ))}
      </div>
    </div>
  );
};

export default newsCarousel;
