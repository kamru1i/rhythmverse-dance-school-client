import { Link } from "react-router-dom";
import { FaBook, FaEnvelope, FaUsers } from "react-icons/fa";
import StarRating from "../StarRating/StarRating";
import {
  DEFAULT_INSTRUCTOR_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

const InstructorsCard = ({ instructor }) => {
  const {
    name,
    image,
    email,
    specialties = [],
    classCount,
    totalStudents,
    avgRating,
    reviewCount,
  } = instructor;

  return (
    <article className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
      <figure className="bg-base-200 overflow-hidden">
        <img
          referrerPolicy="no-referrer"
          className="h-64 w-full object-cover object-top"
          src={image || DEFAULT_INSTRUCTOR_IMAGE}
          alt={name || "Dance instructor"}
          loading="lazy"
          decoding="async"
          onError={handleImageError(DEFAULT_INSTRUCTOR_IMAGE)}
        />
      </figure>
      <div className="card-body">
        <h3 className="card-title font-display text-2xl font-bold">{name}</h3>
        <p className="text-xs opacity-70 inline-flex items-center gap-1.5 break-all">
          <FaEnvelope /> {email}
        </p>

        <div className="flex flex-wrap gap-1.5 my-2">
          {specialties.map((spec) => (
            <span
              key={spec}
              className="badge badge-secondary badge-sm font-semibold"
            >
              {spec}
            </span>
          ))}
        </div>

        <StarRating
          rating={avgRating || 0}
          count={reviewCount || 0}
          showLabel
          size={14}
        />

        <div className="flex justify-between text-sm opacity-80 pt-2">
          <span className="inline-flex items-center gap-1.5">
            <FaUsers className="text-primary" /> {totalStudents || 0} students
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FaBook className="text-primary" /> {classCount || 0}{" "}
            {classCount === 1 ? "class" : "classes"}
          </span>
        </div>

        <div className="card-actions mt-4">
          <Link
            to={`/instructors/${encodeURIComponent(email)}`}
            className="btn btn-primary btn-sm rounded-full w-full"
          >
            View Profile &amp; Classes
          </Link>
        </div>
      </div>
    </article>
  );
};

export default InstructorsCard;
