import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { FaHeart, FaRegHeart, FaClock } from "react-icons/fa";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAdmin from "../../hooks/useAdmin";
import useInstructor from "../../hooks/useInstructor";
import useWishlist from "../../hooks/useWishlist";
import StarRating from "../StarRating/StarRating";
import {
  DEFAULT_CLASS_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

const ClassesCard = ({ singleClass }) => {
  const { user } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const {
    _id,
    title,
    image,
    instructor,
    seats,
    students,
    price,
    details,
    category,
    level,
    duration,
    avgRating,
    reviewCount,
  } = singleClass;

  const totalSeats = Number(seats) || 0;
  const enrolled = Number(students) || 0;
  const availableSeats = Math.max(0, totalSeats - enrolled);
  const occupancy = totalSeats > 0 ? Math.min(100, Math.round((enrolled / totalSeats) * 100)) : 0;
  const numericPrice = Number(price) || 0;
  const isDisabled = availableSeats === 0 || isAdmin || isInstructor;
  const saved = isWishlisted(_id);

  const handleSelect = async () => {
    if (!user) {
      Swal.fire({
        position: "top-end",
        icon: "info",
        title: "Please login to select a class",
        showConfirmButton: false,
        timer: 1500,
      });
      navigate("/login");
      return;
    }

    try {
      const res = await axiosSecure.post("/selected", {
        classId: _id,
        instructor: instructor?.name || "",
        name: title,
        image,
        price: numericPrice,
        email: user.email,
      });
      if (res.data?.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Class selected",
          showConfirmButton: false,
          timer: 1400,
        });
      } else {
        Swal.fire({
          position: "top-end",
          icon: "info",
          title: "Already selected",
          showConfirmButton: false,
          timer: 1400,
        });
      }
    } catch (err) {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: err?.response?.data?.message || "Could not select class",
        showConfirmButton: false,
        timer: 1800,
      });
    }
  };

  return (
    <article
      className={`card border shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${
        availableSeats === 0
          ? "bg-error/10 border-error/40"
          : "bg-base-100 border-base-300"
      }`}
    >
      <figure className="relative">
        <Link to={`/classes/${_id}`} className="block w-full">
          <img
            className="h-56 w-full object-cover hover:scale-105 transition-transform duration-500"
            src={image || DEFAULT_CLASS_IMAGE}
            alt={title || "Dance class"}
            loading="lazy"
            decoding="async"
            onError={handleImageError(DEFAULT_CLASS_IMAGE)}
          />
        </Link>

        {category && (
          <span className="badge badge-secondary font-bold absolute top-3 left-3 shadow">
            {category}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(_id)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className="btn btn-circle btn-sm bg-base-100/90 hover:bg-base-100 border-0 absolute top-3 right-3 shadow"
        >
          {saved ? (
            <FaHeart className="text-primary" />
          ) : (
            <FaRegHeart className="text-base-content" />
          )}
        </button>
      </figure>

      <div className="card-body gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/classes/${_id}`}
            className="card-title font-display text-2xl font-bold hover:text-primary transition-colors leading-tight"
          >
            {title}
          </Link>
          <span className="text-xl font-extrabold text-primary shrink-0">
            ${numericPrice}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {level && <span className="badge badge-outline badge-sm">{level}</span>}
          {duration && (
            <span className="inline-flex items-center gap-1 opacity-75">
              <FaClock /> {duration}
            </span>
          )}
        </div>

        <p className="text-sm font-medium">
          <span className="opacity-65">Instructor:</span>{" "}
          <Link
            to={`/instructors/${encodeURIComponent(instructor?.email || "")}`}
            className="hover:text-primary underline-offset-2 hover:underline"
          >
            {instructor?.name}
          </Link>
        </p>

        <StarRating
          rating={avgRating || 0}
          count={reviewCount || 0}
          showLabel
          size={14}
        />

        <p className="text-sm opacity-75 line-clamp-2">{details}</p>

        <div className="space-y-1 pt-1">
          <div className="flex justify-between text-xs font-semibold">
            <span>{enrolled} / {totalSeats} seats filled</span>
            <span className={availableSeats === 0 ? "text-error" : "text-success"}>
              {availableSeats === 0 ? "Waitlist / Full" : `${availableSeats} left`}
            </span>
          </div>
          <progress
            className={`progress w-full h-2 ${
              availableSeats === 0 ? "progress-error" : "progress-primary"
            }`}
            value={occupancy}
            max="100"
          />
        </div>

        <div className="card-actions grid grid-cols-2 gap-2 mt-3">
          <Link
            to={`/classes/${_id}`}
            className="btn btn-outline btn-sm rounded-full"
          >
            Details
          </Link>
          <button
            type="button"
            disabled={isDisabled}
            onClick={handleSelect}
            className="btn btn-primary btn-sm rounded-full disabled:opacity-50"
          >
            {availableSeats === 0 ? "Full" : "Select"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ClassesCard;
