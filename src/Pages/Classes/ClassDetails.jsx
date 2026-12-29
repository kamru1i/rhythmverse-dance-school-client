import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaHeart,
  FaMapMarkerAlt,
  FaRegHeart,
  FaTrashAlt,
  FaUsers,
} from "react-icons/fa";
import Container from "../../components/Container/Container";
import StarRating from "../../components/StarRating/StarRating";
import PopularClassCard from "../../components/PopularClassCard/PopularClassCard";
import { DetailsSkeleton } from "../../components/Skeletons/Skeletons";
import { AuthContext } from "../../provider/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAdmin from "../../hooks/useAdmin";
import useInstructor from "../../hooks/useInstructor";
import useWishlist from "../../hooks/useWishlist";
import { API_BASE_URL } from "../../config/api";
import {
  DEFAULT_CLASS_IMAGE,
  DEFAULT_INSTRUCTOR_IMAGE,
  handleImageError,
} from "../../utils/imageFallback";

const ClassDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const [isAdmin] = useAdmin();
  const [isInstructor] = useInstructor();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const {
    data: classItem,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["classDetail", id],
    queryFn: async () => {
      const res = await axios.get(`${API_BASE_URL}/classes/${id}`);
      return res.data;
    },
  });

  const reviewMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await axiosSecure.post(`/classes/${id}/reviews`, payload);
      return res.data;
    },
    onSuccess: () => {
      setComment("");
      setRating(5);
      queryClient.invalidateQueries({ queryKey: ["classDetail", id] });
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Review submitted!",
        showConfirmButton: false,
        timer: 1400,
      });
    },
    onError: (err) => {
      Swal.fire({
        icon: "error",
        title: "Could not submit review",
        text: err?.response?.data?.message || "Please try again.",
      });
    },
  });

  const deleteReviewMutation = useMutation({
    mutationFn: async (reviewId) => {
      await axiosSecure.delete(`/reviews/${reviewId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["classDetail", id] });
      Swal.fire({
        position: "top-end",
        icon: "info",
        title: "Review deleted",
        showConfirmButton: false,
        timer: 1200,
      });
    },
  });

  const handleSelect = async () => {
    if (!user) {
      navigate("/login", { state: { from: { pathname: `/classes/${id}` } } });
      return;
    }
    try {
      const res = await axiosSecure.post("/selected", {
        classId: classItem._id,
        instructor: classItem.instructor?.name || "",
        name: classItem.title,
        image: classItem.image,
        price: Number(classItem.price) || 0,
        email: user.email,
      });
      if (res.data?.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Added to Selected Classes",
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
        icon: "error",
        title: "Could not select class",
        text: err?.response?.data?.message || "Please try again.",
      });
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    if (comment.trim().length < 5) {
      Swal.fire({
        icon: "warning",
        title: "Write at least 5 characters for your review.",
      });
      return;
    }
    reviewMutation.mutate({ rating, comment: comment.trim() });
  };

  if (isPending) {
    return (
      <div className="pt-20">
        <DetailsSkeleton />
      </div>
    );
  }

  if (isError || !classItem) {
    return (
      <div className="pt-28 pb-20 text-center space-y-4">
        <h2 className="font-display text-3xl font-bold">Class not found</h2>
        <Link to="/classes" className="btn btn-primary rounded-full">
          Back to All Classes
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(classItem._id);
  const availableSeats = Math.max(
    0,
    (Number(classItem.seats) || 0) - (Number(classItem.students) || 0)
  );
  const occupancy =
    classItem.seats > 0
      ? Math.min(100, Math.round((classItem.students / classItem.seats) * 100))
      : 0;
  const reviews = classItem.reviews?.items || [];

  return (
    <div className="pt-24 pb-20">
      <Helmet>
        <title>{classItem.title} | RhythmVerse</title>
      </Helmet>

      <Container>
        <Link
          to="/classes"
          className="btn btn-ghost btn-sm gap-2 mb-6 rounded-full"
        >
          <FaArrowLeft /> Back to Classes
        </Link>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-base-300">
            <img
              src={classItem.image || DEFAULT_CLASS_IMAGE}
              alt={classItem.title}
              onError={handleImageError(DEFAULT_CLASS_IMAGE)}
              className="w-full h-[380px] lg:h-[500px] object-cover"
            />
            <span className="badge badge-secondary badge-lg font-bold absolute top-4 left-4">
              {classItem.category}
            </span>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-outline font-semibold">
                {classItem.level}
              </span>
              <span className="badge badge-ghost gap-1 font-semibold">
                <FaClock /> {classItem.duration}
              </span>
            </div>

            <h1 className="font-display text-4xl lg:text-5xl font-bold leading-tight">
              {classItem.title}
            </h1>

            <StarRating
              rating={classItem.avgRating}
              count={classItem.reviewCount}
              showLabel
              size={18}
            />

            <p className="text-base lg:text-lg opacity-85 leading-relaxed">
              {classItem.details}
            </p>

            {/* Quick Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-base-200/70 border border-base-300 flex items-center gap-3">
                <FaMapMarkerAlt className="text-primary shrink-0" size={20} />
                <div>
                  <p className="text-xs opacity-65 uppercase font-bold">
                    Studio Room
                  </p>
                  <p className="font-semibold text-sm">{classItem.studioRoom}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-base-200/70 border border-base-300 flex items-center gap-3">
                <FaUsers className="text-primary shrink-0" size={20} />
                <div>
                  <p className="text-xs opacity-65 uppercase font-bold">
                    Enrollment
                  </p>
                  <p className="font-semibold text-sm">
                    {classItem.students} / {classItem.seats} seats filled
                  </p>
                </div>
              </div>
            </div>

            {/* Occupancy */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Seat availability</span>
                <span
                  className={availableSeats === 0 ? "text-error" : "text-success"}
                >
                  {availableSeats} seats remaining
                </span>
              </div>
              <progress
                className={`progress w-full h-2.5 ${
                  availableSeats === 0 ? "progress-error" : "progress-primary"
                }`}
                value={occupancy}
                max="100"
              />
            </div>

            {/* Price & CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <div>
                <p className="text-xs opacity-60 font-bold uppercase">
                  Course Tuition
                </p>
                <p className="font-display text-4xl font-extrabold text-primary">
                  ${Number(classItem.price) || 0}
                </p>
              </div>
              <button
                type="button"
                disabled={availableSeats === 0 || isAdmin || isInstructor}
                onClick={handleSelect}
                className="btn btn-primary btn-lg rounded-full px-8 flex-1 sm:flex-none"
              >
                {availableSeats === 0 ? "Class Full" : "Select This Class"}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(classItem._id)}
                className="btn btn-outline btn-circle btn-lg"
                aria-label="Toggle wishlist"
              >
                {saved ? (
                  <FaHeart className="text-primary" size={20} />
                ) : (
                  <FaRegHeart size={20} />
                )}
              </button>
            </div>

            {/* Instructor Mini-Card */}
            <Link
              to={`/instructors/${encodeURIComponent(
                classItem.instructor?.email || ""
              )}`}
              className="flex items-center gap-4 p-4 rounded-2xl border border-base-300 bg-base-100 hover:border-primary transition mt-4"
            >
              <img
                referrerPolicy="no-referrer"
                src={classItem.instructor?.image || DEFAULT_INSTRUCTOR_IMAGE}
                alt={classItem.instructor?.name}
                onError={handleImageError(DEFAULT_INSTRUCTOR_IMAGE)}
                className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-primary/30"
              />
              <div>
                <p className="text-xs uppercase font-bold opacity-60">
                  Lead Instructor
                </p>
                <p className="font-bold text-lg">
                  {classItem.instructor?.name}
                </p>
                <p className="text-xs text-primary font-semibold">
                  View full instructor profile &rarr;
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Schedule & Syllabus */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-14">
          <div className="card bg-base-100 border border-base-300 p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2 mb-4">
              <FaCalendarAlt className="text-primary" /> Weekly Sessions
            </h2>
            <ul className="space-y-3">
              {(classItem.schedule || []).map((slot, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-xl bg-base-200/70 flex justify-between items-center text-sm"
                >
                  <span className="font-bold">{slot.day}</span>
                  <span className="font-mono">
                    {slot.startTime} – {slot.endTime}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 card bg-base-100 border border-base-300 p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold mb-4">
              Course Syllabus &amp; Learning Arc
            </h2>
            <ul className="space-y-3">
              {(classItem.syllabus || []).map((mod, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-base-200/50 border border-base-300/60"
                >
                  <FaCheckCircle className="text-primary shrink-0 mt-1" />
                  <span className="text-sm lg:text-base">{mod}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="card bg-base-100 border border-base-300 p-6 shadow-sm h-fit">
            <h2 className="font-display text-2xl font-bold mb-2">
              Student Reviews
            </h2>
            <div className="flex items-center gap-3 mb-6">
              <span className="font-display text-4xl font-extrabold text-primary">
                {classItem.avgRating > 0
                  ? classItem.avgRating.toFixed(1)
                  : "—"}
              </span>
              <div>
                <StarRating rating={classItem.avgRating} size={16} />
                <p className="text-xs opacity-65 mt-0.5">
                  Based on {classItem.reviewCount}{" "}
                  {classItem.reviewCount === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <p className="text-sm font-semibold mb-1.5">Your Rating</p>
                <StarRating
                  rating={rating}
                  interactive
                  onChange={setRating}
                  size={24}
                />
              </div>
              <textarea
                className="textarea textarea-bordered w-full"
                rows="4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  user
                    ? "Share your experience with this class..."
                    : "Login to leave a review..."
                }
              />
              <button
                type="submit"
                disabled={reviewMutation.isPending}
                className="btn btn-primary rounded-full w-full"
              >
                {user
                  ? reviewMutation.isPending
                    ? "Submitting..."
                    : "Submit Review"
                  : "Login to Review"}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {reviews.length === 0 ? (
              <div className="card bg-base-200/40 border border-base-300 p-10 text-center">
                <p className="font-display text-xl font-bold">
                  No reviews yet
                </p>
                <p className="text-sm opacity-70 mt-1">
                  Be the first dancer to share feedback on this studio course.
                </p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev._id}
                  className="card bg-base-100 border border-base-300 p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="avatar placeholder">
                        <div className="w-10 h-10 rounded-full bg-primary/15 text-primary font-bold">
                          {rev.userImage ? (
                            <img src={rev.userImage} alt={rev.userName} />
                          ) : (
                            <span>
                              {(rev.userName || "D").charAt(0).toUpperCase()}
                            </span>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="font-bold text-sm flex items-center gap-2">
                          {rev.userName}
                          {rev.verifiedEnrollment && (
                            <span className="badge badge-success badge-xs text-white font-semibold">
                              Verified Dancer
                            </span>
                          )}
                        </p>
                        <StarRating rating={rev.rating} size={13} />
                      </div>
                    </div>

                    {(isAdmin ||
                      user?.email?.toLowerCase() ===
                        rev.userEmail?.toLowerCase()) && (
                      <button
                        type="button"
                        onClick={() => deleteReviewMutation.mutate(rev._id)}
                        aria-label="Delete review"
                        className="btn btn-ghost btn-xs text-error"
                      >
                        <FaTrashAlt />
                      </button>
                    )}
                  </div>
                  <p className="text-sm lg:text-base opacity-85 mt-3 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Related Classes */}
        {classItem.relatedClasses?.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {classItem.relatedClasses.map((rel) => (
                <PopularClassCard key={rel._id} singleClass={rel} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
};

export default ClassDetails;
