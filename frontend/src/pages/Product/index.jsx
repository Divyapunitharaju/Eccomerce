import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

const Product = () => {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  return (
    <>
      <div>
        <div className="text-3xl font-normal leading-tight">
          New <span className="text-[#41228f]  ">Arrivals</span>
        </div>
        <hr className="border-t-3 border-[#d9d5e3] my-5" />
      </div>
      <div className="w-full py-2">
        {product.length > 0 ? (
          <Swiper
            // Infinite Loop Logic
            loop={product.length > 5} 
            // Swipe & Drag Config
            grabCursor={true}
            // freeMode={true}
            // Responsiveness
            slidesPerView={1.2}
            spaceBetween={20}
            // Features
            pagination={{ clickable: true }}
            modules={[FreeMode]}
            breakpoints={{
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
            className="mySwiper !pb-12" // Added padding for pagination dots
          >
            {product.map((product, key) => {
              return (
                <SwiperSlide key={key}>
                 <div className="border border-[#d9d5e3] rounded-2xl p-4 w-full h-[500px] bg-white"> 
                    <div className="w-full h-80">
                      <img
                        className="w-full h-full object-cover rounded-2xl"
                        src={`http://localhost:3000${product.images}`}
                      />
                    </div>

                    <div className="py-3 text-[#5e5f61] flex justify-between text-xl">
                      <div>T-Shirt</div>
                      <div>{product.productTypeSize}</div>
                    </div>

                    <div className="text-2xl text-[#313336]">
                      {product.productName}
                    </div>

                    <div className="font-extrabold text-2xl py-1">
                      $ {product.productPrice}
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <div className="text-center py-10">Loading Products...</div>
        )}
      </div>
    </>
  );
};
export default Product;
