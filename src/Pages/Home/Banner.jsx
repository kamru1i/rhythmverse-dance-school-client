import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaCalendarAlt, FaArrowRight } from "react-icons/fa";

import image01 from "../../assets/home/banner/Contemporary-Fusion-dance.webp";
import image02 from "../../assets/home/banner/hip-hop-dance.webp";
import image03 from "../../assets/home/banner/Street-Dance.webp";
import image04 from "../../assets/home/banner/ballet-dance.webp";
import image05 from "../../assets/home/banner/folk-culture-dance.webp";
import image06 from "../../assets/home/banner/ballroom-dance.webp";
import image07 from "../../assets/home/banner/jaaz-dance.webp";
import image08 from "../../assets/home/banner/latin-dance.webp";
import image09 from "../../assets/home/banner/Musical-Theater-Dance.webp";
import image10 from "../../assets/home/banner/Contemporary-dance-2.webp";

const BANNER_SLIDES = [
  {
    image: image01,
    tag: "Contemporary Fusion",
    title: "Where Classical Grace Meets Modern Expression",
    description:
      "Blend ballet alignment, jazz isolations, and expressive floorwork in our signature studio series.",
    align: "left",
  },
  {
    image: image02,
    tag: "Hip-Hop",
    title: "Command the Beat with Urban Energy",
    description:
      "Build groove, popping, locking, and stage confidence alongside award-winning choreographers.",
    align: "right",
  },
  {
    image: image03,
    tag: "Street / Urban",
    title: "Freestyle Foundations & Crew Culture",
    description:
      "From breaking footwork to waacking lines—sharpen your improvisation in live cypher sessions.",
    align: "left",
  },
  {
    image: image04,
    tag: "Ballet",
    title: "Timeless Technique & Precision at the Barre",
    description:
      "Develop posture, turnout, musicality, and poised artistry across beginner to advanced tracks.",
    align: "right",
  },
  {
    image: image05,
    tag: "Folk & Cultural",
    title: "Celebrate Global Movement Traditions",
    description:
      "Immerse yourself in heritage rhythms, storytelling choreography, and vibrant ensemble forms.",
    align: "left",
  },
  {
    image: image06,
    tag: "Ballroom",
    title: "Elegance, Frame & Partner Connection",
    description:
      "Master waltz, foxtrot, tango, rumba, and swing for social galas and competitive floors.",
    align: "left",
  },
  {
    image: image07,
    tag: "Jazz",
    title: "Syncopated Power & Show-Stopping Style",
    description:
      "Dynamic turns, leaps, and theatrical commercial combinations designed to light up every stage.",
    align: "right",
  },
  {
    image: image08,
    tag: "Latin",
    title: "Salsa, Bachata & Pure Rhythmic Fire",
    description:
      "Cultivate Cuban motion, partner lead/follow fluency, and effortless social floor musicality.",
    align: "right",
  },
  {
    image: image09,
    tag: "Musical Theater",
    title: "Bring Every Story to Life on Stage",
    description:
      "Unite expressive acting, Broadway jazz vocabulary, and ensemble blocking for the spotlight.",
    align: "left",
  },
  {
    image: image10,
    tag: "Contemporary",
    title: "Fluidity, Breath & Unbound Creativity",
    description:
      "Explore release technique, momentum, and emotional storytelling in our Grand Hall studio.",
    align: "left",
  },
];

const Banner = () => {
  return (
    <section aria-label="Featured dance styles">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {BANNER_SLIDES.map((slide, index) => (
          <SwiperSlide
            key={slide.title}
            className="relative h-[calc(100vh-4rem)] supports-[height:100dvh]:h-[calc(100dvh-4rem)] min-h-[540px]"
          >
            <img
              className="w-full h-[calc(100vh-4rem)] supports-[height:100dvh]:h-[calc(100dvh-4rem)] min-h-[540px] object-cover object-[center_20%]"
              src={slide.image}
              alt={slide.tag}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/30" />
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-[88%] lg:w-[46%] space-y-5 px-4 ${
                slide.align === "right"
                  ? "right-6 lg:right-16 text-right ml-auto"
                  : "left-6 lg:left-16 text-left"
              }`}
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.22em] bg-[#fdd8d6]/90 text-[#1e1720]">
                {slide.tag}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight drop-shadow">
                {slide.title}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed drop-shadow max-w-xl inline-block">
                {slide.description}
              </p>
              <div
                className={`flex flex-wrap gap-3 pt-2 ${
                  slide.align === "right" ? "justify-end" : "justify-start"
                }`}
              >
                <Link
                  to={`/classes?category=${encodeURIComponent(slide.tag)}`}
                  className="btn btn-primary rounded-full px-7 font-semibold gap-2"
                >
                  Explore Classes <FaArrowRight />
                </Link>
                <Link
                  to="/schedule"
                  className="btn bg-white/15 hover:bg-white/25 text-white border border-white/40 rounded-full px-6 font-semibold gap-2 backdrop-blur-sm"
                >
                  <FaCalendarAlt /> Weekly Schedule
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Banner;
