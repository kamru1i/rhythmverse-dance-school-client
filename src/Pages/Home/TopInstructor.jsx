import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Container from "../../components/Container/Container";

const TopInstructor = ({ classes }) => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  if (!classes || !classes[0] || !classes[0].instructor) {
    return null;
  }

  const { details, students } = classes[0];
  const { image, name } = classes[0].instructor;

  return (
    <Container>
      <div data-aos="zoom-in-up" data-aos-duration="1200" className="py-16">
        <h2 className="text-4xl font-bold uppercase text-center mb-16">
          Top Instructor Of The Year
        </h2>

        <div className="hero">
          <div className="hero-content flex-col lg:flex-row-reverse gap-10">
            <img
              src={image}
              alt={name}
              className="w-full mb-6 lg:mb-0 lg:max-w-[560px] object-cover rounded-lg shadow-2xl rounded-r-full rounded-b-full border-r-[20px] border-b-[20px] border-r-[#FDD8D6] border-b-[#FDD8D6]"
            />
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold">{name}</h1>
              <p className="py-6 text-lg">{details}</p>
              <p className="pb-6 text-lg">
                <span className="font-bold">Total Students:</span>{" "}
                {Number(students) || 0}
              </p>
              <Link
                to="/instructors"
                className="inline-block bg-[#FDD8D6] text-gray-900 hover:bg-[#DDDCDC] cursor-pointer px-5 py-3 text-xl font-medium transition transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none"
              >
                Explore More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default TopInstructor;
