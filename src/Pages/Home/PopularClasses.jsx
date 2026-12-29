import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import Container from "../../components/Container/Container";
import PopularClassCard from "../../components/PopularClassCard/PopularClassCard";

const PopularClasses = ({ classes }) => {
  return (
    <section className="py-14">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Trending Studios
            </p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold mt-2">
              Popular Classes
            </h2>
          </div>
          <Link
            to="/classes"
            className="btn btn-outline btn-primary rounded-full gap-2 self-start md:self-auto"
          >
            See All Classes <FaArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {classes.map((singleClass) => (
            <PopularClassCard key={singleClass._id} singleClass={singleClass} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PopularClasses;
