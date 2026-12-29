import { Link } from "react-router-dom";
import { FaUsers, FaBook } from "react-icons/fa";
import {
  DEFAULT_INSTRUCTOR_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

const PopularInstructorsCard = ({ instructor }) => {
  const { name, image, email, specialties = [], classCount, totalStudents } =
    instructor;

  return (
    <Link
      to={`/instructors/${encodeURIComponent(email)}`}
      className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group h-full flex flex-col"
    >
      <figure className="overflow-hidden bg-base-200">
        <img
          referrerPolicy="no-referrer"
          className="h-60 w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          src={image || DEFAULT_INSTRUCTOR_IMAGE}
          alt={name || "Dance instructor"}
          loading="lazy"
          decoding="async"
          onError={handleImageError(DEFAULT_INSTRUCTOR_IMAGE)}
        />
      </figure>
      <div className="card-body p-5 flex-1 flex flex-col gap-2">
        <h3 className="card-title font-display text-xl font-bold leading-snug line-clamp-1">
          {name}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {specialties.slice(0, 3).map((spec) => (
            <span key={spec} className="badge badge-secondary badge-sm font-semibold">
              {spec}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs font-medium opacity-75 mt-auto pt-3">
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
