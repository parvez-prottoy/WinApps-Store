import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, FreeMode } from "swiper/modules";
import { FaStar } from "react-icons/fa";

export default function Banner() {
  return (
    <section className="min-h-[400px] h-[400px] bg-primary-500">
      <Swiper
        style={{ height: "400px" }}
        slidesPerView={3}
        spaceBetween={30}
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[Autoplay, FreeMode, Pagination]}
        className="mySwiper"
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        <SwiperSlide
          className="bg-gray-600  p-10 space-y-4"
          style={{ height: "100%" }}
        >
          <div className="flex items-center gap-4">
            {/* <img className="w-20 h-20" src={logo} alt={name} /> */}
            <h2 className="text-4xl font-bold">WorkWave</h2>
          </div>
          <div className="flex gap-2 text-sm text-gray-400">
            <p className="flex items-center gap-1">
              4.9
              <FaStar />
              <span>|</span>
              Productivity
            </p>
          </div>
          <p>
            WorkWave enhances team productivity with real-time collaboration and
            task automation.
          </p>
          <button className="btn bg-info-400 text-primary-500 btn-wide btn-lg">
            Install
          </button>
          <p className="text-sm text-gray-400">Develop by WaveWorks</p>
          <p className="text-sm text-gray-400">
            Offers in-app purchases (4500000 downloads)
          </p>
        </SwiperSlide>
        <SwiperSlide
          className="bg-info-400"
          style={{ height: "100%" }}
        ></SwiperSlide>
        <SwiperSlide
          className="bg-info-400"
          style={{ height: "100%" }}
        ></SwiperSlide>
        <SwiperSlide
          className="bg-info-400"
          style={{ height: "100%" }}
        ></SwiperSlide>
        <SwiperSlide
          className="bg-info-400"
          style={{ height: "100%" }}
        ></SwiperSlide>
      </Swiper>
    </section>
  );
}
