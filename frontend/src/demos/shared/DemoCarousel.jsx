import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const DemoCarousel = ({ items, slidesPerView = 1, autoplay = true, className = '' }) => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={24}
      slidesPerView={slidesPerView}
      navigation
      pagination={{ clickable: true }}
      autoplay={autoplay ? { delay: 5000, disableOnInteraction: false } : false}
      breakpoints={{
        640: { slidesPerView: Math.min(slidesPerView, 2) },
        1024: { slidesPerView: slidesPerView },
      }}
      className={className}
    >
      {items.map((item, i) => (
        <SwiperSlide key={i}>{item}</SwiperSlide>
      ))}
    </Swiper>
  );
};

export default DemoCarousel;
