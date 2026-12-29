import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import Container from "../../components/Container/Container";
import PopularInstructorsCard from "../../components/PopularInstructorsCard/PopularInstructorsCard";

const PopularInstructors = ({ instructors }) => {
  return (
    <section className="py-14 bg-base-200/45 border-y border-base-300/70">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Learn From Masters
            </p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold mt-2">
              Featured Instructors
            </h2>
          </div>
          <Link
            to="/instructors"
            className="btn btn-outline btn-primary rounded-full gap-2 self-start md:self-auto"
          >
            See All Instructors <FaArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructors.map((instructor) => (
            <PopularInstructorsCard
              key={instructor.email}
              instructor={instructor}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PopularInstructors;
