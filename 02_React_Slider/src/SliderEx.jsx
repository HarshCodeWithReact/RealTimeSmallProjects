import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function AutoPlay() {
  const [slider, setSlider] = useState([
    {
      img: "https://media.istockphoto.com/id/148773996/photo/big-ben.jpg?s=2048x2048&w=is&k=20&c=19QvvGax6PYujZvJzLLradtX1_UVN69DF-AM7cRb7R4=",
    },

    {
      img: "https://media.istockphoto.com/id/502456016/photo/big-ben-london-england-by-night.jpg?s=2048x2048&w=is&k=20&c=XHuIw1YABXrC12Wb-AhDzeZsocjx37t96kJZ4Nq9TOg=",
    },
    {
      img: "https://cdn.pixabay.com/photo/2017/05/18/21/54/london-bridge-2324875_1280.jpg",
    },
    {
      img: "https://cdn.pixabay.com/photo/2021/08/12/05/19/cathedral-6539937_1280.jpg",
    },
    {
      img: "https://cdn.pixabay.com/photo/2016/12/26/13/28/taxi-1932107_1280.jpg",
    },
    {
      img: "https://cdn.pixabay.com/photo/2016/08/05/15/02/london-1572444_1280.jpg",
    },
    {
      img: "https://cdn.pixabay.com/photo/2017/04/12/00/51/tower-2223305_1280.jpg",
    },
  ]);
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 1,
    cssEase: "linear",
  };
  return (
    <div
      className="slider-container"
      style={{ width: "90%", margin: "auto", marginTop: "50px" }}
    >
      <Slider {...settings}>
        {slider.map((slide) => (
          <div key={slide}>
            <img
              src={slide.img}
              alt=""
              style={{
                height: "250px",
                width: "400px",
                margin: "auto",
                borderRadius: "10px",
                border: "3px solid yellow",
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default AutoPlay;
