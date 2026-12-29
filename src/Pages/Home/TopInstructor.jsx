import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaAward, FaArrowRight } from "react-icons/fa";
import Container from "../../components/Container/Container";

const TopInstructor = ({ classes }) => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  if (!classes || !classes[0] || !classes[0].instructor) {
    return null;
  }

  const { details, students, category } = classes[0];
  const { image, name, email } = classes[0].instructor;

  return (
    <section className="py-16">
      <Container>
        <div data-aos="fade-up" data-aos-duration="900">
          <div className="card lg:card-side bg-base-100 border border-base-300 shadow-lg overflow-hidden">
            <figure className="lg:w-1/2 relative">
              <img
                src={image}
                alt={name}
                className="w-full h-[380px] lg:h-[460px] object-cover object-top"
              />
              <div className="badge badge-primary badge-lg gap-2 absolute top-5 left-5 font-semibold shadow-md">
                <FaAward /> Instructor of the Year
              </div>
            </figure>
            <div className="card-body lg:w-1/2 justify-center p-8 lg:p-14 space-y-4">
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
        </div>
      </Container>
    </section>
  );
};

export default TopInstructor;
