import { useEffect, useState } from "react";
import Img1 from "../../assests/img1.png";
import Img2 from "../../assests/img2.png";
import Img3 from "../../assests/img3.png";
import Img4 from "../../assests/img4.png";
// import { Col, Row } from "antd";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

const Category = () => {
  const image = [Img1, Img2, Img3, Img4];
  const newImage = [...image, image[0]];

  const [index, setIndex] = useState(0);
  const [transition, setTransition] = useState(true);
  const [categories, setCategories] = useState([]);

  // Top Banner Auto-Play Logic (Manual Implementation)
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (index === image.length) {
      setTimeout(() => {
        setTransition(false);
        setIndex(0);
        setTimeout(() => setTransition(true), 50);
      }, 500);
    }
  }, [index, image.length]);

  useEffect(() => {
    fetch("http://localhost:3000/category")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  return (
    <div className=" min-h-screen">
      <div className="w-full overflow-hidden mx-auto my-5 rounded-3xl">
        <div
          className="flex"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: transition ? "transform 0.5s ease" : "none",
          }}
        >
          {newImage.map((img, i) => (
            <div
              key={i}
              className="relative w-full h-[500px] md:h-[750px] flex-shrink-0"
            >
              <img
                src={img}
                className="w-full h-full object-cover"
                alt="banner"
              />
              <div className="absolute bottom-70 left-10 md:left-20 text-white font-[Poppins] z-10">
                <div className="text-4xl md:text-6xl font-bold">
                  New Collection
                </div>
                <div className="text-lg md:text-2xl max-w-md mt-2">
                  Elevate your everyday. Style that speaks volumes.
                </div>
                <button className="mt-5 px-8 py-3 bg-blue-600 rounded-full text-white font-semibold hover:bg-blue-700 transition-all">
                  Shop Now
                </button>
              </div>

              <div className="absolute inset-0 bg-black/20" />
            </div>
          ))}
        </div>
      </div>

      {/* Swipeable & Infinite Category Row */}
      <div className="w-full py-2 ">
        {categories.length > 0 ? (
          <Swiper
            // Infinite Loop Logic
            loop={true}
            // Swipe & Drag Config
            grabCursor={true}
            freeMode={true}
            // Responsiveness
            slidesPerView={1.2}
            spaceBetween={20}
            // Features
            pagination={{ clickable: true }}
            modules={[FreeMode]}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 4 },
            }}
            className="mySwiper !pb-12" // Added padding for pagination dots
          >
            {categories.map((category, key) => (
              <SwiperSlide key={category.id || key}>
                <div className="bg-[#e1e5e9] rounded-2xl p-6 text-[#313b50] h-[370px] flex flex-col justify-between shadow-sm transition-transform duration-300 hover:scale-[1.02]">
                  <div>
                    <div className="text-lg font-medium opacity-75">
                      {category.discount}% OFF
                    </div>
                    <div className="text-3xl mt-4 font-normal leading-tight">
                      <div>{category.title}</div>
                      <div className="font-extrabold">{category.subtitle}</div>
                    </div>
                    <div className="mt-2 text-lg opacity-60  ">
                      Items ({category.itemCount})
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 ">
                    {category.images?.slice(0, 3).map((img, idx) => (
                      <div
                        key={idx}
                        className="border-7 border-white rounded-xl overflow-hidden aspect-square shadow-sm"
                      >
                        <img
                          src={`http://localhost:3000${img}`}
                          alt="category item"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="text-center py-10">Loading Categories...</div>
        )}
      </div>
    </div>
  );
};

export default Category;
