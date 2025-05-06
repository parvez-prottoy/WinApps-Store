import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, FreeMode } from "swiper/modules";
import { FaStar } from "react-icons/fa";
import { use } from "react";
import AppsContext from "../../context/AppsContext";
import { useNavigate } from "react-router";

export default function Banner() {
  const { apps, loading } = use(AppsContext);
  const promotionsApps = apps.filter((app) => app.promotions);
  const navigate = useNavigate();
  const handleClick = (name) => {
    navigate(`/apps/${name}`);
  };
  if (loading)
    return <div className="min-h-[400px] h-[400px] animate-pulse"></div>;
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
            slidesPerView: 1,
          },
          1024: {
            slidesPerView: 2,
          },
          1280: {
            slidesPerView: 3,
          },
        }}
      >
        {promotionsApps &&
          promotionsApps.map((app) => {
            const {
              id,
              name,
              category,
              rating,
              downloads,
              thumbnail,
              description,
              developer,
              gradients,
              text_color,
            } = app;
            return (
              <SwiperSlide
                onClick={() => handleClick(name)}
                style={{
                  background: `linear-gradient(to right, ${
                    gradients && gradients.start_color
                  }, ${gradients && gradients.end_color})`,
                  height: "100%",
                }}
                key={id}
                className="bg-gray-600  p-10 space-y-4"
              >
                <div className="flex items-center gap-4">
                  <img className="w-20 h-20" src={thumbnail} alt={name} />
                  <h2 className="text-4xl font-bold">{name}</h2>
                </div>
                <div className={`flex gap-2 text-sm text-${text_color}`}>
                  <p className="flex items-center gap-1">
                    {rating}
                    <FaStar />
                    <span>|</span>
                    {category}
                  </p>
                </div>
                <p className="text-gray-200 line-clamp-2">{description}</p>
                <button className="btn bg-info-400 text-primary-500 border-none">
                  Show more
                </button>
                <div className={`text-${text_color}`}>
                  <p className="text-sm ">Develop by {developer}</p>
                  <p className="text-sm ">
                    Offers in-app purchases ({downloads} downloads)
                  </p>
                </div>
              </SwiperSlide>
            );
          })}
      </Swiper>
    </section>
  );
}
