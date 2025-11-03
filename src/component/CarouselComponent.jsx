import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const CarouselComponent = () => {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      caption: "Peaceful mountain view at sunrise",
    },
    {
      image:
        "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=800&q=80",
      caption: "City skyline glowing at night",
    },
    {
      image:
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
      caption: "Adventure awaits in the desert",
    },
  ];

  return (
    <div style={{ maxWidth: "100%", padding: "10px" }}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop={true}
        style={{ borderRadius: "10px" }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div style={{ position: "relative" }}>
              <img
                src={slide.image}
                alt={`Slide ${index + 1}`}
                style={{
                  width: "100%",
                  height: "300px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "10px",
                  left: "10px",
                  color: "white",
                  background: "rgba(0, 0, 0, 0.6)",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  fontSize: "14px",
                  maxWidth: "90%",
                }}
              >
                {slide.caption}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CarouselComponent;
