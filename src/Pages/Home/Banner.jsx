import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import image01 from "../../assets/home/banner/Contemporary-Fusion-dance.jpg";
import image02 from "../../assets/home/banner/hip-hop-dance.jpg";
import image03 from "../../assets/home/banner/Street-Dance.jpg";
import image04 from "../../assets/home/banner/ballet-dance.jpg";
import image05 from "../../assets/home/banner/folk-culture-dance.jpg";
import image06 from "../../assets/home/banner/ballroom-dance.jpg";
import image07 from "../../assets/home/banner/jaaz-dance.jpg";
import image08 from "../../assets/home/banner/latin-dance.jpg";
import image09 from "../../assets/home/banner/Musical-Theater-Dance.jpg";
import image10 from "../../assets/home/banner/Contemporary-dance-2.jpg";

const BANNER_SLIDES = [
  {
    image: image01,
    title: "Contemporary Fusion Dance",
    description:
      "Contemporary fusion combines elements of different dance styles, often blending modern, ballet, jazz, and other forms to create a unique and expressive movement vocabulary.",
    align: "left",
  },
  {
    image: image02,
    title: "Hip-hop Dance",
    description:
      "Hip-hop dance originated in African American and Latinx communities and is characterized by its high-energy, urban style including popping, locking, breaking, and freestyle.",
    align: "right",
  },
  {
    image: image03,
    title: "Street Dance Styles",
    description:
      "Street dance styles include breaking, popping, locking, krumping, waacking, and more. These styles originated in urban communities and emphasize freestyle and improvisation.",
    align: "left",
  },
  {
    image: image04,
    title: "Ballet Dance",
    description:
      "Ballet is a classical dance form characterized by precise and graceful movements, pointe work, and a strong emphasis on technique, posture, and musicality.",
    align: "right",
  },
  {
    image: image05,
    title: "Folk & Culture Dance",
    description:
      "Explore traditional folk and cultural dances from different regions and countries, connecting with diverse movement traditions and rhythmic heritage.",
    align: "left",
  },
  {
    image: image06,
    title: "Ballroom Dance",
    description:
      "Ballroom dance includes partner dances such as waltz, foxtrot, tango, rumba, and swing—emphasizing precise footwork, posture, and partner communication.",
    align: "left",
  },
  {
    image: image07,
    title: "Jazz Dance",
    description:
      "Jazz dance blends ballet, modern dance, and popular styles with energetic movements, syncopated rhythms, isolations, and expressive improvisation.",
    align: "right",
  },
  {
    image: image08,
    title: "Latin Dance",
    description:
      "Latin dance styles include salsa, bachata, merengue, cha-cha-cha, and samba—known for vibrant movements, rhythmic hip action, and partner connection.",
    align: "right",
  },
  {
    image: image09,
    title: "Musical Theater Dance",
    description:
      "Musical theater dance combines diverse dance vocabularies with storytelling, character development, and stage performance techniques.",
    align: "left",
  },
  {
    image: image10,
    title: "Contemporary Dance",
    description:
      "Contemporary dance is a fluid and expressive art form that explores unique movement qualities, creativity, individuality, and spatial dynamics.",
    align: "left",
  },
];

const Banner = () => {
  return (
    <Swiper
      spaceBetween={0}
      centeredSlides={true}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
    >
      {BANNER_SLIDES.map((slide) => (
        <SwiperSlide key={slide.title} className="relative">
          <img
            className="w-full h-[500px] lg:h-[85vh] object-cover"
            src={slide.image}
            alt={slide.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/25" />
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-5/6 lg:w-2/5 space-y-5 px-4 ${
              slide.align === "right"
                ? "right-6 lg:right-14 text-right"
                : "left-6 lg:left-14 text-left"
            }`}
          >
            <h2 className="text-2xl lg:text-5xl font-extrabold text-white drop-shadow">
              {slide.title}
            </h2>
            <p className="text-sm lg:text-lg font-medium text-gray-100 drop-shadow">
              {slide.description}
            </p>
            <Link
              to="/classes"
              className="inline-block px-6 py-3 bg-[#FDD8D6] text-gray-900 hover:bg-white cursor-pointer text-sm lg:text-lg font-semibold uppercase transition transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none"
            >
              Enroll Now
            </Link>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Banner;
