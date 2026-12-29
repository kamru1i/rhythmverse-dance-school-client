import { Link } from "react-router-dom";
import { FaAward, FaArrowRight } from "react-icons/fa";
import Container from "../../components/Container/Container";
import {
  DEFAULT_INSTRUCTOR_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

const TopInstructor = ({ classes }) => {
  if (!classes || !classes[0] || !classes[0].instructor) {
    return null;
  }

  const { details, students, category } = classes[0];
  const { image, name, email } = classes[0].instructor;

  return (
    <section className="py-16">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-base-100 border border-base-300 rounded-2xl shadow-lg overflow-hidden">
          <div className="relative h-[360px] lg:h-[460px] overflow-hidden bg-base-200">
            <img
              src={image || DEFAULT_INSTRUCTOR_IMAGE}
              alt={name}
              onError={handleImageError(DEFAULT_INSTRUCTOR_IMAGE)}
              className="w-full h-full object-cover object-top"
            />
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-content text-xs font-bold tracking-wide shadow-lg absolute top-5 left-5 z-10">
              <FaAward /> Instructor of the Year
            </span>
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-14 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Faculty Spotlight &middot; {category}
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold">
              {name}
            </h2>
            <p className="text-base lg:text-lg opacity-80 leading-relaxed">
              {details}
            </p>
            <div className="flex items-center gap-6 py-2">
              <div>
                <p className="font-display text-3xl font-bold text-primary">
                  {Number(students) || 0}+
                </p>
                <p className="text-xs uppercase tracking-wider opacity-65 font-semibold">
                  Students Mentored
                </p>
              </div>
              <div className="h-10 w-px bg-base-300" />
              <div>
                <p className="font-display text-3xl font-bold">Top Rated</p>
                <p className="text-xs uppercase tracking-wider opacity-65 font-semibold">
                  Academy Mentor
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                to={`/instructors/${encodeURIComponent(email)}`}
                className="btn btn-primary rounded-full px-7 gap-2"
              >
                View Instructor Profile <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TopInstructor;
