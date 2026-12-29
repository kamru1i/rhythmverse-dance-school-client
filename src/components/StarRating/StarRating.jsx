import { FaStar } from "react-icons/fa";

const StarRating = ({
  rating = 0,
  max = 5,
  size = 16,
  interactive = false,
  onChange,
  showLabel = false,
  count,
}) => {
  const numericRating = Number(rating) || 0;

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`Rated ${numericRating.toFixed(1)} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, idx) => {
        const starVal = idx + 1;
        const filled = starVal <= Math.round(numericRating);
        if (interactive) {
          return (
            <button
              key={starVal}
              type="button"
              onClick={() => onChange?.(starVal)}
              aria-label={`Rate ${starVal} star${starVal > 1 ? "s" : ""}`}
              className="cursor-pointer transition-transform hover:scale-110 focus:outline-none"
            >
              <FaStar
                size={size}
                className={filled ? "text-amber-500" : "text-base-300"}
              />
            </button>
          );
        }
        return (
          <FaStar
            key={starVal}
            size={size}
            aria-hidden="true"
            className={filled ? "text-amber-500" : "text-base-300"}
          />
        );
      })}
      {showLabel && (
        <span className="text-sm font-semibold opacity-80 ml-1">
          {numericRating > 0 ? numericRating.toFixed(1) : "New"}
          {typeof count === "number" ? ` (${count})` : ""}
        </span>
      )}
    </div>
  );
};

export default StarRating;
