import { Link } from "react-router-dom";
import StarRating from "../StarRating/StarRating";
import {
  DEFAULT_CLASS_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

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
    <article className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group h-full flex flex-col">
      <figure className="relative overflow-hidden bg-base-200">
        <img
          className="h-52 w-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image || DEFAULT_CLASS_IMAGE}
          alt={title || "Dance class"}
          loading="lazy"
          decoding="async"
          onError={handleImageError(DEFAULT_CLASS_IMAGE)}
        />
        {category && (
          <span className="badge badge-secondary font-bold absolute top-3 left-3 shadow badge-sm">
            {category}
          </span>
        )}
        {level && (
          <span className="badge bg-black/70 text-white border-0 absolute top-3 right-3 text-[11px] font-semibold">
            {level}
          </span>
        )}
      </figure>
      <div className="card-body p-5 flex-1 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="card-title font-display text-xl font-bold leading-snug line-clamp-1">
            {title}
          </h3>
          <span className="font-extrabold text-primary text-lg shrink-0">
            ${Number(price) || 0}
          </span>
        </div>

        <StarRating
          rating={avgRating || 0}
          count={reviewCount || 0}
          showLabel
          size={13}
        />

        <div className="flex justify-between text-xs font-medium opacity-75 pt-1">
          <span>{Number(students) || 0} enrolled</span>
          <span>{availableSeats} seats left</span>
        </div>

        <div className="card-actions mt-auto pt-3">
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
