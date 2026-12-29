import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { FaUsers, FaChalkboardTeacher, FaStar, FaMusic } from "react-icons/fa";
import Banner from "./Banner";
import PopularClasses from "./PopularClasses";
import PopularInstructors from "./PopularInstructors";
import TopInstructor from "./TopInstructor";
import RecentNews from "./RecentNews";
import Container from "../../components/Container/Container";
import { CardSkeletonGrid } from "../../components/Skeletons/Skeletons";
import { API_BASE_URL } from "../../config/api";

const DANCE_CATEGORIES = [
  "Ballet",
  "Hip-Hop",
  "Contemporary",
  "Contemporary Fusion",
  "Jazz",
  "Latin",
  "Ballroom",
  "Tap",
  "Street / Urban",
  "Folk & Cultural",
  "Musical Theater",
];

const Home = () => {
  const { data: classes = [], isPending: classesLoading } = useQuery({
    queryKey: ["popularClasses", 4],
    queryFn: async () => {
      const res = await axios.get(`${API_BASE_URL}/classes?limit=4`);
      return res.data;
    },
  });

  const { data: instructors = [], isPending: instructorsLoading } = useQuery({
    queryKey: ["popularInstructors", 4],
    queryFn: async () => {
      const res = await axios.get(`${API_BASE_URL}/instructors?limit=4`);
      return res.data;
    },
  });

  return (
    <div className="pt-16">
      <Helmet>
        <title>RhythmVerse Dance School — Master the Art of Movement</title>
      </Helmet>

      <Banner />

      {/* Studio Metrics Strip */}
      <section className="bg-base-200/70 border-y border-base-300">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 text-center">
            <div className="space-y-1">
              <FaMusic className="mx-auto text-primary" size={24} />
              <p className="font-display text-3xl font-bold">14+</p>
              <p className="text-xs uppercase tracking-[0.18em] opacity-70 font-semibold">
                Curated Courses
              </p>
            </div>
            <div className="space-y-1">
              <FaChalkboardTeacher className="mx-auto text-primary" size={24} />
              <p className="font-display text-3xl font-bold">10+</p>
              <p className="text-xs uppercase tracking-[0.18em] opacity-70 font-semibold">
                Master Instructors
              </p>
            </div>
            <div className="space-y-1">
              <FaUsers className="mx-auto text-primary" size={24} />
              <p className="font-display text-3xl font-bold">450+</p>
              <p className="text-xs uppercase tracking-[0.18em] opacity-70 font-semibold">
                Enrolled Dancers
              </p>
            </div>
            <div className="space-y-1">
              <FaStar className="mx-auto text-amber-500" size={24} />
              <p className="font-display text-3xl font-bold">4.9★</p>
              <p className="text-xs uppercase tracking-[0.18em] opacity-70 font-semibold">
                Student Satisfaction
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Dance Style Discovery Strip */}
      <section className="py-12">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Find Your Rhythm
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold mt-2">
              Browse by Dance Style
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
            {DANCE_CATEGORIES.map((category) => (
              <Link
                key={category}
                to={`/classes?category=${encodeURIComponent(category)}`}
                className="btn btn-sm lg:btn-md btn-outline border-base-300 hover:btn-primary rounded-full font-semibold"
              >
                {category}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {classesLoading ? (
        <Container>
          <CardSkeletonGrid count={4} columns={4} />
        </Container>
      ) : (
        <PopularClasses classes={classes} />
      )}

      {instructorsLoading ? (
        <Container>
          <CardSkeletonGrid count={4} columns={4} />
        </Container>
      ) : (
        <PopularInstructors instructors={instructors} />
      )}

      {!classesLoading && <TopInstructor classes={classes} />}

      <RecentNews />
    </div>
  );
};

export default Home;
