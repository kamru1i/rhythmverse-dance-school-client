import { Link } from "react-router-dom";
import StarRating from "../StarRating/StarRating";

const PopularClassCard = ({ singleClass }) => {
  const {
    _id,
    title,
    image,
    price,
    students,
    seats,
    category,
    level,
    avgRating,
    reviewCount,
  } = singleClass;
  const availableSeats = Math.max(0, (Number(seats) || 0) - (Number(students) || 0));

  return (
    <article className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <figure className="relative overflow-hidden">
        <img
          className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image}
          alt={title || "Dance class"}
          loading="lazy"
        />
        {category && (
          <span className="badge badge-secondary font-bold absolute top-3 left-3 shadow">
            {category}
          </span>
        )}
        {level && (
          <span className="badge bg-black/70 text-white border-0 absolute top-3 right-3 text-xs font-semibold">
            {level}
          </span>
        )}
      </figure>
      <div className="card-body">
        <div className="flex items-start justify-between gap-2">
          <h3 className="card-title font-display text-2xl font-bold leading-tight">
            {title}
          </h3>
          <span className="font-extrabold text-primary text-xl shrink-0">
            ${Number(price) || 0}
          </span>
        </div>

        <StarRating
          rating={avgRating || 0}
          count={reviewCount || 0}
          showLabel
          size={14}
        />

        <div className="flex justify-between text-sm opacity-75 pt-2">
          <span>{Number(students) || 0} enrolled</span>
          <span>{availableSeats} seats left</span>
        </div>

        <div className="card-actions mt-3">
          <Link
            to={`/classes/${_id}`}
            className="btn btn-primary btn-sm rounded-full w-full"
          >
            View Details &amp; Schedule
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PopularClassCard;
