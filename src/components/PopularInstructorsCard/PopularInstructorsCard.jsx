import { Link } from "react-router-dom";
import { FaUsers, FaBook } from "react-icons/fa";

const PopularInstructorsCard = ({ instructor }) => {
  const { name, image, email, specialties = [], classCount, totalStudents } =
    instructor;

  return (
    <Link
      to={`/instructors/${encodeURIComponent(email)}`}
      className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      <figure className="overflow-hidden">
        <img
          referrerPolicy="no-referrer"
          className="h-72 w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          src={image}
          alt={name || "Dance instructor"}
          loading="lazy"
        />
      </figure>
      <div className="card-body">
        <h3 className="card-title font-display text-2xl font-bold">{name}</h3>
        <div className="flex flex-wrap gap-1.5 my-1">
          {specialties.slice(0, 3).map((spec) => (
            <span key={spec} className="badge badge-secondary badge-sm font-semibold">
              {spec}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between text-sm opacity-75 pt-2">
          <span className="inline-flex items-center gap-1.5">
            <FaUsers className="text-primary" /> {totalStudents || 0} students
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FaBook className="text-primary" /> {classCount || 0}{" "}
            {classCount === 1 ? "course" : "courses"}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PopularInstructorsCard;
